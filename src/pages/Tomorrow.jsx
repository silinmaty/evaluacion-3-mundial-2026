import MatchGrid from '../components/MatchGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { getDateByOffset, getMatchesByDateOffset } from '../utils/matchStatus.js'

function Tomorrow({ matches }) {
  const tomorrowMatches = getMatchesByDateOffset(matches, 1)

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Mañana"
        text={`La agenda inmediata para la siguiente jornada (${getDateByOffset(1)}).`}
        icon="bi-sunrise"
      />
      <MatchGrid matches={tomorrowMatches} emptyText="No hay partidos para mañana. Revisa Calendario oficial en Partidos." />
    </section>
  )
}

export default Tomorrow
