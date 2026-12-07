const Pagination = ({ page, totalPages, onChange }) => {

  if (totalPages <= 1) return null

  return (
    <nav className="pagination-box">
      <button
        className="btn btn-outline-primary btn-sm"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        Anterior
      </button>

      <span>Página {page} de {totalPages}</span>

      <button
        className="btn btn-outline-primary btn-sm"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Siguiente
      </button>
    </nav>
  )
}

export default Pagination
