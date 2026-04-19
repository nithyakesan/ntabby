import { darkenColor } from '../utils/colors'

export default function Level1Tabs({ categories, activeId, onSelect, showFeedback, onFeedbackSelect }) {
  return (
    <div className="level1-tabs">
      {categories.map(cat => {
        const isActive = !showFeedback && activeId === cat.id
        const border = isActive ? `3px solid ${darkenColor(cat.color, 20)}` : '3px solid transparent'
        return (
          <button
            key={cat.id}
            className={`l1-tab ${isActive ? 'active' : ''}`}
            style={{
              backgroundColor: cat.color,
              borderBottom: border,
            }}
            onClick={() => onSelect(cat.id)}
          >
            {cat.name}
          </button>
        )
      })}
      <button
        className={`l1-tab feedback-tab ${showFeedback ? 'active' : ''}`}
        onClick={onFeedbackSelect}
        style={{ marginLeft: 'auto' }}
      >
        💬 Feedback
      </button>
    </div>
  )
}
