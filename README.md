# DevTree

DevTree es una aplicación para crear un espacio personal donde guardar y
compartir enlaces, con una experiencia similar a Linktree.

Este proyecto tiene un objetivo didáctico: aprender a desarrollar una aplicación
full stack con Node.js, Express, TypeScript, React y MongoDB, avanzando paso a
paso desde el backend hasta la interfaz de usuario.

## Estado actual

El proyecto incluye:

- API con Express y TypeScript.
- Persistencia de usuarios con MongoDB y Mongoose.
- Registro e inicio de sesión de usuarios con validación y contraseñas cifradas.
- Interfaz de React para registro e inicio de sesión.
- Validación de formularios y mensajes de estado con Sonner.
- Pruebas unitarias e integración para el backend.
- Pruebas de componentes para el frontend.
- Configuración de MongoDB local mediante Docker.
- Documentación interactiva de la API con Swagger.

## Estructura

```text
DevTree/
├── backend/       # API Express, modelos, validación y pruebas
├── frontend/      # Aplicación React y pruebas de componentes
├── compose.yaml   # MongoDB local
└── README.md      # Documentación general del proyecto
```

## Tecnologías

- Node.js
- Express 5
- TypeScript
- MongoDB y Mongoose
- React 19 y React Router
- React Hook Form y Axios
- Tailwind CSS
- Sonner
- Vitest, Testing Library y Supertest
- Docker Compose

## Requisitos

- Node.js 20 o superior
- npm
- Docker y Docker Compose

## Instalación y configuración

Instala las dependencias de ambas aplicaciones:

```bash
cd backend
npm install

cd ../frontend
npm install

cd ..
```

### Backend

Copia el archivo de variables de entorno:

```bash
cd backend
cp .env.example .env
```

Variables disponibles:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/devtree
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret
```

- `MONGODB_URI`: URI de conexión a MongoDB.
- `FRONTEND_URL`: origen permitido por CORS para el frontend.
- `JWT_SECRET`: clave utilizada para firmar los tokens de sesión.

### Frontend

Crea un archivo `.env.local` dentro de `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

`VITE_API_URL` debe incluir el prefijo `/api/v1` usado por la API.

## Desarrollo local

Inicia MongoDB desde la raíz del proyecto:

```bash
docker compose -f compose.yaml up -d mongodb
```

Comprueba que el servicio esté disponible:

```bash
docker compose -f compose.yaml ps
```

Inicia la API:

```bash
cd backend
npm run dev
```

Por defecto, la API estará disponible en `http://localhost:3000`.

Para permitir solicitudes sin un origen permitido por CORS, por ejemplo desde
herramientas como Postman, usa:

```bash
cd backend
npm run dev:api
```

En otra terminal, inicia el frontend:

```bash
cd frontend
npm run dev
```

Por defecto, la interfaz estará disponible en `http://localhost:5173`.

Rutas disponibles en el frontend:

- `http://localhost:5173/auth/register`
- `http://localhost:5173/auth/login`

## Documentación de la API

El backend expone documentación interactiva de Swagger:

```text
http://localhost:3000/docs
```

La especificación OpenAPI 3 está disponible como JSON:

```text
http://localhost:3000/swagger.json
```

Swagger documenta los endpoints de registro e inicio de sesión, sus
solicitudes, respuestas de validación y errores de autenticación.

### Registro de usuarios

Endpoint:

```text
POST /api/v1/auth/register
```

Ejemplo de cuerpo:

```json
{
  "handle": "mi-usuario",
  "name": "Mi Nombre",
  "email": "usuario@example.com",
  "password": "123456"
}
```

### Inicio de sesión

Endpoint:

```text
POST /api/v1/auth/login
```

Ejemplo de cuerpo:

```json
{
  "email": "usuario@example.com",
  "password": "123456"
}
```

Si las credenciales son válidas, el endpoint responde con estado `200` y el
token JWT como contenido de texto. El frontend guarda ese token en
`localStorage` con la clave `AUTH_TOKEN`.

Los endpoints responden con estado `400` y una lista de errores cuando los datos
no cumplen las validaciones.

## Tests

### Backend

Desde `backend/`, ejecuta las pruebas unitarias:

```bash
npm test
```

Ejecuta las pruebas en modo interactivo:

```bash
npm run test:watch
```

Ejecuta las pruebas de integración:

```bash
npm run test:integration
```

La integración utiliza `mongodb-memory-server`: crea una instancia temporal
de MongoDB y no modifica la base de datos local.

Comprueba la cobertura:

```bash
npm run test:coverage
```

El informe se genera en `backend/coverage/index.html`. La ejecución falla si
alguna métrica queda por debajo del 80 %.

### Frontend

Desde `frontend/`, ejecuta las pruebas de componentes:

```bash
npm test
```

Para comprobar el código con ESLint:

```bash
npm run lint
```

## Compilación y ejecución

### Backend

Genera la versión compilada desde `backend/`:

```bash
npm run build
```

Ejecuta el resultado compilado:

```bash
npm start
```

### Frontend

Genera la versión estática desde `frontend/`:

```bash
npm run build
```

## MongoDB

Para detener MongoDB sin borrar los datos:

```bash
docker compose -f compose.yaml down
```

Para detener MongoDB y eliminar los datos persistidos:

```bash
docker compose -f compose.yaml down --volumes
```

## Producción

En producción no debe arrancarse el servicio local de Docker.

- Configura `MONGODB_URI` con la conexión de la base de datos de producción,
  por ejemplo MongoDB Atlas.
- Configura `FRONTEND_URL` con el origen público del frontend.
- Configura `JWT_SECRET` con una clave segura y `JWT_EXPIRES_IN` con la duración
  deseada de los tokens.
- Configura `VITE_API_URL` antes de generar el frontend para que apunte al
  backend público.
- Guarda las credenciales en el gestor de secretos del entorno de despliegue.
