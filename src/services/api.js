const API_URL = 'https://jsonplaceholder.typicode.com'

// Funcion request() para conectarme con la API
async function request(endpoint, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
        ...options.headers,
      },
    })
  } catch {
    throw new Error('No se pudo conectar con la API. Revisa tu conexión a internet.')
  }

  if (!response.ok) {
    const error = new Error(`Error HTTP ${response.status}: no se pudo completar la petición`)
    error.status = response.status
    throw error
  }

  return response.json()
}

// --- Usuarios ---
export const getUsers = () => request('/users')
export const getUserById = (id) => request(`/users/${id}`)

// --- Publicaciones ---
export const getPosts = () => request('/posts')
export const getPostsByUser = (userId) => request(`/posts?userId=${userId}`)

// POST -> crear publicacion
export const createPost = (post) => request('/posts', {
  method: 'POST',
  body: JSON.stringify(post),
})

// PUT -> editar publicacion por id
export const updatePost = (id, post) => request(`/posts/${id}`, {
  method: 'PUT',
  body: JSON.stringify({ id, ...post }),
})

// DELETE -> eliminar publicacion por id
export const deletePost = (id) => request(`/posts/${id}`, {
  method: 'DELETE',
})
