import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow"><i className="bi bi-stars me-2"></i>Canadá, México y Estados Unidos</span>
        <h1>Mundial 2026 Live</h1>
        <p>
          Sigue la primera versión del centro de partidos para el Mundial 2026:
          marcadores, calendario, grupos y resultados con una experiencia rápida,
          clara y lista para crecer.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-success btn-lg" to="/partidos">Ver partidos</Link>
          <Link className="btn btn-outline-light btn-lg" to="/resultados">Resultados</Link>
        </div>
      </div>
      <div className="cup-card" aria-hidden="true">
        <svg viewBox="0 0 220 260" role="img" aria-label="Copa Mundial original">
          <defs>
            <linearGradient id="cupGold" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#f9e58a" />
              <stop offset="48%" stopColor="#d6a82f" />
              <stop offset="100%" stopColor="#8f5f16" />
            </linearGradient>
          </defs>
          <path d="M61 28h98c-2 60-17 98-49 112C78 126 63 88 61 28Z" fill="url(#cupGold)" />
          <path d="M58 44H25c2 35 16 60 48 72" fill="none" stroke="#d6a82f" strokeWidth="14" strokeLinecap="round" />
          <path d="M162 44h33c-2 35-16 60-48 72" fill="none" stroke="#d6a82f" strokeWidth="14" strokeLinecap="round" />
          <path d="M96 137h28v49H96z" fill="#c98d23" />
          <path d="M72 190h76l15 32H57z" fill="url(#cupGold)" />
          <path d="M47 226h126v18H47z" fill="#1e7a45" />
          <circle cx="110" cy="72" r="26" fill="#14281d" opacity="0.18" />
        </svg>
      </div>
    </section>
  )
}

export default Hero
