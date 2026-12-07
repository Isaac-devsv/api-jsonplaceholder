const EmptyMessage = ({ title = 'No hay datos disponibles', text, children }) => {
  return (
    <div className="panel empty-message">
      <span className="empty-icon">📭</span>
      <h3>{title}</h3>
      {text && <p className="text-muted">{text}</p>}
      {children}
    </div>
  )
}

export default EmptyMessage
