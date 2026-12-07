# PostHub - API JSONPlaceholder con React

Aplicación web hecha con **React + Vite** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com). Actividad individual del módulo de React en Kodigo.

🔗 **Demo:** https://isaac-devsv.github.io/api-jsonplaceholder/

## Vistas

- **Inicio:** presentación de la app con enlaces a Usuarios y Publicaciones.
- **Usuarios:** consume `GET /users` y muestra nombre, correo y empresa. Cada usuario tiene un botón para ver sus publicaciones.
- **Publicaciones:** consume `GET /posts`. Permite crear (`POST`), editar (`PUT`) y eliminar (`DELETE`) publicaciones. Tiene filtro por usuario, buscador por título y paginación.
- **Detalle por usuario:** muestra los datos del usuario y sus publicaciones (`GET /posts?userId=`). Si no tiene publicaciones o el usuario no existe muestra un mensaje.

## Validaciones y mensajes

- El formulario no deja enviar campos vacíos (ni con solo espacios).
- El título necesita mínimo 5 caracteres y el contenido mínimo 10.
- Mensajes cuando se crea, edita o elimina una publicación.
- Mensaje cuando no hay datos disponibles, cuando algo está cargando y cuando falla la API (con botón de reintentar).
- Antes de eliminar se pide confirmación.

> JSONPlaceholder es una API de prueba: responde a POST, PUT y DELETE pero no guarda los cambios. Por eso la app actualiza el estado con la respuesta y los cambios se pierden al recargar.

## Tecnologías

- React 19 (useState, useEffect, useCallback)
- React Router (HashRouter, rutas dinámicas con `useParams`)
- Fetch API
- Bootstrap 5
- GitHub Pages

## Estructura

```
src/
├── components/
│   ├── common/      # Loading, ErrorAlert, MessageAlert, EmptyMessage
│   ├── Navbar.jsx, Footer.jsx
│   ├── UserCard.jsx, PostCard.jsx
│   ├── PostForm.jsx, ConfirmModal.jsx, Pagination.jsx
├── pages/           # Home, Users, UserDetail, Posts, NotFound
├── services/api.js  # funciones para consumir la API
├── App.jsx          # rutas
└── main.jsx
```

## Cómo correrlo

```bash
npm install
npm run dev
```

Para publicar en GitHub Pages:

```bash
npm run deploy
```

---

Hecho por **Marcos Isaac Flores Cruz**
