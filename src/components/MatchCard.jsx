import Flag from './Flag.jsx'
import { getStatusClass, getStatusLabel } from '../utils/matchStatus.js'

function MatchCard({ match }) {
  const hasScore = match.score.home !== null && match.score.away !== null
  const statusClass = getStatusClass(match.status)

  return (
    <article className="match-card h-100">
      <div className="match-card-top">
        <span className={`status-pill status-${statusClass}`}>{getStatusLabel(match.status)}</span>
        <span className="match-group">Grupo {match.group}</span>
      </div>

      {match.custom && <span className="custom-pill">Personalizado</span>}

      <div className="match-teams">
        <div className="team-block">
          <Flag code={match.homeCode} emoji={match.homeEmoji} name={match.homeTeam} />
          <strong>{match.homeTeam}</strong>
        </div>
        <div className="score-block">
          {hasScore ? (
            <span>{match.score.home} - {match.score.away}</span>
          ) : (
            <span>{match.time}</span>
          )}
        </div>
        <div className="team-block text-end">
          <Flag code={match.awayCode} emoji={match.awayEmoji} name={match.awayTeam} />
          <strong>{match.awayTeam}</strong>
        </div>
      </div>

      <div className="match-meta">
        <span><i className="bi bi-calendar-event me-1"></i>{match.date}</span>
        {match.phase && <span><i className="bi bi-diagram-3 me-1"></i>{match.phase}</span>}
        <span><i className="bi bi-geo-alt me-1"></i>{match.stadium}</span>
        <span>{match.city}</span>
      </div>
    </article>
  )
}

export default MatchCard
