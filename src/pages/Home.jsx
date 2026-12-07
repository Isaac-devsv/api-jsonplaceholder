import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getPosts, getUsers } from '../services/api'

const Home = () => {
  const [totals, setTotals] = useState({ users: '-', posts: '-' })

  // solo para mostrar cuantos datos trae la API
  useEffect(() => {
    const getTotals = async () => {
      try {
        const [users, posts] = await Promise.all([getUsers(), getPosts()])
        setTotals({ users: users.length, posts: posts.length })
      } catch {
        // si falla se quedan los guiones, no es necesario mostrar error aqui
      }
    }

    getTotals()
  }, [])

  return (
    <>
      <section className="hero">
        <span className="hero-tag">React + JSONPlaceholder</span>
        <h1>Bienvenido a Post.<span>Io</span></h1>
        <p>
          Una aplicación para ver usuarios y administrar publicaciones consumiendo
          la API pública de JSONPlaceholder.
        </p>
        <div className="hero-buttons">
          <Link to="/usuarios" className="btn btn-light btn-lg">Ver usuarios</Link>
          <Link to="/publicaciones" className="btn btn-outline-light btn-lg">Ver publicaciones</Link>
        </div>
      </section>

      <div className="module-grid">
        <article className="panel module-card">
          <span className="module-number">{totals.users}</span>
          <h3>Usuarios</h3>
          <p>Consulta el nombre, correo y empresa de cada usuario y revisa sus publicaciones.</p>
          <Link to="/usuarios" className="btn btn-primary">Ir a Usuarios</Link>
        </article>

        <article className="panel module-card">
          <span className="module-number">{totals.posts}</span>
          <h3>Publicaciones</h3>
          <p>Crea, edita y elimina publicaciones. Los formularios no permiten campos vacíos.</p>
          <Link to="/publicaciones" className="btn btn-primary">Ir a Publicaciones</Link>
        </article>
      </div>

      <p className="api-note">
        Nota: JSONPlaceholder es una API de prueba. Responde a POST, PUT y DELETE pero no guarda
        los cambios en el servidor, por eso los cambios se ven mientras no recargues la página.
      </p>
    </>
  )
}

export default Home
