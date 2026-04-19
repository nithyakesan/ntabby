import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Toolbar({
  boardName,
  onAddCategory,
  onAddSubcategory,
  hasActiveCategory,
  onDelete,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onFeedback,
  showFeedback,
}) {
  const navigate = useNavigate()
  const [addMenuOpen, setAddMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setAddMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button className="toolbar-btn home-btn" onClick={() => navigate('/')} title="Home">
          🏠
        </button>
        <span className="toolbar-brand">
          <span className="brand-n">N</span>Tabby
          {boardName && <span className="toolbar-board-name"> · {boardName}</span>}
        </span>
      </div>

      <div className="toolbar-right">
        <div className="toolbar-group">
          <div className="add-menu-wrap" ref={menuRef}>
            <button className="toolbar-btn" onClick={() => setAddMenuOpen(o => !o)} title="Add">
              <span>＋</span>
              <label>Add</label>
            </button>
            {addMenuOpen && (
              <div className="add-dropdown">
                <button onClick={() => { onAddCategory(); setAddMenuOpen(false) }}>
                  + New Category
                </button>
                <button
                  onClick={() => { onAddSubcategory(); setAddMenuOpen(false) }}
                  disabled={!hasActiveCategory}
                >
                  + New Sub-Tab
                </button>
              </div>
            )}
          </div>
          <button className="toolbar-btn" onClick={onDelete} title="Delete">
            <span>🗑</span>
            <label>Delete</label>
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={onUndo} disabled={!canUndo} title="Undo">
            <span>↩</span>
            <label>Undo</label>
          </button>
          <button className="toolbar-btn" onClick={onRedo} disabled={!canRedo} title="Redo">
            <span>↪</span>
            <label>Redo</label>
          </button>
        </div>

        <div className="toolbar-divider" />

        <button
          className={`toolbar-btn ${showFeedback ? 'active' : ''}`}
          onClick={onFeedback}
          title="Feedback"
        >
          <span>💬</span>
          <label>Feedback</label>
        </button>
      </div>
    </div>
  )
}
