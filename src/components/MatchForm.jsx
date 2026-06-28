import { useEffect, useState } from 'react'

const emptyForm = {
  homeTeam: '',
  awayTeam: '',
  dateTime: '',
  group: 'A',
  phase: 'Fase de grupos',
  status: 'SCHEDULED',
  homeScore: '',
  awayScore: '',
  stadium: '',
  city: '',
}

const validGroups = 'ABCDEFGHIJKL'.split('')

function normalizeScore(value) {
  return value === '' ? null : Number(value)
}

function isValidScore(value) {
  if (value === '') {
    return true
  }

  const score = Number(value)
  return Number.isInteger(score) && score >= 0 && score <= 99
}

function validateMatch(form) {
  const errors = {}
  const homeTeam = form.homeTeam.trim()
  const awayTeam = form.awayTeam.trim()
  const group = form.group.trim().toUpperCase()

  if (!homeTeam) {
    errors.homeTeam = 'El equipo local es obligatorio.'
  }

  if (!awayTeam) {
    errors.awayTeam = 'El equipo visitante es obligatorio.'
  }

  if (homeTeam && awayTeam && homeTeam.toLowerCase() === awayTeam.toLowerCase()) {
    errors.awayTeam = 'Los equipos no pueden ser iguales.'
  }

  if (!form.dateTime) {
    errors.dateTime = 'La fecha y hora son obligatorias.'
  }

  if (!validGroups.includes(group)) {
    errors.group = 'El grupo debe estar entre A y L.'
  }

  if (!isValidScore(form.homeScore)) {
    errors.homeScore = 'El marcador local debe estar entre 0 y 99.'
  }

  if (!isValidScore(form.awayScore)) {
    errors.awayScore = 'El marcador visitante debe estar entre 0 y 99.'
  }

  if (form.stadium.trim().length > 80) {
    errors.stadium = 'El estadio no puede superar 80 caracteres.'
  }

  if (form.city.trim().length > 60) {
    errors.city = 'La ciudad no puede superar 60 caracteres.'
  }

  return errors
}

function buildMatch(form, currentId) {
  const [date, time = '00:00'] = form.dateTime.split('T')

  return {
    id: currentId || `custom-${Date.now()}`,
    homeTeam: form.homeTeam.trim(),
    awayTeam: form.awayTeam.trim(),
    homeCode: '',
    awayCode: '',
    homeEmoji: '🏳️',
    awayEmoji: '🏳️',
    date,
    time,
    status: form.status,
    group: form.group.trim().toUpperCase(),
    phase: form.phase,
    stadium: form.stadium.trim() || 'Estadio por confirmar',
    city: form.city.trim() || 'Ciudad por confirmar',
    score: {
      home: normalizeScore(form.homeScore),
      away: normalizeScore(form.awayScore),
    },
    featured: false,
    custom: true,
  }
}

function matchToForm(match) {
  if (!match) {
    return emptyForm
  }

  return {
    homeTeam: match.homeTeam,
    awayTeam: match.awayTeam,
    dateTime: `${match.date}T${match.time}`,
    group: match.group,
    phase: match.phase || 'Fase de grupos',
    status: match.status,
    homeScore: match.score.home === null ? '' : String(match.score.home),
    awayScore: match.score.away === null ? '' : String(match.score.away),
    stadium: match.stadium,
    city: match.city,
  }
}

