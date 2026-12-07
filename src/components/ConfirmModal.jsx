const ConfirmModal = ({ show, title, message, onConfirm, onCancel, loading }) => {

  if (!show) return null

  return (
    <div className="modal-backdrop-custom">
      <div className="panel modal-box">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="form-actions justify-content-end">
          <button className="btn btn-outline-secondary" onClick={onCancel} disabled={loading}>
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
