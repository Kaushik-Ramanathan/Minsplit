"""Personal, loopback-only Gemini API. Never log prompts, completions or SDK errors."""

import asyncio
import logging
import os
import re
import time
from collections import deque
from pathlib import Path

import httpx
from dotenv import dotenv_values
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors, types
from pydantic import ValidationError
from starlette.middleware.trustedhost import TrustedHostMiddleware

from .debate import Answer, BOUNDARY, CHAT, Decision, Dilemma, FollowUp, discuss, encode

ROOT = Path(__file__).resolve().parents[1]
ORIGINS = ("http://127.0.0.1:3000", "http://localhost:3000")
MAX_BYTES = 48 * 1024
DEADLINE = 75
# SDK transport diagnostics may include request details.
for name in ("google_genai", "google.genai", "httpx", "httpcore", "dotenv.main"):
    logging.getLogger(name).setLevel(logging.CRITICAL)

env = dotenv_values(ROOT / ".env", encoding="utf-8-sig", interpolate=False)
KEY = os.getenv("GEMINI_API_KEY") or env.get("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL") or env.get("GEMINI_MODEL") or "gemini-3.5-flash-lite"


async def run(payload):
    if not KEY or not re.fullmatch(r"gemini-[a-z0-9.-]+", MODEL):
        raise HTTPException(503, "Check the server configuration.")
    options = types.HttpOptions(
        base_url="https://generativelanguage.googleapis.com",
        timeout=20000, retry_options=types.HttpRetryOptions(attempts=1),
    )
    async with genai.Client(api_key=KEY, vertexai=False, http_options=options).aio as client:
        async def generate_once(instruction, context, schema):
            response = await client.models.generate_content(
                model=MODEL, contents=encode(context),
                config=types.GenerateContentConfig(
                    system_instruction=BOUNDARY + "\n" + instruction,
                    response_mime_type="application/json",
                    response_json_schema=schema.model_json_schema(),
                    max_output_tokens=512,
                    thinking_config=(
                        types.ThinkingConfig(thinking_level="MINIMAL")
                        if MODEL.startswith("gemini-3.") else None
                    ),
                ),
            )
            if not response.candidates or response.candidates[0].finish_reason != "STOP":
                raise ValueError("Incomplete generation")
            result = schema.model_validate_json(response.text or "")
            if KEY in result.model_dump_json():
                raise ValueError("Unsafe output")
            return result

        # Recover a single failed turn without replaying the rest of the debate.
        retried = False

        async def generate(instruction, context, schema):
            nonlocal retried
            try:
                return await generate_once(instruction, context, schema)
            except (ValidationError, httpx.NetworkError, errors.APIError) as exc:
                if isinstance(exc, errors.APIError) and exc.code not in (500, 502, 503):
                    raise
                if retried or len(calls) >= 15:
                    raise
                calls.append(time.monotonic())
                retried = True
                await asyncio.sleep(0.5)
                return await generate_once(instruction, context, schema)

        if isinstance(payload, FollowUp):
            return await generate(CHAT, payload.model_dump(), Answer)
        return await discuss(payload, generate)


app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None, redirect_slashes=False)
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["POST"],
                   allow_headers=["Content-Type"])
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["127.0.0.1", "localhost"])
calls = deque()
slots = asyncio.Semaphore(2)


async def read_payload(request, schema):
    if request.headers.get("origin") not in (None, *ORIGINS):
        raise HTTPException(403, "Origin denied.")
    if request.headers.get("content-type", "").split(";")[0].strip().lower() != "application/json":
        raise HTTPException(415, "Expected JSON.")
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > MAX_BYTES:
            raise HTTPException(413, "Request too large.")
        data.extend(chunk)
    try:
        return schema.model_validate_json(data)
    except ValidationError:
        raise HTTPException(422, "Invalid question or conversation.") from None


async def handle(request, schema):
    try:
        payload = await asyncio.wait_for(read_payload(request, schema), 5)
        # Single worker, shared budget of 15 possible generations per rolling minute.
        now = time.monotonic()
        while calls and calls[0] <= now - 60:
            calls.popleft()
        cost = 1 if schema is FollowUp else 5
        if slots.locked() or len(calls) + cost > 15:
            raise HTTPException(429, "Please wait before retrying.", headers={"Retry-After": "60"})
        calls.extend([now] * cost)
        async with slots:
            return await asyncio.wait_for(run(payload), DEADLINE)
    except HTTPException:
        raise
    except (asyncio.TimeoutError, httpx.TimeoutException):
        raise HTTPException(504, "Request timed out.") from None
    except errors.APIError as exc:
        status = {429: 429, 408: 504, 504: 504, 401: 503, 403: 503, 404: 503}.get(exc.code, 502)
        raise HTTPException(status, "Model request failed.") from None
    except Exception:
        raise HTTPException(502, "Unable to produce a valid response.") from None


@app.middleware("http")
async def private_responses(request: Request, call_next):
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store"
    return response


@app.post("/api/debate")
async def debate(request: Request) -> Decision:
    return await handle(request, Dilemma)


@app.post("/api/chat")
async def chat(request: Request) -> Answer:
    return await handle(request, FollowUp)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000, access_log=False, proxy_headers=False)
