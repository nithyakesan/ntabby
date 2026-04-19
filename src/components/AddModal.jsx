import { useState } from 'react'

export default function AddModal({ mode, onConfirm, onClose }) {
  const [name, setName] = useState('')

  const title = mode === 'category' ? 'New Category' : 'New Sub-Tab'
  const placeholder = mode === 'category' ? 'e.g. Grocery, Monthly Bills…' : 'e.g. Costco, Safeway…'

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onConfirm(name.trim())
    setName('')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3 className="modal-title">{title}</h3>
        <form onSubmit={handleSubmit}>
          <input
            autoFocus
            className="modal-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder={placeholder}
          />
          <div className="modal-actions">
            <button type="submit" className="modal-btn-confirm" disabled={!name.trim()}>
              Create
            </button>
            <button type="button" className="modal-btn-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
