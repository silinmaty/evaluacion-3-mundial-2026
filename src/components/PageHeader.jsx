function PageHeader({ title, text, icon = 'bi-trophy' }) {
  return (
    <div className="page-header">
      <span className="page-icon"><i className={`bi ${icon}`}></i></span>
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default PageHeader
