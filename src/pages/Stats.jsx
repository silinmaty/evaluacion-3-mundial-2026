import PageHeader from '../components/PageHeader.jsx'
import { calculateTournamentStats, getSelections } from '../utils/worldCupStats.js'

const playerLeaders = [
  { name: 'Santiago Giménez', team: 'México', stat: '6 goles' },
  { name: 'Kylian Mbappé', team: 'Francia', stat: '5 goles' },
  { name: 'Harry Kane', team: 'Inglaterra', stat: '5 goles' },
  { name: 'Lionel Messi', team: 'Argentina', stat: '4 asist.' },
  { name: 'Bruno Fernandes', team: 'Portugal', stat: '4 asist.' },
]

const cleanSheetLeader = {
  name: 'Emiliano Martínez',
  team: 'Argentina',
  cleanSheets: 3,
}

function formatMatch(match) {
  if (!match) {
    return 'Sin datos'
  }

  return `${match.homeTeam} ${match.score.home}-${match.score.away} ${match.awayTeam}`
}

function percent(value, max) {
  if (!max) {
    return '0%'
  }

  return `${Math.max(8, Math.round((value / max) * 100))}%`
}

function Stats({ matches, groups }) {
  const stats = calculateTournamentStats(matches)
  const selections = getSelections(groups)
  const statCards = [
    { label: 'Total partidos', value: stats.totalMatches, icon: 'bi-calendar-check', max: stats.totalMatches },
    { label: 'Finalizados', value: stats.finished, icon: 'bi-check2-circle', max: stats.totalMatches },
    { label: 'Próximos', value: stats.upcoming, icon: 'bi-calendar-plus', max: stats.totalMatches },
    { label: 'En vivo', value: stats.live, icon: 'bi-broadcast', max: stats.totalMatches },
    { label: 'Total goles', value: stats.totalGoals, icon: 'bi-dribbble', max: Math.max(stats.totalGoals, 1) },
    { label: 'Promedio goles', value: stats.averageGoals.toFixed(2), icon: 'bi-activity', max: 6 },
  ]

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Estadísticas"
        text="Métricas calculadas desde partidos locales y personalizados guardados en Local Storage."
        icon="bi-bar-chart"
      />

      <div className="row g-4">
        {statCards.map((stat) => (
          <div className="col-12 col-md-6 col-xl-4" key={stat.label}>
            <div className="stat-card stat-card-visual h-100">
              <i className={`bi ${stat.icon}`}></i>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <div className="stat-bar" aria-hidden="true">
                <span style={{ width: percent(Number(stat.value), stat.max) }}></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mt-1">
        <div className="col-12 col-xl-7">
          <div className="insight-panel h-100">
            <span className="eyebrow">Análisis calculado</span>
            <h2>Resumen competitivo</h2>
            <div className="insight-grid">
              <div>
                <small>Mayor goleada</small>
                <strong>{formatMatch(stats.biggestWin?.match)}</strong>
                <span>Diferencia: {stats.biggestWin?.difference ?? 0}</span>
              </div>
              <div>
                <small>Partido con más goles</small>
                <strong>{formatMatch(stats.highestScoringMatch?.match)}</strong>
                <span>Goles: {stats.highestScoringMatch?.goals ?? 0}</span>
              </div>
              <div>
                <small>Equipo con más goles</small>
                <strong>{stats.topScoringTeam?.name || 'Sin datos'}</strong>
                <span>{stats.topScoringTeam?.goalsFor ?? 0} goles a favor</span>
              </div>
              <div>
                <small>Portero con más porterías a cero</small>
                <strong>{cleanSheetLeader.name}</strong>
                <span>{cleanSheetLeader.cleanSheets} con {cleanSheetLeader.team}</span>
              </div>
              <div>
                <small>Selecciones registradas</small>
                <strong>{selections.length}</strong>
                <span>Distribuidas en {groups.length} grupos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-5">
          <div className="scorers-panel h-100">
            <span className="eyebrow">Datos recientes</span>
            <h2>Líderes ofensivos</h2>
            {playerLeaders.map((player, index) => (
              <div className="scorer-row" key={player.name}>
                <span>{index + 1}</span>
                <div>
                  <strong>{player.name}</strong>
                  <small>{player.team}</small>
                </div>
                <b>{player.stat}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
