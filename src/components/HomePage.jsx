import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import { saveBoard } from '../firebase'

const RECENT_KEY = 'ntabby_boards'

function getRecentBoards() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
  } catch {
    return []
  }
}

function saveRecentBoard(id, name) {
  const boards = getRecentBoards().filter(b => b.id !== id)
  boards.unshift({ id, name, createdAt: new Date().toISOString() })
  localStorage.setItem(RECENT_KEY, JSON.stringify(boards.slice(0, 10)))
}

export default function HomePage() {
  const navigate = useNavigate()
  const recentBoards = getRecentBoards()

  async function handleCreate() {
    const id = uuidv4()
    const name = prompt('Name this board (e.g. "Family", "Friends"):')
    if (!name) return
    await saveBoard(id, { categories: [], boardName: name, createdAt: new Date().toISOString() })
    saveRecentBoard(id, name)
    navigate(`/board/${id}`)
  }

  function handleOpen(id) {
    navigate(`/board/${id}`)
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-logo">
          <span className="logo-n">N</span>Tabby
        </div>
        <p className="home-tagline">Your family's personal tab planner</p>
      </header>

      <div className="home-banner">
        <div className="banner-content">
          <h2>Welcome to NTabby</h2>
          <p>
            NTabby is a shared planner for your household — organize groceries, bills, school
            schedules and anything else in tabbed sticky-note style. Create a board, share the
            link with your family, and everyone can view and edit in real time.
          </p>
          <div className="tips-box">
            <h3>Quick Tips</h3>
            <ul>
              <li>Create <strong>categories</strong> (Grocery, Bills…) as Level 1 tabs, then add <strong>sub-tabs</strong> under each (Costco, Safeway…)</li>
              <li>Share the board URL with family — anyone with the link can view and edit</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="home-actions">
        <button className="btn-create-board" onClick={handleCreate}>
          + Create New Board
        </button>
      </div>

      {recentBoards.length > 0 && (
        <div className="recent-boards">
          <h3>Your Boards</h3>
          <div className="boards-grid">
            {recentBoards.map(board => (
              <button key={board.id} className="board-card" onClick={() => handleOpen(board.id)}>
                <span className="board-card-name">{board.name}</span>
                <span className="board-card-date">
                  {new Date(board.createdAt).toLocaleDateString()}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <footer className="home-footer">
        <em>crafted by Nithya Chandrasekaran × Claude</em>
      </footer>
    </div>
  )
}
