import { useEffect, useState } from 'react'
import { getUsers } from '../services/api'
import UserCard from '../components/UserCard'
import Loading from '../components/common/Loading'
import ErrorAlert from '../components/common/ErrorAlert'
import EmptyMessage from '../components/common/EmptyMessage'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reload, setReload] = useState(0)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setUsers(await getUsers())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [reload])

  // boton de reintentar cuando falla la API
  const handleRetry = () => {
    setLoading(true)
    setError(null)
    setReload((prev) => prev + 1)
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <header className="page-header">
        <div>
          <h2>Usuarios</h2>
          <p className="text-muted mb-0">Lista de usuarios obtenida de GET /users</p>
        </div>
        <input
          type="search"
          className="form-control search-input"
          placeholder="Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <ErrorAlert message={error} onRetry={handleRetry} />

      {loading && <Loading message="Cargando usuarios desde la API..." />}

      {!loading && !error && filteredUsers.length === 0 && (
        <EmptyMessage
          title="No se encontraron usuarios"
          text={search ? `Ningún usuario coincide con "${search}".` : 'La API no devolvió usuarios.'}
        />
      )}

      <div className="users-grid">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </>
  )
}

export default Users
