import { Link } from 'react-router'

// saca las iniciales del nombre para el avatar
const getInitials = (name) => {
  return name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

const UserCard = ({ user }) => {
  return (
    <article className="panel user-card">
      <div className="avatar">{getInitials(user.name)}</div>

      <div className="user-info">
        <h3>{user.name}</h3>
        <p><strong>Correo:</strong> {user.email.toLowerCase()}</p>
        <p><strong>Empresa:</strong> {user.company.name}</p>
      </div>

      <Link to={`/usuarios/${user.id}`} className="btn btn-primary btn-sm">
        Ver publicaciones
      </Link>
    </article>
  )
}

export default UserCard
