import { NavLink } from 'react-router-dom'
import ProjectFooter from './ProjectFooter.jsx'
import Ticker from './Ticker.jsx'

const navItems = [
  { to: '/', label: 'Inicio', icon: 'bi-house-door' },
  { to: '/partidos', label: 'Partidos', icon: 'bi-calendar2-week' },
  { to: '/hoy', label: 'Hoy', icon: 'bi-lightning-charge' },
  { to: '/manana', label: 'Mañana', icon: 'bi-sunrise' },
  { to: '/pasado-manana', label: 'Pasado mañana', icon: 'bi-calendar2-plus' },
  { to: '/resultados', label: 'Resultados', icon: 'bi-trophy' },
  { to: '/grupos', label: 'Grupos', icon: 'bi-grid-3x3-gap' },
  { to: '/selecciones', label: 'Selecciones', icon: 'bi-shield-check' },
  { to: '/estadisticas', label: 'Estadísticas', icon: 'bi-bar-chart' },
  { to: '/administrar', label: 'Administrar', icon: 'bi-sliders' },
]

function Layout({ children, featuredMatches, theme, toggleTheme }) {
  return (
    <div className="app-shell">
      <Ticker matches={featuredMatches} />
      <nav className="navbar navbar-expand-xl sticky-top sports-navbar">
        <div className="container-fluid px-3 px-lg-4">
          <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
            <span className="brand-mark"><i className="bi bi-trophy-fill"></i></span>
            <span>Mundial 2026 Live</span>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavigation"
            aria-controls="mainNavigation"
            aria-expanded="false"
            aria-label="Abrir navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavigation">
            <ul className="navbar-nav mx-auto mb-3 mb-xl-0">
              {navItems.map((item) => (
                <li className="nav-item" key={item.to}>
                  <NavLink className="nav-link" to={item.to}>
                    <i className={`bi ${item.icon} me-1`}></i>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button className="btn theme-toggle" type="button" onClick={toggleTheme}>
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'} me-2`}></i>
              {theme === 'dark' ? 'Claro' : 'Oscuro'}
            </button>
          </div>
        </div>
      </nav>
      <main>{children}</main>
      <ProjectFooter
        appName="Mundial 2026 Live"
        authors="Matías Ramírez y Felipe Figueroa"
      />
    </div>
  )
}

export default Layout
