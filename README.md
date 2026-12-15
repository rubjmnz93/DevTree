# DevTree

## MongoDB para desarrollo y tests

MongoDB se ejecuta en Docker únicamente en local. Arranca el servicio con:

```bash
docker compose up -d mongodb
```

La base de datos queda disponible en `mongodb://127.0.0.1:27017/devtree`.
Puedes copiar `.env.example` a `.env` para guardar esa URI en local. Comprueba
el estado con `docker compose ps`; para detener MongoDB sin borrar los datos:

```bash
docker compose down
```

Para borrar también los datos persistidos del contenedor:

```bash
docker compose down --volumes
```

## Producción

En producción no se debe arrancar el servicio local de Docker. Configura
`MONGODB_URI` en el entorno de despliegue con la URI de conexión de MongoDB
Atlas y guarda las credenciales en el gestor de secretos del despliegue, no en
el repositorio. La aplicación todavía no incluye una capa de conexión a
MongoDB; esta configuración deja preparada la infraestructura local y la
variable de entorno para cuando se integre.
