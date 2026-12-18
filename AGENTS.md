# AGENTS.md - DevTree

## Purpose

DevTree is a full-stack educational project for creating a personal space with
shareable links. The repository contains independent `backend` and `frontend`
applications.

## Repository layout

- `backend/`: Express API, Mongoose models, authentication and tests.
- `frontend/`: React UI built with Vite.
- `compose.yaml`: local MongoDB service.
- `README.md`: setup, API and product documentation.

The more specific instructions in `backend/AGENTS.md` or
`frontend/AGENTS.md` take precedence for changes within that folder.

## General engineering rules

- Write all code, identifiers, comments, commit messages and technical
  documentation in English.
- Keep frontend copy that users interact with in Spanish.
- Keep `README.md` in Spanish.
- Do not translate existing frontend user-facing copy from Spanish unless the
  task explicitly requests localization changes.
- Use TypeScript and preserve existing type safety.
- Make small, focused changes that address the requested behavior.
- Do not modify generated dependencies or build output:
  `node_modules/`, `dist/`, `coverage/`, or `.vite/`.
- Do not commit secrets or environment files. Local values belong in `.env`.
- Preserve existing public API contracts unless the change explicitly requires
  changing one, and keep frontend requests and backend responses synchronized.
- Follow existing Spanish copy for the user-facing interface and existing
  status/error conventions unless the task specifies otherwise.
- Remove debug output such as `console.log`.
- When changing behavior, add or update the smallest relevant test set.
- When tests are requested or required after a code change:
  1. Run the smallest relevant test command first.
  2. Then run the corresponding build, unless the tests expose a blocker.
  3. Do not start a dev server, preview server or production server only for
     the agent's own verification unless the user explicitly requested it or
     the task requires manual validation.
- If manual validation or an interactive server is needed, stop and ask the
  user for confirmation before starting it. State what to validate and include
  the exact URL or command when relevant.
- Never silently treat tests, builds or server startup as successful: report
  the command and its result.
- Before finishing, run the targeted tests/build/lint command for the area
  changed and report the exact result.

## Environment and local services

- Install and run backend dependencies inside `backend/`.
- Install and run frontend dependencies inside `frontend/`.
- Start local MongoDB from the repository root:

  ```bash
  docker compose -f compose.yaml up -d mongodb
  ```

- Backend environment variables are documented in `backend/.env.example`.
- Frontend environment variables use the Vite `VITE_` prefix.
- The frontend development server normally uses port `5173`; the API normally
  uses port `3000`.

## Working with this repository

- Read nearby code and tests before editing.
- Respect uncommitted user changes; do not revert or overwrite unrelated work.
- Keep changes consistent across both applications when the task affects their
  contract.
- Update Swagger/OpenAPI annotations when an API route or schema changes.
- Update `README.md` when setup instructions, required environment variables,
  available commands, architecture or local/deployment workflows change.
- Do not claim success without running the relevant verification.
