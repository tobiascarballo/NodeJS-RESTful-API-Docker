# NodeJS RESTful API + Docker (Users API)

## 📝 Descripción

API RESTful sencilla escrita en Node.js y Express que expone un CRUD de usuarios y utiliza PostgreSQL como base de datos. El proyecto incluye configuración para Docker y docker-compose, de modo que se puede ejecutar como contenedores (API + DB), o en modo desarrollo usando npm / nodemon.

La API permite operaciones para listar usuarios, ver un usuario por id, crear, actualizar y eliminar usuarios.

---

## 🛠️ Tecnologías y Herramientas

* **Lenguaje:** JavaScript (ES6+)
* **Entorno:** Node.js
* **Framework:** Express
* **ORM:** Sequelize
* **Base de datos:** PostgreSQL
* **Contenerización:** Docker + Docker Compose
* **Herramienta dev:** nodemon

---

## 🚀 Cómo ejecutar el proyecto

Este repositorio ofrece 2 formas de ejecutar la aplicación: (A) en local con Node.js / npm (modo desarrollo) y (B) con Docker / docker-compose (modo contenedorizado). Asegúrate de tener instalados Node.js y/o Docker según la opción que quieras usar.

### 1. Prerrequisitos

* Node.js (para ejecutar localmente) — https://nodejs.org/
* Docker + Docker Compose (para correr en contenedores) — https://docs.docker.com/

### 2A. Instalar y ejecutar en modo desarrollo (npm)

1. Clonar el repositorio:

```bash
git clone <REPO_URL>
cd NodeJS-RESTful-API-Docker
```

2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar en modo desarrollo (con nodemon):

```bash
npm run dev
```

La API se expondrá por defecto en http://localhost:3000 (puedes cambiar el puerto con la variable de entorno PORT).

### 2B. Ejecutar con Docker + docker-compose

1. Construir y levantar los servicios (API + Postgres):

```bash
docker-compose up --build
```

2. Esto levantará dos contenedores:

* Postgres (contenedor llamado `my_postgres`, puerto 5432)
* API (contenedor llamado `api_node`, puerto 3000)

3. Variables por defecto (definidas en `docker-compose.yml`):

* POSTGRES_USER=admin
* POSTGRES_PASSWORD=admin123
* POSTGRES_DB=apidb

El volumen `./data` en la raíz del proyecto se monta en `/var/lib/postgresql/data` para persistir los datos.

---

## 🧭 Endpoints principales (Users)

La API expone rutas REST básicas para los usuarios:

* GET /users — Obtener todos los usuarios
* GET /users/:id — Obtener un usuario por id
* POST /users — Crear usuario (body JSON: { name, email })
* PUT /users/:id — Actualizar usuario (body JSON: { name?, email? })
* DELETE /users/:id — Eliminar usuario

Ejemplos (curl):

```bash
# Listar usuarios
curl http://localhost:3000/users

# Obtener usuario ID 1
curl http://localhost:3000/users/1

# Crear usuario
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Juan","email":"juan@example.com"}'

# Actualizar usuario
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d '{"name":"Nuevo Nombre"}'

# Eliminar usuario
curl -X DELETE http://localhost:3000/users/1
```

---

## 📁 Estructura principal del proyecto

Algunos archivos y carpetas importantes:

* `docker-compose.yml` — Orquesta Postgres + API
* `dockerfile` — Imagen Docker para la API Node
* `server.js` — Servidor Express y definición de rutas CRUD
* `package.json` — scripts y dependencias (dev: nodemon, start: node server.js)
* `config/database.js` — Configuración Sequelize / PostgreSQL
* `models/User.js` — Modelo Sequelize para tabla users
* `data/` — Volumen para los datos de PostgreSQL persistentes

---

## ⚙️ Scripts disponibles

* `npm run dev` — Inicia servidor con nodemon (modo desarrollo)
* `npm start` — Inicia servidor con Node.js (modo producción)

---

## 🧩 Notas y recomendaciones

* La base de datos por defecto (al usar docker-compose) se crea como `apidb` con el usuario `admin` y la contraseña `admin123`.
* `server.js` incluye reintentos de conexión a la DB antes de levantar el servidor — útil cuando DB y API arrancan en paralelo en contenedores.
* Si queres cambiar credenciales o puerto de Postgres, modifícalas en `docker-compose.yml` y en `config/database.js` o crea variables de entorno y actualiza la lectura.

---

## 📜 Licencia

MIT

---

**Desarrollado por Tobías Carballo**
*Estudiante de Licenciatura en Sistemas | UADER*
[LinkedIn](https://www.linkedin.com/in/tobias-carballo/)
