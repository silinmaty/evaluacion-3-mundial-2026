export function normalizeStatus(status) {
  return String(status || '').toUpperCase()
}

export function isFinished(match) {
  return normalizeStatus(match.status) === 'FINISHED'
}

export function isScheduled(match) {
  return ['SCHEDULED', 'TODAY', 'TOMORROW', 'UPCOMING'].includes(normalizeStatus(match.status))
}

export function isLive(match) {
  return normalizeStatus(match.status) === 'LIVE'
}

export function getStatusLabel(status) {
  const labels = {
    FINISHED: 'Finalizado',
    SCHEDULED: 'Programado',
    LIVE: 'En vivo',
    TODAY: 'Hoy',
    TOMORROW: 'Mañana',
    UPCOMING: 'Próximo',
  }

  return labels[normalizeStatus(status)] || 'Por definir'
}

export function getStatusClass(status) {
  const normalized = normalizeStatus(status)

  if (normalized === 'FINISHED') {
    return 'finished'
  }

  if (normalized === 'LIVE') {
    return 'live'
  }

  return 'scheduled'
}

export function formatLocalDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getDateByOffset(offset) {
  const date = new Date()
  date.setDate(date.getDate() + offset)

  return formatLocalDate(date)
}

export function getMatchesByDateOffset(matches, offset) {
  const date = getDateByOffset(offset)
  return matches.filter((match) => match.date === date)
}
