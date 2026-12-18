# AGENTS.md - Frontend

## Scope

These instructions apply to all files under `frontend/`.

## Stack

- React 19, TypeScript and Vite.
- React Router for routing.
- React Hook Form for forms.
- Axios for API communication.
- Sonner for toasts.
- Tailwind CSS 3 for styling.

## Structure

- `src/main.tsx`: application entry point.
- `src/router.tsx`: route definitions.
- `src/layouts/`: layouts shared by route groups.
- `src/views/`: route-level screens.
- `src/components/`: reusable UI components.
- `src/config/`: application clients and configuration.
- `src/types/`: shared TypeScript types.

## UI conventions

- Preserve the existing Spanish user-facing copy.
- Prefer existing utility classes and visual patterns from Tailwind and the auth
  layout.
- Keep components focused and route-level behavior in `src/views/`.
- Use semantic HTML, associated labels, clear placeholders and visible
  validation feedback.
- Preserve keyboard and form submission behavior.
- Reuse `ErrorMessage`, Sonner toasts and the shared Axios instance rather than
  creating parallel patterns.
- Avoid unrelated visual redesigns unless requested.

## Forms and API calls

- Before implementing or changing a frontend integration with the backend API,
  consult the Swagger/OpenAPI documentation:
  - locally while the backend is running: `http://localhost:3000/docs`;
  - OpenAPI JSON: `http://localhost:3000/swagger.json`.
- Verify the route, HTTP method, request body, expected status codes and
  response shape in the API documentation before writing or updating Axios
  calls.
- If the backend contract does not match the documentation or the requested
  behavior is ambiguous, update or clarify the backend contract instead of
  inventing a response shape in the frontend.
- Define form data shapes in `src/types/index.ts`.
- Use React Hook Form for registration and authentication forms.
- Configure defaults explicitly and use `reset()` after successful mutations.
- Keep confirmation-only fields out of API payloads unless the backend contract
  explicitly requires them.
- Use `api` from `src/config/axios.ts`.
- Configure the API origin through `VITE_API_URL`.
- Preserve `/auth/login` and `/auth/register` request/response behavior.
- Handle Axios errors with `isAxiosError(error)` and only access
  `error.response` when a response exists.
- Keep backend and frontend validation aligned. In particular, verify password
  minimum lengths and confirmation behavior before changing either side.

## Routing

- Use React Router route definitions in `src/router.tsx`.
- Group shared layouts at the layout level.
- Use navigation functions or `<Link>` consistently for redirects and links.
- Preserve route paths under `/auth/...` unless the task changes the navigation
  contract.

## npm Commands

Before running any npm command, enter the frontend folder:

```bash
cd frontend
```

### Development deployment

```bash
npm run dev
npm run lint
```

- `npm run dev` starts the Vite development server.
- Run `npm run lint` after TypeScript or React changes.

### Tests

```bash
npm test
```

- Vitest runs the frontend component tests with jsdom.
- Place tests in `frontend/tests/`, grouped by application area, for example
  `tests/views/` for route-level views.
- Put shared test setup in `frontend/tests/setup.ts`.
- Keep test imports pointing to source files from `frontend/src/`.
- Run `npm test` for frontend test changes.
- Run `npm run build` after the relevant tests.
- Do not run `npm run dev` or `npm run preview` automatically for manual
  validation; ask for confirmation and specify the visual flow the user should
  check.

### Production deployment

From `frontend/`, generate and verify the production artifact:

```bash
npm run build
npm run preview
```

- `npm run build` runs `tsc -b` and generates static files in `dist/`.
- `npm run preview` serves the compiled result locally for a final check.
- The real deployment must serve the generated `dist/` content from the chosen
  static hosting provider.
- Configure `VITE_API_URL` before generating the build so it points to the
  public backend.
