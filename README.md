# MinSplit

MinSplit helps you weigh a decision from two perspectives. **Logic** examines costs, risks, and practical constraints. **Emotion** considers your values and how each choice might feel. After two rounds of debate, a mediator recommends a next step.

> Should I take a job I’m more excited about if it adds an hour to my commute?
>
> What if I can work from home three days a week?

## How it works

The React and TypeScript frontend displays the debate and verdict. A FastAPI backend calls Gemini with a separate prompt for each role and validates each response with Pydantic. Follow-ups include the original dilemma, the verdict, the debate, and up to three recent exchanges.

## Quick start

You’ll need Python 3.10+, Node.js 24, and a [Gemini API key](https://aistudio.google.com/apikey).

```sh
git clone https://github.com/Kaushik-Ramanathan/Minsplit.git
cd Minsplit
npm ci
```

<details>
<summary>Windows (PowerShell)</summary>

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set `GEMINI_API_KEY` in `.env`, then start the backend.

```powershell
.\.venv\Scripts\python.exe -m backend.main
```

</details>

<details>
<summary>macOS and Linux</summary>

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
test -f .env || cp .env.example .env
```

Set `GEMINI_API_KEY` in `.env`, then start the backend.

```sh
.venv/bin/python -m backend.main
```

</details>

In a **second terminal**, run `npm run dev` from the repository root. Open [MinSplit](http://127.0.0.1:3000) and select **Start**.

## Testing

Run `npm test` for frontend checks and `python -m unittest discover -s tests` in the activated Python environment for backend tests. Both run offline.

With the backend running, `node tests/live.mjs` evaluates a sample debate and follow-up against the [evaluation rubric](tests/rubric.mjs). This uses Gemini API quota.

## Privacy

MinSplit runs locally and sends questions and conversation context to Gemini. The API key stays on the backend. Keep `.env` private and outside synced folders. The local API has no authentication, so keep it on localhost.