function MatchForm({ editingMatch, onCancel, onSubmit, onValidationError }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(matchToForm(editingMatch))
    setErrors({})
  }, [editingMatch])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setErrors({})
    onCancel()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateMatch(form)

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      onValidationError('Revisa los campos marcados antes de guardar.')
      return
    }

    onSubmit(buildMatch(form, editingMatch?.id || null))
    setForm(emptyForm)
    setErrors({})
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit} noValidate>
      <div className="admin-form-heading">
        <div>
          <span className="eyebrow">CRUD local</span>
          <h2>{editingMatch ? 'Editar partido' : 'Nuevo partido'}</h2>
        </div>
        {editingMatch && (
          <button className="btn btn-outline-light btn-sm" type="button" onClick={resetForm}>
            Cancelar
          </button>
        )}
      </div>

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="homeTeam">Equipo local</label>
          <input className={`form-control ${errors.homeTeam ? 'is-invalid' : ''}`} id="homeTeam" name="homeTeam" type="text" value={form.homeTeam} onChange={handleChange} required />
          {errors.homeTeam && <div className="invalid-feedback">{errors.homeTeam}</div>}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="awayTeam">Equipo visitante</label>
          <input className={`form-control ${errors.awayTeam ? 'is-invalid' : ''}`} id="awayTeam" name="awayTeam" type="text" value={form.awayTeam} onChange={handleChange} required />
          {errors.awayTeam && <div className="invalid-feedback">{errors.awayTeam}</div>}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="dateTime">Fecha y hora</label>
          <input className={`form-control ${errors.dateTime ? 'is-invalid' : ''}`} id="dateTime" name="dateTime" type="datetime-local" value={form.dateTime} onChange={handleChange} required />
          {errors.dateTime && <div className="invalid-feedback">{errors.dateTime}</div>}
        </div>

        <div className="col-6 col-md-3">
          <label className="form-label" htmlFor="group">Grupo</label>
          <select className={`form-select ${errors.group ? 'is-invalid' : ''}`} id="group" name="group" value={form.group} onChange={handleChange}>
            {validGroups.map((group) => <option value={group} key={group}>{group}</option>)}
          </select>
          {errors.group && <div className="invalid-feedback">{errors.group}</div>}
        </div>

        <div className="col-6 col-md-3">
          <label className="form-label" htmlFor="status">Estado</label>
          <select className="form-select" id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="SCHEDULED">Programado</option>
            <option value="LIVE">En vivo</option>
            <option value="FINISHED">Finalizado</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="phase">Fase</label>
          <select className="form-select" id="phase" name="phase" value={form.phase} onChange={handleChange}>
            <option>Fase de grupos</option>
            <option>Dieciseisavos</option>
            <option>Octavos de final</option>
            <option>Cuartos de final</option>
            <option>Semifinal</option>
            <option>Tercer lugar</option>
            <option>Final</option>
          </select>
        </div>

        <div className="col-6">
          <label className="form-label" htmlFor="homeScore">Marcador local</label>
          <input className={`form-control ${errors.homeScore ? 'is-invalid' : ''}`} id="homeScore" name="homeScore" type="number" min="0" max="99" value={form.homeScore} onChange={handleChange} />
          {errors.homeScore && <div className="invalid-feedback">{errors.homeScore}</div>}
        </div>

        <div className="col-6">
          <label className="form-label" htmlFor="awayScore">Marcador visitante</label>
          <input className={`form-control ${errors.awayScore ? 'is-invalid' : ''}`} id="awayScore" name="awayScore" type="number" min="0" max="99" value={form.awayScore} onChange={handleChange} />
          {errors.awayScore && <div className="invalid-feedback">{errors.awayScore}</div>}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="stadium">Estadio</label>
          <input className={`form-control ${errors.stadium ? 'is-invalid' : ''}`} id="stadium" name="stadium" type="text" maxLength="80" value={form.stadium} onChange={handleChange} />
          {errors.stadium && <div className="invalid-feedback">{errors.stadium}</div>}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label" htmlFor="city">Ciudad</label>
          <input className={`form-control ${errors.city ? 'is-invalid' : ''}`} id="city" name="city" type="text" maxLength="60" value={form.city} onChange={handleChange} />
          {errors.city && <div className="invalid-feedback">{errors.city}</div>}
        </div>
      </div>

      <button className="btn btn-success w-100 mt-4" type="submit">
        <i className={`bi ${editingMatch ? 'bi-save' : 'bi-plus-circle'} me-2`}></i>
        {editingMatch ? 'Guardar cambios' : 'Crear partido'}
      </button>
    </form>
  )
}

export default MatchForm
