import MatchCard from './MatchCard.jsx'

function AdminMatchList({ matches, onEdit, onDelete }) {
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <div>
          <span className="eyebrow">Local Storage</span>
          <h2>Partidos personalizados</h2>
        </div>
        <span className="section-count">{matches.length}</span>
      </div>

      {!matches.length && (
        <div className="empty-state">
          Todavía no hay partidos personalizados. Crea el primero desde el formulario.
        </div>
      )}

      <div className="row g-3">
        {matches.map((match) => (
          <div className="col-12" key={match.id}>
            <div className="managed-match">
              <MatchCard match={match} />
              <div className="managed-actions">
                <button className="btn btn-outline-light" type="button" onClick={() => onEdit(match)}>
                  <i className="bi bi-pencil-square me-2"></i>
                  Editar
                </button>
                <button className="btn btn-outline-danger" type="button" onClick={() => onDelete(match.id)}>
                  <i className="bi bi-trash3 me-2"></i>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminMatchList
