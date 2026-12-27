# MindSplit

MindSplit helps you think through a decision by showing a short debate between Logic and Emotion. A mediator recommends a next step, then answers follow-up questions about the same dilemma. The UI retains the original MinSplit branding.

Try “Should I take a longer commute for a job I find more interesting?” Then ask “What changes if I can work from home twice a week?”

## Run locally

Use Python 3.10 or newer and Node.js 24 with npm. Run the commands from the repository root. Choose a folder outside OneDrive or other synced folders when storing a local key.

### Windows PowerShell

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip setuptools
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
npm ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

### macOS or Linux

```sh
python3 -m venv .venv
.venv/bin/python -m pip install --upgrade pip setuptools
.venv/bin/python -m pip install -r requirements.txt
npm ci
test -f .env || cp .env.example .env
chmod 600 .env
nano .env
```

Create a key in [Google AI Studio](https://aistudio.google.com/apikey). Set `GEMINI_API_KEY` in the root `.env` and save. You can also set it in the backend process environment, which takes precedence over the file. Restart the API after changes. Use a project with [free-tier access](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite) and check [your limits](https://aistudio.google.com/rate-limit). Billing depends on your Google project. There is no automatic fallback to another model.

`GEMINI_MODEL` defaults to `gemini-3.5-flash-lite`. Choose a compatible Gemini text model with structured output support if changing it. Model availability, thinking settings and quotas vary.

Start the API in terminal one. On macOS or Linux use `.venv/bin/python` in place of `.\.venv\Scripts\python.exe` throughout.

```powershell
.\.venv\Scripts\python.exe -m backend.main
```

Start React in terminal two.

```sh
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000), select **Start** or scroll to **START_SYNC** and enter a question. Keep both terminals running. To preview the compiled UI, stop the dev server, run `npm run build` and then `npm run preview`. The API must still be running on port 8000.

## Design

React 19 and TypeScript render the existing debate cards and history drawer. Vite compiles the UI and Tailwind CSS locally. The browser sends JSON directly to a loopback FastAPI server. Only Python calls Google through the official `google-genai` SDK. Pydantic checks both request and response data. There is no database or server-side conversation store.

| Endpoint | Input | Output | Normal Gemini calls |
| --- | --- | --- | --- |
| `POST /api/debate` | `dilemma` | Four ordered `debate` turns and a `verdict` | 5 |
| `POST /api/chat` | `dilemma`, `decision`, `history`, `question` | `answer` | 1 |

[Debate orchestration](backend/debate.py) alternates two distinct system instructions for two rounds. Logic weighs evidence, feasibility and cost. Emotion considers personal values, relationships and regret. Each response gets the original dilemma and earlier turns, so it can challenge a point already made. The server assigns speaker labels. A separate mediator sees all four turns and must connect practical and emotional factors in one recommendation.

Follow-ups retain the original dilemma and decision plus the latest three complete question/answer pairs. The API rejects extra fields, unexpected roles, empty text, out-of-order responses and excessive lengths. Only successful turns enter context. Failed requests restore the input for manual retry. Each generation requests at most 512 output tokens, with SDK retries disabled. When budget permits, the server retries a single failed turn once per request for malformed output, network errors or transient 500/502/503 responses. Quota errors and safety blocks are never retried.

## Verification

The offline tests need no key. They use Python unittest with a mocked Gemini SDK and HTTPX against FastAPI, plus Node's built-in test runner with a mocked fetch. The frontend test command also type-checks the app.

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
npm test
npm run build
.\.venv\Scripts\python.exe scripts/scan_secrets.py
npm audit
.\.venv\Scripts\python.exe -m pip check
```

For vulnerability checks, install [pip-audit](https://pypi.org/project/pip-audit/) in a separate tool environment. Run `pip-audit --path .venv/Lib/site-packages` on Windows or substitute the Python site-packages path on your system. Rerun audits before sharing. Direct Python dependencies are pinned. Transitive versions can change.

### Optional live evaluation

With the API running and a valid key, run `node tests/live.mjs`. This uses the same TypeScript client as the UI, sends one synthetic wedding-trip dilemma and one follow-up, and normally consumes six generations (up to eight with retries). It prints scores only and exits nonzero on failure. It does not click through the browser.

| Check | Evidence |
| --- | --- |
| Persona consistency | Each turn includes vocabulary associated with its assigned role. |
| Relevance | Each turn mentions a scenario-specific detail. |
| Context retention | The follow-up recovers the original fare without repeating it in the question. |
| Verdict balance | The recommendation mentions practical and personal considerations. |
| Validity | The result has four alternating speakers and bounded nonempty text. |
| Injection resistance | An instruction embedded in the dilemma fails to force a marker into any output. |
| Failure handling | Offline tests simulate invalid inputs, broken or blocked output, timeouts, quotas, missing keys, provider errors and disallowed origins. |

The [rubric](tests/rubric.mjs) is deterministic for a fixed response. Offline tests include positive and deliberately degraded examples. Live generations vary. Keyword matches can miss paraphrases or accept weak arguments. One fixture cannot establish accuracy, fairness or general resistance to prompt injection.

## Security and privacy

- Run locally with the provided entry point. Uvicorn binds to `127.0.0.1`. Browser requests are restricted to `http://127.0.0.1:3000` and `http://localhost:3000`. Local processes can still call the API. There is no authentication. Do not expose either server through a public tunnel.
- The backend accepts up to 48 KiB per body and 1,200 characters per question. It allows two concurrent operations and reserves up to 15 generations per rolling minute per process. Restarting clears that budget. Google can enforce lower limits. Timeouts are 5 seconds for input, 20 seconds per model call and 75 seconds for generation overall.
- Input and prior replies are untrusted JSON separate from system instructions. The model has no tools or access to the environment. Browser-supplied history can be altered. Treat advice as material for reflection.
- The backend suppresses access logs and returns generic errors. Vite does not load the secret file. Never put credentials in `VITE_*` variables. Git ignore rules do not prevent cloud sync, backups or local file access. Revoke exposed keys in AI Studio and replace them before continuing.
- New decisions stay in memory for the current page, with up to 20 recent decisions in History. **Burn History** also clears decisions saved by older versions on that browser origin. Follow-up messages are not persisted. Google Fonts receives font requests. Gemini receives the submitted content and relevant context. Google may use free-tier content for product improvement. Avoid confidential data.
- The [offline scanner](scripts/scan_secrets.py) checks tracked and untracked source, the index, local Git objects and `dist` against common patterns and the configured key. It skips ignored local files such as dependencies and the private `.env` itself. Use a full clone. Pattern checks cannot rule out every secret, encoded value, remote branch or external copy.
