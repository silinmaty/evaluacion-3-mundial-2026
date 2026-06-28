import MatchGrid from '../components/MatchGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { isFinished } from '../utils/matchStatus.js'

function Results({ matches }) {
  const results = matches
    .filter(isFinished)
    .sort((a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id), undefined, { numeric: true }))

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Resultados"
        text="Últimos marcadores finalizados disponibles desde el JSON local."
        icon="bi-trophy"
      />
      <MatchGrid matches={results} />
    </section>
  )
}

export default Results
