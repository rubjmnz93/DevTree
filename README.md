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
- Pruebas unitarias e integración con MongoDB.
- Configuración de MongoDB local mediante Docker.

El frontend con React y las funcionalidades completas de gestión y
compartición de enlaces forman parte de las siguientes etapas del proyecto.

## Estructura

```text
DevTree/
├── backend/       # API, pruebas y configuración del servidor
├── compose.yaml   # MongoDB local
└── README.md      # Documentación general del proyecto
```

El frontend se añadirá en una carpeta `frontend/` en una etapa posterior.

## Tecnologías

- Node.js
- Express
- TypeScript
- MongoDB y Mongoose
- React (próximamente)
- Vitest y Supertest
- Docker Compose

## Requisitos

- Node.js
- npm
- Docker y Docker Compose

## Instalación

Instala las dependencias:

```bash
cd backend
npm install
```

Crea el archivo de variables de entorno:

```bash
cp .env.example .env
```

El archivo `.env.example` contiene la configuración local:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/devtree
```

## Desarrollo local

Inicia MongoDB:

```bash
docker compose -f ../compose.yaml up -d mongodb
```

Comprueba que el servicio esté disponible:

```bash
docker compose -f ../compose.yaml ps
```

Inicia el servidor en modo desarrollo:

```bash
npm run dev
```

Por defecto, la API estará disponible en `http://localhost:3000`.

### API documentation

The backend exposes interactive Swagger documentation at:

```text
http://localhost:3000/docs
```

The OpenAPI 3 specification is available as JSON at:

```text
http://localhost:3000/swagger.json
```

Swagger documents the registration and login endpoints, request schemas,
validation responses, and authentication errors. Generic example values are
used in the documentation.

### Registro de usuarios

El endpoint actual para registrar usuarios es:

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

El endpoint para iniciar sesión es:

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

Los endpoints de registro e inicio de sesión responden con estado `400` y una
lista de errores cuando los datos enviados no cumplen las validaciones.

## Tests

Ejecuta las pruebas unitarias:

```bash
npm test
```

Ejecuta las pruebas en modo interactivo:

```bash
npm run test:watch
```

Ejecuta las pruebas de integración con MongoDB:

```bash
npm run test:integration
```

La integración utiliza `mongodb-memory-server`, que crea una instancia temporal
de MongoDB. No requiere el servicio Docker local ni modifica la base de datos
`devtree`.

Comprueba la cobertura:

```bash
npm run test:coverage
```

El informe se muestra en la terminal y se genera en `coverage/index.html`. La
ejecución falla si alguna métrica queda por debajo del 80 %.

## Compilación y ejecución

Genera la versión compilada:

```bash
npm run build
```

Ejecuta la versión compilada:

```bash
npm start
```

## MongoDB

Para detener MongoDB sin borrar los datos:

```bash
docker compose -f ../compose.yaml down
```

Para detener MongoDB y eliminar los datos persistidos:

```bash
docker compose -f ../compose.yaml down --volumes
```

## Producción

En producción no debe arrancarse el servicio local de Docker. Configura
`MONGODB_URI` con la URI de conexión de la base de datos de producción, por
ejemplo MongoDB Atlas, y guarda las credenciales en el gestor de secretos del
entorno de despliegue.
