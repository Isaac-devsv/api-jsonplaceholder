import { NavLink, Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className="app-nav">
      <div className="app-container nav-content">
        <Link to="/" className="brand">
          Post.<span>Io</span>
        </Link>

        <div className="links">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/usuarios">Usuarios</NavLink>
          <NavLink to="/publicaciones">Publicaciones</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
