import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getPostsByUser, getUserById } from '../services/api'
import PostCard from '../components/PostCard'
import Loading from '../components/common/Loading'
import ErrorAlert from '../components/common/ErrorAlert'
import EmptyMessage from '../components/common/EmptyMessage'

const UserDetail = () => {
  const { id } = useParams()

  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        setNotFound(false)

        const [userData, postsData] = await Promise.all([
          getUserById(id),
          getPostsByUser(id),
        ])

        setUser(userData)
        setPosts(postsData)
      } catch (err) {
        // si la API responde 404 es porque ese usuario no existe
        if (err.status === 404) setNotFound(true)
        else setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id])

  if (loading) return <Loading message="Cargando información del usuario..." />

  if (notFound) {
    return (
      <EmptyMessage title="Usuario no encontrado" text={`No existe un usuario con el id ${id}.`}>
        <Link to="/usuarios" className="btn btn-primary">Volver a Usuarios</Link>
      </EmptyMessage>
    )
  }

  if (error) {
    return (
      <>
        <ErrorAlert message={error} />
        <Link to="/usuarios" className="btn btn-outline-primary">Volver a Usuarios</Link>
      </>
    )
  }

  return (
    <>
      <Link to="/usuarios" className="back-link">← Volver a Usuarios</Link>

      <section className="panel user-detail">
        <h2>{user.name}</h2>
        <p className="text-muted">@{user.username}</p>
        <div className="detail-grid">
          <p><strong>Correo:</strong> {user.email.toLowerCase()}</p>
          <p><strong>Empresa:</strong> {user.company.name}</p>
          <p><strong>Ciudad:</strong> {user.address.city}</p>
          <p><strong>Sitio web:</strong> {user.website}</p>
        </div>
      </section>

      <header className="page-header">
        <h2>Publicaciones de {user.name.split(' ')[0]} ({posts.length})</h2>
      </header>

      {posts.length === 0 ? (
        <EmptyMessage
          title="Este usuario aún no tiene publicaciones"
          text="Cuando publique algo aparecerá aquí."
        >
          <Link to="/publicaciones" className="btn btn-success">Crear una publicación</Link>
        </EmptyMessage>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  )
}

export default UserDetail
