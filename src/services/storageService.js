const customMatchesKey = 'mundial2026_custom_matches'

export function loadCustomMatches() {
  try {
    const storedMatches = localStorage.getItem(customMatchesKey)
    return storedMatches ? JSON.parse(storedMatches) : []
  } catch {
    return []
  }
}

export function saveCustomMatches(matches) {
  try {
    localStorage.setItem(customMatchesKey, JSON.stringify(matches))
  } catch {
    throw new Error('No se pudieron guardar los partidos en Local Storage.')
  }
}

export { customMatchesKey }
