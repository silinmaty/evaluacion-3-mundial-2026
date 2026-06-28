import Hero from '../components/Hero.jsx'
import MatchGrid from '../components/MatchGrid.jsx'
import { getMatchesByDateOffset, isFinished } from '../utils/matchStatus.js'

function Home({ data }) {
  const todayMatches = getMatchesByDateOffset(data.matches, 0)
  const finishedMatches = data.matches.filter(isFinished).slice(0, 3)

  return (
    <>
      <Hero />
      <section className="container-fluid app-section">
        <div className="section-title">
          <div>
            <span className="eyebrow">Agenda central</span>
            <h2>Partidos de hoy</h2>
          </div>
          <span className="section-count">{todayMatches.length} partidos</span>
        </div>
        <MatchGrid matches={todayMatches} />
      </section>

      <section className="container-fluid app-section pt-0">
        <div className="section-title">
          <div>
            <span className="eyebrow">Marcadores</span>
            <h2>Resultados recientes</h2>
          </div>
        </div>
        <MatchGrid matches={finishedMatches} />
      </section>
    </>
  )
}

export default Home
