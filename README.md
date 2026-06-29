# MatchCotas Backend

Backend para una aplicación de match de mascotas, construido con Node.js, Express y MongoDB. Este proyecto expone una API para gestionar mascotas disponibles y registrar matches.

## Características

- Obtener mascotas disponibles para match.
- Actualizar el estado de una mascota como matchada.
- Registrar matches en la base de datos.
- Consultar y eliminar matches existentes.
- Conexión con MongoDB mediante Mongoose.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js 20 o superior
- pnpm o npm
- MongoDB en ejecución localmente o una instancia en MongoDB Atlas

## Instalación

1. Clona el repositorio:

```bash
git clone <url-del-repositorio>
cd matchcotas-back
```

2. Instala las dependencias:

```bash
pnpm install
```

O, si prefieres npm:

```bash
npm install
```

## Configuración del archivo .env

Este proyecto requiere un archivo `.env` en la raíz del proyecto para configurar la conexión a la base de datos.

### ¿Qué es .env?

El archivo `.env` almacena variables de entorno sensibles o configurables, como la URL de conexión a MongoDB. Estas variables son leídas por Node.js cuando se inicia la aplicación.

### Crear el archivo .env

Crea un archivo llamado `.env` en la carpeta raíz del proyecto y agrega lo siguiente:

```env
DB_CONNECT=mongodb://127.0.0.1:27017/matchcotas
```

### Explicación de la variable

- `DB_CONNECT`: es la cadena de conexión a MongoDB. Es obligatoria para que el backend pueda conectarse a la base de datos.

#### Ejemplos de valores válidos

- Para MongoDB local:

```env
DB_CONNECT=mongodb://127.0.0.1:27017/matchcotas
```

- Para MongoDB Atlas:

```env
DB_CONNECT=mongodb+srv://<usuario>:<password>@<cluster-url>/<dbname>?retryWrites=true&w=majority
```

> Importante: nunca subas tu archivo `.env` a GitHub. Ya está incluido en `.gitignore`.

## Ejecutar el proyecto

Inicia el servidor con:

```bash
pnpm dev
```

O con npm:

```bash
npm run dev
```

El servidor quedará disponible en:

```text
http://localhost:3000
```

## Endpoints de la API

### Mascotas

- `GET /api/mascotas` — devuelve las mascotas que aún no fueron matchadas.
- `PUT /api/mascotas/:id` — actualiza el estado de una mascota como matchada.

### Matches

- `GET /api/matches` — devuelve todos los matches registrados.
- `POST /api/matches` — crea un nuevo match.
- `DELETE /api/matches/:id` — elimina un match por su ID.

## Estructura del proyecto

```text
api/              # Punto de entrada de la aplicación
controllers/      # Lógica de los endpoints
models/           # Modelos de Mongoose
routes/           # Definición de rutas
database/         # Configuración de conexión a MongoDB
```

## Notas importantes

- Asegúrate de que MongoDB esté corriendo antes de iniciar la API.
- Si cambias la base de datos o el puerto, actualiza la variable `DB_CONNECT` según corresponda.
- En caso de usar una base remota, verifica que tu IP esté autorizada en MongoDB Atlas.

## Licencia

Este proyecto se distribuye bajo la licencia ISC.
