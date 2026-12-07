import { useState } from 'react'

const emptyPost = { title: '', body: '', userId: '' }

const PostForm = ({
  heading,
  users = [],
  initialPost = emptyPost,
  submitLabel,
  submittingLabel,
  buttonClass = 'btn-success',
  onSubmit,
  onCancel,
}) => {

  const [title, setTitle] = useState(initialPost.title)
  const [body, setBody] = useState(initialPost.body)
  const [userId, setUserId] = useState(initialPost.userId)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  // revisa que ningun campo vaya vacio (trim para que no pasen solo espacios)
  const validate = () => {
    const newErrors = {}

    if (!String(userId).trim()) newErrors.userId = 'Selecciona un autor'
    if (!title.trim()) newErrors.title = 'El título no puede ir vacío'
    else if (title.trim().length < 5) newErrors.title = 'El título debe tener al menos 5 caracteres'
    if (!body.trim()) newErrors.body = 'El contenido no puede ir vacío'
    else if (body.trim().length < 10) newErrors.body = 'El contenido debe tener al menos 10 caracteres'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setSubmitting(true)
    const ok = await onSubmit({
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId),
    })
    setSubmitting(false)

    // si se guardo bien limpio el formulario
    if (ok) {
      setTitle('')
      setBody('')
      setUserId('')
    }
  }

  return (
    <section className="panel form-panel">
      <h3>{heading}</h3>

      <form onSubmit={handleSubmit} noValidate>
        <label className="form-field" htmlFor="userId">Autor</label>
        <select
          id="userId"
          className={`form-select ${errors.userId ? 'is-invalid' : ''}`}
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        >
          <option value="">-- Selecciona un usuario --</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <div className="invalid-feedback">{errors.userId}</div>

        <label className="form-field" htmlFor="title">Título</label>
        <input
          id="title"
          className={`form-control ${errors.title ? 'is-invalid' : ''}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Escribe el título de la publicación"
        />
        <div className="invalid-feedback">{errors.title}</div>

        <label className="form-field" htmlFor="body">Contenido</label>
        <textarea
          id="body"
          rows={4}
          className={`form-control ${errors.body ? 'is-invalid' : ''}`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="¿Qué quieres compartir?"
        ></textarea>
        <div className="invalid-feedback">{errors.body}</div>

        <div className="form-actions">
          <button type="submit" className={`btn ${buttonClass}`} disabled={submitting}>
            {submitting ? submittingLabel : submitLabel}
          </button>
          {onCancel && (
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default PostForm
