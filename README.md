# ExpGaming API

API REST desarrollada con **Node.js**, **Express** y **Mongoose** conectada a **MongoDB Atlas** para gestionar el catálogo de videojuegos, reseñas con imagen y biblioteca personal de usuarios de la aplicación móvil **ExpGaming**.

---

## Arquitectura y flujo de datos

```text
App Móvil (Expo / React Native)
       │  fetch (EXPO_PUBLIC_API_URL)
       ▼
API REST (Express - Puerto 4000)
       │  Validación de esquemas y tipos (Mongoose)
       ▼
Base de Datos NoSQL (MongoDB Atlas - exgaming)
```

- **Enrutamiento (`src/routes/apiRoutes.js`):** expone los endpoints REST para listar, crear, actualizar y eliminar registros.
- **Modelos y validación (`src/models/`):** define los esquemas Mongoose (`Juego`, `Resena`, `ColeccionUsuario`) con tipos estrictos, campos requeridos e índices para optimizar consultas.
- **Conexión (`src/config/db.js`):** conecta el servidor con MongoDB Atlas mediante la variable de entorno `MONGODB_URI`.

---

## Estructura del proyecto

```text
expgaming-api/
├── src/
│   ├── config/
│   │   └── db.js                 # Conexión a MongoDB Atlas con Mongoose
│   ├── models/
│   │   ├── ColeccionUsuario.js   # Esquema de biblioteca/progreso del usuario
│   │   ├── juegos.js             # Esquema de catálogo de videojuegos
│   │   └── Resena.js             # Esquema de reseñas y URL/URI de imagen
│   ├── routes/
│   │   └── apiRoutes.js          # Rutas REST (GET, POST, PUT/PATCH, DELETE)
│   └── server.js                 # Configuración de Express, CORS, JSON y arranque
├── .env.example                  # Plantilla de variables de entorno
├── .gitignore                    # Exclusión de node_modules y .env
├── package.json                  # Dependencias y scripts de ejecución
└── README.md                     # Documentación del backend
```

---

## Variables de entorno

Crea un archivo `.env` en la raíz de `expgaming-api` tomando como base `.env.example` (este archivo está excluido de Git en `.gitignore`):

```env
PORT=4000
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/expgaming?retryWrites=true&w=majority
```

| Variable | Descripción | Ejemplo / Valor por defecto |
| :--- | :--- | :--- |
| `PORT` | Puerto en el que escucha el servidor Express en red local. | `4000` |
| `MONGODB_URI` | Cadena de conexión a MongoDB Atlas (nunca se sube al repositorio). | `mongodb+srv://...` |

---

## Instalación y ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Completa `MONGODB_URI` con tu cadena de conexión real de MongoDB Atlas.

3. **Iniciar el servidor:**
   ```bash
   npm start
   ```
   Si la configuración es correcta, verás en consola:
   ```text
   Conectado a MongoDB Atlas
   API corriendo en http://localhost:4000
   ```

---

## Colecciones en MongoDB Atlas (`expgaming`)

1. **`juegos`:** catálogo principal de videojuegos (`titulo`, `plataforma`, `genero`, `lanzamiento` como `Date`, `createdAt`, `updatedAt`) con índice en `titulo`.
2. **`resenas`:** reseñas asociadas a cada juego mediante referencia `juegoId` (`ObjectId`), `autor`, `puntaje` (1 a 5), `comentario` y `fotoUrl` (imagen seleccionada desde la galería en la app móvil).
3. **`coleccionusuarios`:** seguimiento de juegos por usuario (`usuario`, referencia `juegoId` como `ObjectId`, `estado` y `horasJugadas`) con índice compuesto `{ usuario: 1, juegoId: 1 }`.

---

## Endpoints principales

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/juegos` | Lista todos los videojuegos del catálogo. |
| `GET` | `/api/juegos/:id` | Obtiene el detalle de un juego por su `ObjectId`. |
| `GET` | `/api/resenas?juegoId=:id` | Lista las reseñas asociadas a un videojuego. |
| `POST` | `/api/resenas` | Crea una nueva reseña (incluyendo `fotoUrl`) validando el esquema. |
| `DELETE` | `/api/resenas/:id` | Elimina una reseña existente por su `ObjectId`. |
| `GET` | `/api/coleccion` | Lista los registros de la biblioteca de usuario. |
| `POST` | `/api/coleccion` | Agrega un juego a la biblioteca del usuario. |