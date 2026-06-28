import { useMemo, useState } from 'react'
import MatchGrid from '../components/MatchGrid.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { normalizeStatus } from '../utils/matchStatus.js'

function Matches({ matches }) {
  const [team, setTeam] = useState('')
  const [group, setGroup] = useState('all')
  const [status, setStatus] = useState('all')

  const groups = useMemo(
    () => [...new Set(matches.map((match) => match.group))].sort(),
    [matches],
  )

  const filteredMatches = matches.filter((match) => {
    const teamQuery = team.trim().toLowerCase()
    const matchesTeam = !teamQuery
      || match.homeTeam.toLowerCase().includes(teamQuery)
      || match.awayTeam.toLowerCase().includes(teamQuery)
    const matchesGroup = group === 'all' || match.group === group
    const matchesStatus = status === 'all' || normalizeStatus(match.status) === status

    return matchesTeam && matchesGroup && matchesStatus
  })

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Partidos"
        text="Explora el calendario oficial cargado localmente con filtros por equipo, grupo y estado."
        icon="bi-calendar2-week"
      />

      <div className="official-calendar-note">
        <i className="bi bi-calendar-range me-2"></i>
        Calendario oficial local: partidos reales cargados del 11 al 27 de junio de 2026.
      </div>

      <div className="filter-panel row g-3 align-items-end">
        <div className="col-12 col-lg-5">
          <label className="form-label" htmlFor="teamFilter">Equipo</label>
          <input
            className="form-control"
            id="teamFilter"
            type="search"
            placeholder="Buscar selección"
            value={team}
            onChange={(event) => setTeam(event.target.value)}
          />
        </div>
        <div className="col-6 col-lg-3">
          <label className="form-label" htmlFor="groupFilter">Grupo</label>
          <select
            className="form-select"
            id="groupFilter"
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="all">Todos</option>
            {groups.map((groupName) => (
              <option value={groupName} key={groupName}>Grupo {groupName}</option>
            ))}
          </select>
        </div>
        <div className="col-6 col-lg-3">
          <label className="form-label" htmlFor="statusFilter">Estado</label>
          <select
            className="form-select"
            id="statusFilter"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">Todos</option>
            <option value="SCHEDULED">Programados</option>
            <option value="LIVE">En vivo</option>
            <option value="FINISHED">Finalizados</option>
          </select>
        </div>
        <div className="col-12 col-lg-1">
          <span className="filter-count">{filteredMatches.length}</span>
        </div>
      </div>

      <MatchGrid matches={filteredMatches} />
    </section>
  )
}

export default Matches
