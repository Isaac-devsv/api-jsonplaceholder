import { useEffect } from 'react'

// Mensaje de exito o aviso que se quita solo despues de unos segundos
const MessageAlert = ({ alert, onClose }) => {

  useEffect(() => {
    if (!alert) return

    const timer = setTimeout(() => {
      onClose()
    }, 3500)

    return () => clearTimeout(timer)
  }, [alert, onClose])

  if (!alert) return null

  return (
    <div className={`alert alert-${alert.type} message-alert`} role="alert">
      <span>{alert.text}</span>
      <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose}></button>
    </div>
  )
}

export default MessageAlert
