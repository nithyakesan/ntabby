export default function DeleteModal({ target, onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3 className="modal-title">Delete "{target}"?</h3>
        <p className="modal-body">This will remove the tab and all its contents. This action can be undone.</p>
        <div className="modal-actions">
          <button className="modal-btn-delete" onClick={onConfirm}>Delete</button>
          <button className="modal-btn-cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
