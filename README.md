# feature-add-endpoint

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `ts`, `express`

## Prompt

> Add a POST /echo route to the express server in src/server.ts. The route should return the JSON request body verbatim in the response body with status 200. Add nothing else; keep the existing GET /health route intact.

## Success criteria

src/server.ts now registers `app.post("/echo", ...)` that responds with `req.body` as JSON, status 200. It must still register GET /health returning { ok: true }. The express and body-parsing middleware chain must be set up so JSON bodies are parsed.

## Budget

- Max turns: 12
- Max cost (USD): 0.75
- Timeout: 150s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
