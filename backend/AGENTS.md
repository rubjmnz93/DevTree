# AGENTS.md - Backend

## Scope

These instructions apply to all files under `backend/`.

## Stack

- Node.js, Express 5 and TypeScript.
- Mongoose for MongoDB.
- bcrypt for password hashing.
- express-validator for request validation.
- Vitest and Supertest for tests.
- Swagger UI and swagger-jsdoc for API documentation.

## Structure

- `src/index.ts`: process startup and database connection.
- `src/server.ts`: Express application and middleware setup.
- `src/router.ts`: API route definitions.
- `src/handlers/`: request handlers.
- `src/models/`: Mongoose schemas and models.
- `src/middleware/`: Express middleware.
- `src/config/`: database, CORS and Swagger configuration.
- `src/utils/`: reusable helpers.
- `tests/`: unit and integration tests.

## API conventions

- Mount routes under `/api/v1`.
- Place route-specific validation in `src/router.ts` before the handler.
- Continue using the existing JSON response shapes:
  - validation failures: status `400` with an `errors` array;
  - duplicate email or handle: status `409` with `{ error: ... }`;
  - incorrect login credentials: status `401` with `{ error: ... }`;
  - registration success: status `201`;
  - login success: status `200`.
- Keep passwords hashed in the database and never return password or password
  hashes in API responses.
- Normalize handles before uniqueness checks and persistence.
- Keep database access and password handling in established model/utility
  abstractions rather than adding ad hoc logic to routes.
- Add or update `@openapi` annotations for public route changes.

## Validation and errors

- Prefer express-validator rules plus `handleInputErrors` middleware.
- Do not send validation or successful responses from handlers while relying on
  hidden middleware behavior.
- Preserve useful, explicit error messages and avoid exposing internal
  exceptions or MongoDB details.

## Comandos npm

Antes de ejecutar cualquier comando npm, entra en la carpeta del backend:

```bash
cd backend
```

### Despliegue en desarrollo

```bash
npm run dev
```

Inicia el servidor con nodemon y recarga automática.

### Tests

Los siguientes comandos se deben ejecutar desde `backend/`:

```bash
npm test
npm run test:watch
npm run test:integration
npm run test:coverage
```

- Unit tests mock external dependencies and database operations.
- Integration tests use `mongodb-memory-server`; do not require Docker for
  `test:integration`.
- `test:coverage` enforces the configured 80% thresholds.
- For handler changes, test validation, duplicate/conflict cases, success,
  database interactions and password handling as applicable.
- Mock Mongoose and bcrypt consistently with the patterns in `tests/`.

### Despliegue de producción

Desde `backend/`, genera y ejecuta el artefacto compilado:

```bash
npm run build
npm start
```

- `npm run build` genera JavaScript compilado en `dist/`.
- `npm start` ejecuta `node dist/index.js`.
- Configura `MONGODB_URI` y otras variables necesarias mediante el gestor de
  secretos del entorno de despliegue.
- No inicies Docker Compose ni uses la base de datos local en producción.

## Database

- The local URI defaults to
  `mongodb://127.0.0.1:27017/devtree`.
- Do not connect integration tests to the user's local database.
- Store the URI in `MONGODB_URI`; never commit credentials.
- Use Docker Compose for manual local MongoDB work:

  ```bash
  docker compose -f ../compose.yaml up -d mongodb
  ```
