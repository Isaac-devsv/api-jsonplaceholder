import { Link } from 'react-router'
import EmptyMessage from '../components/common/EmptyMessage'

const NotFound = () => {
  return (
    <EmptyMessage title="Página no encontrada" text="La ruta que buscas no existe.">
      <Link to="/" className="btn btn-primary">Volver al Inicio</Link>
    </EmptyMessage>
  )
}

export default NotFound
