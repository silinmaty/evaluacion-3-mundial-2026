export async function fetchWorldCupData() {
  try {
    const response = await fetch('/data/matches.json')

    if (!response.ok) {
      throw new Error('No se pudieron cargar los datos del Mundial 2026')
    }

    return await response.json()
  } catch (error) {
    throw new Error(error.message || 'Error inesperado al cargar partidos')
  }
}
