import { useMemo, useState } from 'react'
import AdminMatchList from '../components/AdminMatchList.jsx'
import MatchForm from '../components/MatchForm.jsx'
import PageHeader from '../components/PageHeader.jsx'

function Admin({ customMatches, onCreateMatch, onUpdateMatch, onDeleteMatch }) {
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState(null)

  const editingMatch = useMemo(
    () => customMatches.find((match) => match.id === editingId) || null,
    [customMatches, editingId],
  )

  const showMessage = (type, text) => {
    setMessage({ type, text })
  }

  const clearEditing = () => {
    setEditingId(null)
  }

  const handleSubmit = (match) => {
    try {
      if (editingId) {
        onUpdateMatch(match)
        showMessage('success', 'Partido actualizado correctamente.')
      } else {
        onCreateMatch(match)
        showMessage('success', 'Partido creado correctamente.')
      }

      clearEditing()
    } catch (error) {
      showMessage('danger', error.message || 'No se pudo guardar el partido.')
    }
  }

  const handleEdit = (match) => {
    setEditingId(match.id)
    showMessage('success', 'Modo edición activado. Actualiza los campos y guarda los cambios.')
  }

  const handleDelete = (matchId) => {
    const shouldDelete = window.confirm('¿Eliminar este partido personalizado?')

    if (!shouldDelete) {
      return
    }

    try {
      onDeleteMatch(matchId)
      if (editingId === matchId) {
        clearEditing()
      }
      showMessage('success', 'Partido eliminado correctamente.')
    } catch (error) {
      showMessage('danger', error.message || 'No se pudo eliminar el partido.')
    }
  }

  return (
    <section className="container-fluid app-section">
      <PageHeader
        title="Administrar"
        text="Crea, edita y elimina partidos personalizados guardados en Local Storage."
        icon="bi-sliders"
      />

      {message && (
        <div className={`alert alert-${message.type} admin-alert`} role="alert">
          <i className={`bi ${message.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
          {message.text}
        </div>
      )}

      <div className="row g-4 align-items-start">
        <div className="col-12 col-xl-5">
          <MatchForm
            editingMatch={editingMatch}
            onCancel={clearEditing}
            onSubmit={handleSubmit}
            onValidationError={(text) => showMessage('danger', text)}
          />
        </div>

        <div className="col-12 col-xl-7">
          <AdminMatchList
            matches={customMatches}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </section>
  )
}

export default Admin
