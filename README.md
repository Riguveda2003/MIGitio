# Migitio AI Voice Agent

GitHub starter repository for the **existing Sarvam Samvaad-hosted** Migitio inbound multilingual voice agent (reported version 8). Samvaad runs the agent. This repository documents the configuration and includes a Node.js/TypeScript webhook scaffold; it is **not an exported runnable copy of the agent**.

## Contents
- `config/agent.json`: configuration snapshot from Genie-provided text, not independently verified.
- `config/system-prompt.md`: placeholder: copy the complete live prompt from Samvaad manually.
- `kb/migitio-ai-faq.md`: draft FAQ for review, not automatically synced to Samvaad.
- `src/server.ts`: health endpoint and guarded webhook scaffold.
- `docs/api-integration.md`: SDK and webhook integration caveats.

## Local setup
Requires Node.js 20+.

1. `npm install`
2. Copy `.env.example` to `.env` and configure local values. Never commit `.env`.
3. `npm run dev`
4. Open `http://localhost:3000/health` to verify the server.
5. `npm test` and `npm run build`

## Before enabling webhooks
Confirm Samvaad's official signature header, signing scheme, payload shape and delivery settings. The example handler rejects events until a secret and header are configured. Its HMAC method is illustrative, not verified as provider-compatible.

## Before enabling browser voice
The SDK sample provided by Genie was unverified and exposed a browser API key. It is intentionally not shipped as executable integration. Implement a documented server-mediated authentication/session flow after verifying the current official SDK API.

## Publishing to GitHub
Create a new repository, unzip this package into it, then:

```sh
git init
git add .
git commit -m "Initial Migitio integration scaffold"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Review any config identifiers, prompts and FAQ content for public-release suitability. Never commit credentials, customer details, transcripts or recordings.

## Current limitations
No live call transfer number is configured. Pricing, hours and location are not verified. A 900-second maximum call duration is **not** the same as a 900-millisecond end-of-speech window.
