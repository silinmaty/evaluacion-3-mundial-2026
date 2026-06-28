import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout.jsx'
import { fetchWorldCupData } from './services/matchesService.js'
import { loadCustomMatches, saveCustomMatches } from './services/storageService.js'
import Admin from './pages/Admin.jsx'
import DayAfterTomorrow from './pages/DayAfterTomorrow.jsx'
import Groups from './pages/Groups.jsx'
import Home from './pages/Home.jsx'
import Matches from './pages/Matches.jsx'
import Results from './pages/Results.jsx'
import Selections from './pages/Selections.jsx'
import Stats from './pages/Stats.jsx'
import Today from './pages/Today.jsx'
import Tomorrow from './pages/Tomorrow.jsx'

function App() {
  const [data, setData] = useState({ matches: [], groups: [] })
  const [customMatches, setCustomMatches] = useState(loadCustomMatches)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
    document.body.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    let isMounted = true

    async function loadData() {
      try {
        setLoading(true)
        setError('')
        const worldCupData = await fetchWorldCupData()

        if (isMounted) {
          setData(worldCupData)
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  const featuredMatches = useMemo(
    () => data.matches.filter((match) => match.featured),
    [data.matches],
  )

  const allMatches = useMemo(
    () => [...data.matches, ...customMatches],
    [data.matches, customMatches],
  )

  const appData = useMemo(
    () => ({ ...data, matches: allMatches }),
    [data, allMatches],
  )

  const createMatch = (match) => {
    const nextMatches = [match, ...customMatches]
    saveCustomMatches(nextMatches)
    setCustomMatches(nextMatches)
  }

  const updateMatch = (updatedMatch) => {
    const nextMatches = customMatches.map((match) => (
      match.id === updatedMatch.id ? updatedMatch : match
    ))
    saveCustomMatches(nextMatches)
    setCustomMatches(nextMatches)
  }

  const deleteMatch = (matchId) => {
    const nextMatches = customMatches.filter((match) => match.id !== matchId)
    saveCustomMatches(nextMatches)
    setCustomMatches(nextMatches)
  }

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <BrowserRouter>
      <Layout
        featuredMatches={featuredMatches}
        theme={theme}
        toggleTheme={toggleTheme}
      >
        {loading && (
          <div className="container py-5 text-center">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 mb-0">Cargando datos del Mundial 2026...</p>
          </div>
        )}

        {error && !loading && (
          <div className="container py-5">
            <div className="alert alert-danger border-0 shadow-sm" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          </div>
        )}

        {!loading && !error && (
          <Routes>
            <Route path="/" element={<Home data={appData} />} />
            <Route path="/partidos" element={<Matches matches={allMatches} />} />
            <Route path="/hoy" element={<Today matches={allMatches} />} />
            <Route path="/manana" element={<Tomorrow matches={allMatches} />} />
            <Route path="/pasado-manana" element={<DayAfterTomorrow matches={allMatches} />} />
            <Route path="/resultados" element={<Results matches={allMatches} />} />
            <Route path="/grupos" element={<Groups groups={data.groups} matches={allMatches} />} />
            <Route path="/selecciones" element={<Selections groups={data.groups} />} />
            <Route path="/estadisticas" element={<Stats matches={allMatches} groups={data.groups} />} />
            <Route
              path="/administrar"
              element={(
                <Admin
                  customMatches={customMatches}
                  onCreateMatch={createMatch}
                  onUpdateMatch={updateMatch}
                  onDeleteMatch={deleteMatch}
                />
              )}
            />
          </Routes>
        )}
      </Layout>
    </BrowserRouter>
  )
}

export default App
