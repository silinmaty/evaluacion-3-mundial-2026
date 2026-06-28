import { useState } from 'react'
import Flag from '../components/Flag.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { calculateStandings } from '../utils/worldCupStats.js'

function Groups({ groups, matches }) {
  const [activeGroup, setActiveGroup] = useState(groups[0]?.name || 'A')
  const selectedGroup = groups.find((group) => group.name === activeGroup) || groups[0]
  const standings = selectedGroup ? calculateStandings(selectedGroup, matches) : []

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Grupos"
        text="12 grupos A-L con tablas de posiciones calculadas desde los partidos finalizados."
        icon="bi-grid-3x3-gap"
      />

      <div className="group-tabs" role="tablist" aria-label="Grupos del Mundial 2026">
        {groups.map((group) => (
          <button
            className={`group-tab ${group.name === activeGroup ? 'active' : ''}`}
            type="button"
            key={group.name}
            onClick={() => setActiveGroup(group.name)}
          >
            {group.name}
          </button>
        ))}
      </div>

      {selectedGroup && (
        <div className="standings-panel">
          <div className="section-title">
            <div>
              <span className="eyebrow">Tabla de posiciones</span>
              <h2>Grupo {selectedGroup.name}</h2>
            </div>
            <span className="section-count">{selectedGroup.teams.length} selecciones</span>
          </div>

          <div className="table-responsive standings-table-wrap">
            <table className="table standings-table align-middle mb-0">
              <thead>
                <tr>
                  <th>POS</th>
                  <th>Selección</th>
                  <th>PJ</th>
                  <th>PG</th>
                  <th>PE</th>
                  <th>PP</th>
                  <th>GF</th>
                  <th>GC</th>
                  <th>DG</th>
                  <th>PTS</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, index) => (
                  <tr key={team.fifa}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="standing-team">
                        <Flag code={team.code} emoji={team.emoji} name={team.name} />
                        <strong>{team.name}</strong>
                        <small>{team.fifa}</small>
                      </span>
                    </td>
                    <td>{team.played}</td>
                    <td>{team.won}</td>
                    <td>{team.drawn}</td>
                    <td>{team.lost}</td>
                    <td>{team.goalsFor}</td>
                    <td>{team.goalsAgainst}</td>
                    <td>{team.goalDifference}</td>
                    <td><strong>{team.points}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}

export default Groups
