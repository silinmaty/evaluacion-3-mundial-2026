function ProjectFooter({ appName, authors }) {
  return (
    <footer className="project-footer" aria-labelledby="about-project-title">
      <div className="footer-card">
        <div>
          <span className="eyebrow">Acerca del proyecto</span>
          <h2 id="about-project-title">{appName}</h2>
          <p>
            Proyecto React con Vite, React Router, Bootstrap 5 y datos locales de
            demostración para simular una plataforma de resultados del Mundial 2026.
          </p>
        </div>
        <div className="footer-meta">
          <span><i className="bi bi-code-slash me-2"></i>Proyecto React</span>
          <span><i className="bi bi-trophy me-2"></i>{appName}</span>
          <span><i className="bi bi-people me-2"></i>Autor: {authors}</span>
          <span><i className="bi bi-database me-2"></i>Datos locales de demostración</span>
        </div>
      </div>
    </footer>
  )
}

export default ProjectFooter
