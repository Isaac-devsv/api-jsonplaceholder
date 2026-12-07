import { useCallback, useEffect, useState } from 'react'
import { createPost, deletePost, getPosts, getUsers, updatePost } from '../services/api'
import PostCard from '../components/PostCard'
import PostForm from '../components/PostForm'
import Pagination from '../components/Pagination'
import ConfirmModal from '../components/ConfirmModal'
import Loading from '../components/common/Loading'
import ErrorAlert from '../components/common/ErrorAlert'
import MessageAlert from '../components/common/MessageAlert'
import EmptyMessage from '../components/common/EmptyMessage'

const POSTS_PER_PAGE = 10

const Posts = () => {
  const [posts, setPosts] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reload, setReload] = useState(0)
  const [alert, setAlert] = useState(null)

  const [editingPost, setEditingPost] = useState(null)
  const [postToDelete, setPostToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const [filterUser, setFilterUser] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [postsData, usersData] = await Promise.all([getPosts(), getUsers()])
        // las mas nuevas primero
        setPosts(postsData.reverse())
        setUsers(usersData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [reload])

  // boton de reintentar cuando falla la API
  const handleRetry = () => {
    setLoading(true)
    setError(null)
    setReload((prev) => prev + 1)
  }

  // useCallback para que el timer de MessageAlert no se reinicie en cada render
  const closeAlert = useCallback(() => setAlert(null), [])

  const getAuthorName = (userId) => {
    const user = users.find((u) => u.id === userId)
    return user ? user.name : 'Usuario desconocido'
  }

  // ---------- CREAR ----------
  const handleCreate = async (data) => {
    try {
      const newPost = await createPost(data)

      // la API siempre devuelve id 101, entonces genero uno que no se repita
      const maxId = posts.reduce((max, post) => Math.max(max, post.id), 0)
      setPosts((prev) => [{ ...newPost, id: maxId + 1 }, ...prev])

      setFilterUser('')
      setSearch('')
      setPage(1)
      setAlert({ type: 'success', text: 'Publicación creada correctamente.' })
      return true
    } catch (err) {
      setAlert({ type: 'danger', text: `No se pudo crear la publicación. ${err.message}` })
      return false
    }
  }

  // ---------- EDITAR ----------
  const handleEdit = (post) => {
    setEditingPost(post)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUpdate = async (data) => {
    try {
      let updated = { ...editingPost, ...data }

      // las publicaciones creadas aqui no existen en la API (id > 100),
      // si les hago PUT la API da error 500, por eso solo las cambio en el estado
      if (editingPost.id <= 100) {
        updated = await updatePost(editingPost.id, data)
      }

      setPosts((prev) => prev.map((post) => (post.id === editingPost.id ? updated : post)))
      setAlert({ type: 'success', text: `Publicación #${editingPost.id} editada correctamente.` })
      setEditingPost(null)
      return true
    } catch (err) {
      setAlert({ type: 'danger', text: `No se pudo editar la publicación. ${err.message}` })
      return false
    }
  }

  // ---------- ELIMINAR ----------
  const handleDelete = async () => {
    try {
      setDeleting(true)

      if (postToDelete.id <= 100) {
        await deletePost(postToDelete.id)
      }

      setPosts((prev) => prev.filter((post) => post.id !== postToDelete.id))
      if (editingPost && editingPost.id === postToDelete.id) setEditingPost(null)
      setAlert({ type: 'success', text: `Publicación #${postToDelete.id} eliminada correctamente.` })
    } catch (err) {
      setAlert({ type: 'danger', text: `No se pudo eliminar la publicación. ${err.message}` })
    } finally {
      setDeleting(false)
      setPostToDelete(null)
    }
  }

  // ---------- FILTROS Y PAGINACION ----------
  const filteredPosts = posts.filter((post) => {
    const matchUser = filterUser === '' || post.userId === Number(filterUser)
    const matchSearch = post.title.toLowerCase().includes(search.toLowerCase())
    return matchUser && matchSearch
  })

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const currentPage = Math.min(page, totalPages) || 1
  const visiblePosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  const changePage = (newPage) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <header className="page-header">
        <div>
          <h2>Publicaciones</h2>
          <p className="text-muted mb-0">Crea, edita y elimina publicaciones (GET, POST, PUT y DELETE /posts)</p>
        </div>
      </header>

      <MessageAlert alert={alert} onClose={closeAlert} />
      <ErrorAlert message={error} onRetry={handleRetry} />

      {loading ? (
        <Loading message="Cargando publicaciones desde la API..." />
      ) : (
        !error && (
          <div className="posts-layout">
            <aside>
              {editingPost ? (
                <PostForm
                  key={editingPost.id}
                  heading={`Editar publicación #${editingPost.id}`}
                  users={users}
                  initialPost={editingPost}
                  submitLabel="Actualizar"
                  submittingLabel="Actualizando..."
                  buttonClass="btn-warning"
                  onSubmit={handleUpdate}
                  onCancel={() => setEditingPost(null)}
                />
              ) : (
                <PostForm
                  key="new"
                  heading="Nueva publicación"
                  users={users}
                  submitLabel="Publicar"
                  submittingLabel="Publicando..."
                  onSubmit={handleCreate}
                />
              )}
            </aside>

            <section>
              <div className="filters panel">
                <select
                  className="form-select"
                  value={filterUser}
                  onChange={(e) => {
                    setFilterUser(e.target.value)
                    setPage(1)
                  }}
                >
                  <option value="">Todos los usuarios</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>

                <input
                  type="search"
                  className="form-control"
                  placeholder="Buscar por título..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
                />
              </div>

              <p className="results-count">
                Mostrando {visiblePosts.length} de {filteredPosts.length} publicaciones
              </p>

              {filteredPosts.length === 0 ? (
                <EmptyMessage
                  title="No hay publicaciones disponibles"
                  text={posts.length === 0
                    ? 'Todavía no hay publicaciones. ¡Crea la primera con el formulario!'
                    : 'Ninguna publicación coincide con los filtros seleccionados.'}
                />
              ) : (
                <div className="posts-list">
                  {visiblePosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      author={getAuthorName(post.userId)}
                      onEdit={handleEdit}
                      onDelete={setPostToDelete}
                    />
                  ))}
                </div>
              )}

              <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
            </section>
          </div>
        )
      )}

      <ConfirmModal
        show={postToDelete !== null}
        title="Eliminar publicación"
        message={postToDelete ? `¿Seguro que quieres eliminar "${postToDelete.title}"? Esta acción no se puede deshacer.` : ''}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setPostToDelete(null)}
      />
    </>
  )
}

export default Posts
