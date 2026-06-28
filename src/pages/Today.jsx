import MatchGrid from '../components/MatchGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { getDateByOffset, getMatchesByDateOffset } from '../utils/matchStatus.js'

function Today({ matches }) {
  const todayMatches = getMatchesByDateOffset(matches, 0)

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Hoy"
        text={`Partidos programados para la jornada actual (${getDateByOffset(0)}).`}
        icon="bi-lightning-charge"
      />
      <MatchGrid matches={todayMatches} emptyText="No hay partidos para la fecha de hoy. Revisa Calendario oficial en Partidos." />
    </section>
  )
}

export default Today
