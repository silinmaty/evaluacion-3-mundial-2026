import MatchGrid from '../components/MatchGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { getDateByOffset, getMatchesByDateOffset } from '../utils/matchStatus.js'

function DayAfterTomorrow({ matches }) {
  const matchesForDay = getMatchesByDateOffset(matches, 2)

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Pasado mañana"
        text={`Partidos programados para pasado mañana (${getDateByOffset(2)}).`}
        icon="bi-calendar2-plus"
      />
      <MatchGrid matches={matchesForDay} emptyText="No hay partidos para pasado mañana. Revisa Calendario oficial en Partidos." />
    </section>
  )
}

export default DayAfterTomorrow
