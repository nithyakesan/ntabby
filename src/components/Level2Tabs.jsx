import { generateShades, darkenColor } from '../utils/colors'

export default function Level2Tabs({ subcategories, activeId, onSelect, parentColor }) {
  const shades = generateShades(parentColor, subcategories.length)

  return (
    <div className="level2-tabs">
      {subcategories.map((sub, i) => {
        const bg = shades[i] || parentColor
        const isActive = activeId === sub.id
        const border = isActive ? `3px solid ${darkenColor(bg, 20)}` : '3px solid transparent'
        return (
          <button
            key={sub.id}
            className={`l2-tab ${isActive ? 'active' : ''}`}
            style={{ backgroundColor: bg, borderBottom: border }}
            onClick={() => onSelect(sub.id)}
          >
            {sub.name}
          </button>
        )
      })}
    </div>
  )
}
