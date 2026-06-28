import Flag from './Flag.jsx'

function Ticker({ matches }) {
  if (!matches.length) {
    return null
  }

  return (
    <div className="match-ticker" aria-label="Partidos destacados">
      <div className="ticker-label">
        <i className="bi bi-broadcast-pin me-2"></i>
        Destacados
      </div>
      <div className="ticker-track">
        {matches.map((match) => (
          <span className="ticker-item" key={match.id}>
            <Flag code={match.homeCode} emoji={match.homeEmoji} name={match.homeTeam} />
            {match.homeTeam}
            <strong>{match.time}</strong>
            {match.awayTeam}
            <Flag code={match.awayCode} emoji={match.awayEmoji} name={match.awayTeam} />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Ticker
