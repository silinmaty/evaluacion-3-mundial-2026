import { useMemo, useState } from 'react'
import Flag from '../components/Flag.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { getSelections } from '../utils/worldCupStats.js'

function Selections({ groups }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const selections = useMemo(() => getSelections(groups), [groups])

  const filteredSelections = selections.filter((selection) => {
    const search = query.trim().toLowerCase()
    const matchesSearch = !search
      || selection.name.toLowerCase().includes(search)
      || selection.fifa.toLowerCase().includes(search)
    const matchesGroup = group === 'all' || selection.group === group

    return matchesSearch && matchesGroup
  })

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Selecciones"
        text="Consulta las 48 selecciones del Mundial 2026 por nombre, grupo o código FIFA."
        icon="bi-shield-check"
      />

      <div className="filter-panel row g-3 align-items-end">
        <div className="col-12 col-lg-6">
          <label className="form-label" htmlFor="selectionSearch">Selección o código FIFA</label>
          <input
            className="form-control"
            id="selectionSearch"
            type="search"
            placeholder="Buscar México, MEX, Brasil..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="col-8 col-lg-4">
          <label className="form-label" htmlFor="selectionGroup">Grupo</label>
          <select
            className="form-select"
            id="selectionGroup"
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="all">Todos los grupos</option>
            {groups.map((groupItem) => (
              <option value={groupItem.name} key={groupItem.name}>Grupo {groupItem.name}</option>
            ))}
          </select>
        </div>
        <div className="col-4 col-lg-2">
          <span className="filter-count">{filteredSelections.length}</span>
        </div>
      </div>

      <div className="row g-4">
        {filteredSelections.map((selection) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xxl-3" key={`${selection.group}-${selection.fifa}`}>
            <article className="selection-card h-100">
              <div className="selection-flag">
                <Flag code={selection.code} emoji={selection.emoji} name={selection.name} />
              </div>
              <div>
                <span>Grupo {selection.group}</span>
                <h2>{selection.name}</h2>
                <strong>{selection.fifa}</strong>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Selections
