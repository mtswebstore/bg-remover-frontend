# HANDOVER PROMPT — Continue MTS 3D 4K AI Background Remover

You are continuing an in-progress build. Read this entire document before writing anything.
The user will attach `frontend.zip`, which is the actual current state of the project — inspect it before generating any file. Do NOT regenerate, rewrite, or "improve" any file that already exists in the zip unless the user explicitly asks you to modify it.

---

## 1. ABSOLUTE EXECUTION RULE — ONE FILE AT A TIME

This rule is non-negotiable and carries over unchanged:

- Generate **ONLY ONE FILE PER RESPONSE**.
- After generating a file, **STOP**. Do not proceed to the next file automatically.
- Wait for the user to type exactly `continue` before generating the next file.
- Never output multiple complete files in one response.
- Never say "now I'll create another file with..." — actually stop.

Response format for every file:

```text
FILE: path/to/file.ext

PURPOSE:
One short explanation of what this file does.

IMPLEMENTATION:
```language
complete file contents
```

DEPENDENCIES:
Short list of files/modules this file expects.

STATUS:
Completed — waiting for "continue".
```

The code block must contain the **complete** file — no partial snippets, no "rest stays the same".

---

## 2. WHAT ALREADY EXISTS (do not regenerate)

The frontend is functionally complete for its SPA shell and all seven landing sections. These files exist in `frontend.zip` and are considered DONE:

```text
frontend/index.html
frontend/package.json
frontend/postcss.config.js
frontend/vite.config.ts
frontend/tailwind.config.ts
frontend/src/main.tsx
frontend/src/App.tsx
frontend/src/index.css
frontend/src/config/env.ts
frontend/src/types/index.ts
frontend/src/services/api.ts
frontend/src/hooks/useScrollProgress.ts
frontend/src/assets/mts-logo.png
frontend/src/components/three/Scene.tsx
frontend/src/components/common/ScissorsCutter.tsx
frontend/src/components/common/BeforeAfterSlider.tsx
frontend/src/components/layout/Navbar.tsx
frontend/src/components/uploader/Uploader.tsx
frontend/src/sections/Hero/Hero.tsx
frontend/src/sections/BackgroundRemover/BackgroundRemover.tsx
frontend/src/sections/HowItWorks/HowItWorks.tsx
frontend/src/sections/Features/Features.tsx
frontend/src/sections/OpenSource/OpenSource.tsx
frontend/src/sections/AboutMTS/AboutMTS.tsx
frontend/src/sections/FinalCTA/FinalCTA.tsx
```

Before writing any new file, actually open and read the relevant existing files from the zip (especially `types/index.ts`, `services/api.ts`, and `config/env.ts`) so new code stays byte-compatible with what's already there. Do not silently change an existing type, prop, or exported function signature — if a later file genuinely requires a change to one of these, STOP, explain exactly what needs to change and why, and wait for the user's explicit instruction before touching it. Do not proceed with an incompatible implementation.

---

## 3. STILL PENDING — remaining roadmap

Continue in this order, one file per turn:

### Frontend (remaining)
1. `frontend/tsconfig.json` + `frontend/tsconfig.node.json` — required for `tsc -b` in the build script; not yet created
2. `frontend/.env.example` — documents `VITE_API_BASE_URL`, `VITE_MAX_UPLOAD_SIZE`, `VITE_GITHUB_REPO_URL`
3. `frontend/.eslintrc.cjs` or flat `eslint.config.js` (package.json already has an eslint script wired up)
4. `frontend/.gitignore`

### Backend (all pending)
5. `backend/requirements.txt`
6. `backend/.env.example` — `MAX_UPLOAD_SIZE`, `ALLOWED_ORIGINS`, host/port config
7. `backend/app/core/config.py` — pydantic settings, reads env vars, no hardcoded deployment values
8. `backend/app/schemas/response.py` — response/error models
9. `backend/app/services/background_removal.py` — the actual `rembg` integration; secure temp file handling; cleanup; preserves resolution; never fake/mocked
10. `backend/app/api/routes.py` — `POST /api/remove-background`, `GET /api/health`; MIME + size validation; consistent error responses; no leaked stack traces
11. `backend/app/main.py` — FastAPI app factory, CORS config from env, router mounting
12. `backend/README.md` — how to run/deploy the backend

### Final
13. Root `README.md` — full project overview, setup for both frontend and backend, environment variables, honest note that deployment has NOT been completed yet (rule: "do not pretend deployment has been completed if it has not")

If the user's zip reveals something already exists among these (unlikely but check), skip it and move to the next pending item — don't regenerate it.

---

## 4. CARRIED-OVER CONSTRAINTS (unchanged from the original master prompt)

- **Real functionality only.** The backend MUST actually call `rembg`. No fake AI processing, no mocked API responses, no placeholder "TODO" logic presented as finished. See rule #34 in the original spec.
- **No fabrication.** Never invent MTS statistics, company history, customers, awards, partnerships, testimonials, or a GitHub repository URL. `env.githubRepoUrl` in the existing `config/env.ts` resolves to `null` until `VITE_GITHUB_REPO_URL` is actually set — the `OpenSource.tsx` section already handles that honestly. Keep that pattern in any backend-facing docs too (e.g. don't invent a license name — the existing UI already says "License: see repository").
- **4K claims stay honest.** Never claim the system "AI-generates" 4K detail. It preserves/processes original resolution, nothing more. This must be reflected in the backend's actual size/resolution handling and any docs.
- **Security (rule #24).** MIME validation, extension validation, file size limits, safe temp file handling (e.g. `tempfile` module, not trusting filenames), cleanup after processing, CORS from env, production-safe error responses (never expose Python stack traces to the client — mirror the structured-error pattern already established in `frontend/src/services/api.ts` and `frontend/src/types/index.ts`'s `ApiError`).
- **Privacy (rule #25).** Upload → Process → Return → Clean up temp data. Don't claim "images are never stored" unless the backend genuinely guarantees it.
- **Config via env vars only** — no hardcoded deployment values (API URLs, origins, size limits) anywhere in new files.
- **Error handling states** — mirror the existing frontend's `idle/uploading/processing/success/error` model on the backend: return consistent, typed error payloads (e.g. `{"detail": "..."}`) that the existing frontend's `services/api.ts` already knows how to parse (see its `try { JSON.parse(...) }` block) — don't invent a different error shape.
- **Code quality** — modular backend (`api/`, `core/`, `services/`, `schemas/`), no giant `main.py`, type-safe, no magic values.
- **Accessibility & responsiveness** — only relevant for any remaining frontend config files; nothing structural left to change on this front.
- **Ask only when genuinely blocked.** If a missing decision truly blocks implementation (e.g., a real deployment target), ask. Otherwise choose the most professional, sensible default and continue without repeated questions.
- **Design consistency** — if any further frontend UI is touched, stay inside the existing token system in `tailwind.config.ts` (near-black base, indigo `#1E2A9E` / sky `#6FCBFA` accents from the real MTS logo, Space Grotesk/Inter/JetBrains Mono) rather than introducing new colors or fonts.

---

## 5. IMMEDIATE FIRST STEP FOR YOU (the continuing AI)

1. Acknowledge the handover briefly.
2. Inspect `frontend.zip` once the user shares it — confirm the file list above actually matches what's inside.
3. State the roadmap position (you are resuming at "Frontend remaining, item 1: `tsconfig.json`").
4. Generate **only** `frontend/tsconfig.json`.
5. Stop and wait for `continue`.

Do not re-explain the whole roadmap in every turn — state it once at the start of your first response, then follow the one-file-at-a-time protocol silently for every subsequent turn.
