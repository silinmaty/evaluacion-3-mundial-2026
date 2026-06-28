import MatchCard from './MatchCard.jsx'

function MatchGrid({ matches, emptyText = 'No hay partidos para mostrar.' }) {
  if (!matches.length) {
    return <div className="empty-state">{emptyText}</div>
  }

  return (
    <div className="row g-4">
      {matches.map((match) => (
        <div className="col-12 col-lg-6 col-xxl-4" key={match.id}>
          <MatchCard match={match} />
        </div>
      ))}
    </div>
  )
}

export default MatchGrid
