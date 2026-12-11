
# Tablero de tareas
 
Aplicación web para organizar tareas en equipo, estilo Trello. Cada usuario puede crear proyectos, armar categorías (columnas), cargar tareas, asignarlas a los integrantes y comentarlas. Proyecto del curso de React.
 
## Funcionalidades
 
| Módulo | Qué permite |
|---|---|
| Sesión | Registro, ingreso y cierre de sesión (la sesión se guarda en `localStorage`) |
| Proyectos | Listar los proyectos donde sos integrante y crear uno nuevo |
| Categorías | Crear (máximo 4 por proyecto), renombrar, asignar responsables y eliminar |
| Tareas | Crear, mover entre categorías, editar descripción, asignar integrantes y comentar |
| Integrantes | Agregar usuarios registrados por email y quitarlos (solo el creador) |
 
## Stack
 
| Capa | Tecnología |
|---|---|
| Interfaz | React + Vite |
| Rutas | react-router |
| Estado global | Context API (`SessionContext`) |
| Peticiones | axios |
| Íconos | lucide-react |
| Estilos | CSS (`src/index.css`) |
| Base de datos simulada | json-server (`db-nueva.json`) |
 
## Estructura del repositorio
 
```
.
├── db.json                     Base de datos simulada (usuarios, proyectos, categorias, tareas)
├── .env                        URL de la API
├── vite.config.js
├── package.json
│
└── src/
    ├── api/                    Peticiones con axios
    │   ├── usuariosApi.js
    │   ├── proyectosApi.js
    │   ├── categoriasApi.js
    │   └── tareasApi.js
    │
    ├── context/
    │   └── sessionContext.jsx  Usuario logueado: user, login(), logout()
    │
    ├── components/
    │   ├── Registro.jsx        Crear cuenta (ruta /registro)
    │   ├── Ingreso.jsx         Iniciar sesión (ruta /)
    │   ├── Navbar.jsx          Barra superior y botón Salir
    │   ├── Avatar.jsx          Avatar y Avatares (iniciales con color)
    │   ├── Proyectos.jsx       Lista y alta de proyectos (ruta /proyectos)
    │   ├── Tablero.jsx         Pantalla principal, guarda todo el estado (ruta /proyectos/:id)
    │   ├── Columna.jsx         Una categoría con sus tareas
    │   ├── TareaCard.jsx       Tarjeta de una tarea
    │   ├── TareaDetalle.jsx    Modal con descripción, estado, asignados y comentarios
    │   ├── FormRapido.jsx      Formulario de un campo para crear tareas y categorías
    │   ├── EditarCategoria.jsx Modal para renombrar y asignar responsables
    │   ├── SelectorUsuarios.jsx Lista de checkboxes de usuarios
    │   ├── Integrantes.jsx     Modal para ver, agregar y quitar integrantes
    │   └── Modal.jsx           Ventana modal reutilizable
    │
    ├── App.jsx                 Rutas de la aplicación
    ├── main.jsx
    └── index.css
```
 
## Cómo se conecta todo
 
```
Componente → api (axios) → json-server → db.json
     ▲                          │
     └──────── respuesta ◄──────┘
```
 
El **Tablero** guarda todo el estado y es el único que habla con la API. Los componentes hijos (Columna, TareaCard, formularios y modales) reciben datos y funciones por props, y avisan cuando pasa algo.
 
## Arranque local (desarrollo)
 
```bash
# 1. Instalar dependencias
npm install
 
# 2. Configurar la URL de la API en .env
# VITE_API_URL=http://localhost:4000
 
# 3. Levantar la base de datos simulada (terminal 1)
npm run db
 
# 4. Levantar la aplicación (terminal 2)
npm run dev
```
 
La aplicación queda disponible en la dirección que muestra Vite (por defecto `http://localhost:5173`).
 
## Rutas de la aplicación
 
| Ruta | Pantalla | Acceso |
|---|---|---|
| `/` | Registro | público |
| `/ingreso` | Ingreso | público |
| `/proyectos` | Mis proyectos | autenticado |
| `/proyectos/:id` | Tablero del proyecto | solo integrantes del proyecto |
 
## Endpoints de json-server
 
| Método | Ruta | Uso |
|---|---|---|
| GET | `/usuarios` | Todos los usuarios |
| GET | `/usuarios?email=...` | Buscar un usuario por email (devuelve un array) |
| POST | `/usuarios` | Crear cuenta |
| GET | `/proyectos` y `/proyectos/:id` | Listar y traer un proyecto |
| POST | `/proyectos` | Crear proyecto |
| PATCH | `/proyectos/:id` | Modificar integrantes |
| DELETE | `/proyectos/:id` | Eliminar Proyecto |
| GET | `/categorias?proyectoId=...` | Categorías de un proyecto |
| POST / PATCH / DELETE | `/categorias` y `/categorias/:id` | Crear, modificar y eliminar categorías |
| GET | `/tareas?proyectoId=...` | Tareas de un proyecto |
| POST / PATCH / DELETE | `/tareas` y `/tareas/:id` | Crear, modificar y eliminar tareas |
 
## Modelo de datos (`db.json`)
 
| Colección | Campos |
|---|---|
| `usuarios` | `id`, `nombreCompleto`, `email`, `contrasena` |
| `proyectos` | `id`, `nombre`, `usuarioId` (creador), `miembros` (ids de usuarios) |
| `categorias` | `id`, `nombre`, `proyectoId`, `asignados` (ids de usuarios) |
| `tareas` | `id`, `titulo`, `descripcion`, `proyectoId`, `categoriaId`, `asignados`, `comentarios` |
 
Los comentarios viven dentro de la tarea: `{ id, usuarioId, texto, fecha }`.
 
## Reglas de la aplicación
 
- Solo los integrantes de un proyecto pueden verlo y asignarse tareas o categorías.
- Cada proyecto admite un máximo de 4 categorías.
- Al eliminar un proyecto se eliminan sus categorías y tareas.
- Al eliminar una categoría se eliminan también sus tareas.
- Al eliminar una tarea se eliminan también sus comentarios.
- Solo el creador del proyecto puede quitar integrantes, y no puede quitarse a sí mismo.
- Al quitar un integrante se lo elimina también de los asignados de tareas y categorías del proyecto.
 
## Usuarios de prueba
 
| Email | Contraseña |
|---|---|
| torres@mail.com | rr |
| melani.vivero@mail.com | mel11 |
| yamila@gmail.com | 33 |
 
## Notas
 
- La validación de la contraseña se hace en el cliente y las contraseñas se guardan en texto plano. Es solo para aprender: en una aplicación real lo valida un servidor.
- Si Vite recarga la página cada vez que json-server guarda un cambio, se puede ignorar el archivo de datos en `vite.config.js`:
 
```javascript
server: {
  watch: { ignored: ["**/db.json"] },
},
```
