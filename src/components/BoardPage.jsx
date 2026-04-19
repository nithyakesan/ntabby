import { useEffect, useState, useCallback, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import { loadBoard, saveBoard } from '../firebase'
import { useUndoRedo } from '../hooks/useUndoRedo'
import { PASTEL_PALETTE } from '../utils/colors'
import Toolbar from './Toolbar'
import Level1Tabs from './Level1Tabs'
import Level2Tabs from './Level2Tabs'
import ItemTable from './ItemTable'
import FeedbackPanel from './FeedbackPanel'
import AddModal from './AddModal'
import DeleteModal from './DeleteModal'

const RECENT_KEY = 'ntabby_boards'

function updateRecentName(id, name) {
  try {
    const boards = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    const updated = boards.map(b => b.id === id ? { ...b, name } : b)
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated))
  } catch {}
}

const EMPTY_BOARD = { categories: [], boardName: '' }

export default function BoardPage() {
  const { boardId } = useParams()
  const navigate = useNavigate()

  const { state, setState, undo, redo, canUndo, canRedo, resetState } = useUndoRedo(EMPTY_BOARD)

  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeSubcategory, setActiveSubcategory] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [modal, setModal] = useState(null) // { type: 'add-category' | 'add-subcategory' | 'delete-category' | 'delete-subcategory' }
  const [copied, setCopied] = useState(false)

  const saveTimer = useRef(null)

  // Load board from Firebase on mount
  useEffect(() => {
    async function load() {
      const data = await loadBoard(boardId)
      if (!data) { setNotFound(true); setLoading(false); return }
      resetState(data)
      if (data.categories?.length > 0) {
        setActiveCategory(data.categories[0].id)
        if (data.categories[0].subcategories?.length > 0) {
          setActiveSubcategory(data.categories[0].subcategories[0].id)
        }
      }
      setLoading(false)
    }
    load()
  }, [boardId])

  // Debounced save to Firebase on state change
  useEffect(() => {
    if (loading) return
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveBoard(boardId, state)
    }, 800)
    return () => clearTimeout(saveTimer.current)
  }, [state, loading, boardId])

  const activeCategoryObj = state.categories?.find(c => c.id === activeCategory)
  const activeSubcategoryObj = activeCategoryObj?.subcategories?.find(s => s.id === activeSubcategory)

  function handleSelectCategory(id) {
    setActiveCategory(id)
    setShowFeedback(false)
    const cat = state.categories.find(c => c.id === id)
    if (cat?.subcategories?.length > 0) {
      setActiveSubcategory(cat.subcategories[0].id)
    } else {
      setActiveSubcategory(null)
    }
  }

  function handleAddCategory() {
    setModal({ type: 'add-category' })
  }

  function handleAddSubcategory() {
    setModal({ type: 'add-subcategory' })
  }

  function handleAddCategoryConfirm(name) {
    const color = PASTEL_PALETTE[state.categories.length % PASTEL_PALETTE.length]
    const newCat = { id: uuidv4(), name, color, subcategories: [] }
    const next = { ...state, categories: [...state.categories, newCat] }
    setState(next)
    setActiveCategory(newCat.id)
    setActiveSubcategory(null)
    setShowFeedback(false)
    setModal(null)
  }

  function handleAddSubcategoryConfirm(name) {
    const newSub = { id: uuidv4(), name, items: [] }
    const next = {
      ...state,
      categories: state.categories.map(c =>
        c.id === activeCategory
          ? { ...c, subcategories: [...c.subcategories, newSub] }
          : c
      ),
    }
    setState(next)
    setActiveSubcategory(newSub.id)
    setModal(null)
  }

  function handleDelete() {
    if (!activeCategoryObj) return
    if (activeSubcategoryObj) {
      setModal({ type: 'delete-subcategory' })
    } else {
      setModal({ type: 'delete-category' })
    }
  }

  function handleDeleteCategoryConfirm() {
    const next = {
      ...state,
      categories: state.categories.filter(c => c.id !== activeCategory),
    }
    setState(next)
    const remaining = next.categories
    if (remaining.length > 0) {
      setActiveCategory(remaining[0].id)
      setActiveSubcategory(remaining[0].subcategories?.[0]?.id || null)
    } else {
      setActiveCategory(null)
      setActiveSubcategory(null)
    }
    setModal(null)
  }

  function handleDeleteSubcategoryConfirm() {
    const next = {
      ...state,
      categories: state.categories.map(c =>
        c.id === activeCategory
          ? { ...c, subcategories: c.subcategories.filter(s => s.id !== activeSubcategory) }
          : c
      ),
    }
    setState(next)
    const remaining = next.categories.find(c => c.id === activeCategory)?.subcategories || []
    setActiveSubcategory(remaining.length > 0 ? remaining[0].id : null)
    setModal(null)
  }

  function handleAddItem({ item, etaNotes }) {
    const newItem = { id: uuidv4(), item, etaNotes }
    const next = {
      ...state,
      categories: state.categories.map(c =>
        c.id === activeCategory
          ? {
              ...c,
              subcategories: c.subcategories.map(s =>
                s.id === activeSubcategory
                  ? { ...s, items: [...s.items, newItem] }
                  : s
              ),
            }
          : c
      ),
    }
    setState(next)
  }

  function handleUpdateItem(updatedItem) {
    const next = {
      ...state,
      categories: state.categories.map(c =>
        c.id === activeCategory
          ? {
              ...c,
              subcategories: c.subcategories.map(s =>
                s.id === activeSubcategory
                  ? { ...s, items: s.items.map(i => i.id === updatedItem.id ? updatedItem : i) }
                  : s
              ),
            }
          : c
      ),
    }
    setState(next)
  }

  function handleDeleteItem(itemId) {
    const next = {
      ...state,
      categories: state.categories.map(c =>
        c.id === activeCategory
          ? {
              ...c,
              subcategories: c.subcategories.map(s =>
                s.id === activeSubcategory
                  ? { ...s, items: s.items.filter(i => i.id !== itemId) }
                  : s
              ),
            }
          : c
      ),
    }
    setState(next)
  }

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return <div className="loading-screen">Loading board…</div>

  if (notFound) {
    return (
      <div className="not-found">
        <h2>Board not found</h2>
        <p>This board doesn't exist or the link may be invalid.</p>
        <button className="btn-create-board" onClick={() => navigate('/')}>Go Home</button>
      </div>
    )
  }

  const deleteTarget = modal?.type === 'delete-subcategory'
    ? activeSubcategoryObj?.name
    : activeCategoryObj?.name

  return (
    <div className="board-page">
      <Toolbar
        boardName={state.boardName}
        onAddCategory={handleAddCategory}
        onAddSubcategory={handleAddSubcategory}
        hasActiveCategory={!!activeCategoryObj}
        onDelete={handleDelete}
        onUndo={undo}
        onRedo={redo}
        canUndo={canUndo}
        canRedo={canRedo}
        onFeedback={() => setShowFeedback(f => !f)}
        showFeedback={showFeedback}
      />

      <div className="share-bar">
        <span className="share-url">{window.location.href}</span>
        <button className="copy-btn" onClick={handleCopyLink}>
          {copied ? '✓ Copied!' : '📋 Copy Link'}
        </button>
      </div>

      <Level1Tabs
        categories={state.categories}
        activeId={activeCategory}
        onSelect={handleSelectCategory}
        showFeedback={showFeedback}
        onFeedbackSelect={() => setShowFeedback(true)}
      />

      {showFeedback ? (
        <FeedbackPanel boardId={boardId} />
      ) : (
        <>
          {activeCategoryObj && (
            <Level2Tabs
              subcategories={activeCategoryObj.subcategories}
              activeId={activeSubcategory}
              onSelect={setActiveSubcategory}
              parentColor={activeCategoryObj.color}
            />
          )}

          {activeSubcategoryObj ? (
            <ItemTable
              items={activeSubcategoryObj.items}
              onAddItem={handleAddItem}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
            />
          ) : (
            <div className="empty-state">
              {activeCategoryObj
                ? <p>No sub-tabs yet. Click <strong>Add</strong> in the toolbar to create one.</p>
                : <p>No categories yet. Click <strong>Add</strong> in the toolbar to get started.</p>
              }
            </div>
          )}
        </>
      )}

      {modal?.type === 'add-category' && (
        <AddModal mode="category" onConfirm={handleAddCategoryConfirm} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'add-subcategory' && (
        <AddModal mode="subcategory" onConfirm={handleAddSubcategoryConfirm} onClose={() => setModal(null)} />
      )}
      {(modal?.type === 'delete-category' || modal?.type === 'delete-subcategory') && (
        <DeleteModal
          target={deleteTarget}
          onConfirm={modal.type === 'delete-category' ? handleDeleteCategoryConfirm : handleDeleteSubcategoryConfirm}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
