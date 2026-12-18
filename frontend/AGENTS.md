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

## Comandos npm

Antes de ejecutar cualquier comando npm, entra en la carpeta del frontend:

```bash
cd frontend
```

### Despliegue en desarrollo

```bash
npm run dev
npm run lint
```

- `npm run dev` inicia el servidor de desarrollo de Vite.
- Ejecuta `npm run lint` después de cambios en TypeScript o React.

### Tests

El proyecto frontend no incluye actualmente un runner de tests. No añadas
Jest, Vitest u otro framework para una modificación trivial.

### Despliegue de producción

Desde `frontend/`, genera y verifica el artefacto de producción:

```bash
npm run build
npm run preview
```

- `npm run build` ejecuta `tsc -b` y genera los archivos estáticos en `dist/`.
- `npm run preview` sirve localmente el resultado compilado para una última
  comprobación.
- La publicación real debe servir el contenido generado en `dist/` desde el
  hosting estático elegido.
- Configura `VITE_API_URL` antes de generar la build para que apunte al backend
  público.
