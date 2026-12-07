const PostCard = ({ post, author, onEdit, onDelete }) => {
  return (
    <article className="panel post-card">
      <div className="post-header">
        <span className="badge text-bg-light">#{post.id}</span>
        {author && <span className="post-author">{author}</span>}
      </div>

      <h3>{post.title}</h3>
      <p>{post.body}</p>

      {/* los botones solo se muestran si mandan las funciones */}
      {(onEdit || onDelete) && (
        <div className="post-actions">
          {onEdit && (
            <button className="btn btn-warning btn-sm" onClick={() => onEdit(post)}>
              Editar
            </button>
          )}
          {onDelete && (
            <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(post)}>
              Eliminar
            </button>
          )}
        </div>
      )}
    </article>
  )
}

export default PostCard
