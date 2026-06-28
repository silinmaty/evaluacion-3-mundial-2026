import { useState } from 'react'

function Flag({ code, emoji, name }) {
  const [failed, setFailed] = useState(false)
  const flagUrl = `https://flagcdn.com/w40/${code}.png`

  if (failed || !code) {
    return <span className="flag-fallback" aria-label={`Bandera de ${name}`}>{emoji}</span>
  }

  return (
    <img
      className="flag-img"
      src={flagUrl}
      alt={`Bandera de ${name}`}
      width="30"
      height="20"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default Flag
