import { useState } from 'react'

function ItemRow({ item, onSave, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [itemText, setItemText] = useState(item.item)
  const [etaText, setEtaText] = useState(item.etaNotes || '')

  function handleSave() {
    if (!itemText.trim()) return
    onSave({ ...item, item: itemText.trim(), etaNotes: etaText.trim() })
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setItemText(item.item)
      setEtaText(item.etaNotes || '')
      setEditing(false)
    }
  }

  if (editing) {
    return (
      <tr className="item-row editing">
        <td>
          <input
            autoFocus
            className="cell-input"
            value={itemText}
            onChange={e => setItemText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Item"
          />
        </td>
        <td>
          <input
            className="cell-input"
            value={etaText}
            onChange={e => setEtaText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ETA / Notes (optional)"
          />
        </td>
        <td className="row-actions">
          <button className="row-btn save-btn" onClick={handleSave} title="Save">✓</button>
          <button className="row-btn cancel-btn" onClick={() => setEditing(false)} title="Cancel">✕</button>
        </td>
      </tr>
    )
  }

  return (
    <tr className="item-row" onDoubleClick={() => setEditing(true)}>
      <td className="cell-item">{item.item}</td>
      <td className="cell-eta">{item.etaNotes || <span className="empty-eta">—</span>}</td>
      <td className="row-actions">
        <button className="row-btn edit-btn" onClick={() => setEditing(true)} title="Edit">✏️</button>
        <button className="row-btn delete-btn" onClick={() => onDelete(item.id)} title="Delete">🗑</button>
      </td>
    </tr>
  )
}

function NewItemRow({ onAdd }) {
  const [itemText, setItemText] = useState('')
  const [etaText, setEtaText] = useState('')
  const [open, setOpen] = useState(false)

  function handleAdd() {
    if (!itemText.trim()) return
    onAdd({ item: itemText.trim(), etaNotes: etaText.trim() })
    setItemText('')
    setEtaText('')
    setOpen(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
    if (e.key === 'Escape') { setOpen(false); setItemText(''); setEtaText('') }
  }

  if (!open) {
    return (
      <tr>
        <td colSpan={3}>
          <button className="add-item-btn" onClick={() => setOpen(true)}>
            + Add Item
          </button>
        </td>
      </tr>
    )
  }

  return (
    <tr className="item-row editing new-row">
      <td>
        <input
          autoFocus
          className="cell-input"
          value={itemText}
          onChange={e => setItemText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="New item..."
        />
      </td>
      <td>
        <input
          className="cell-input"
          value={etaText}
          onChange={e => setEtaText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ETA / Notes (optional)"
        />
      </td>
      <td className="row-actions">
        <button className="row-btn save-btn" onClick={handleAdd} title="Add">✓</button>
        <button className="row-btn cancel-btn" onClick={() => { setOpen(false); setItemText(''); setEtaText('') }} title="Cancel">✕</button>
      </td>
    </tr>
  )
}

export default function ItemTable({ items, onAddItem, onUpdateItem, onDeleteItem }) {
  return (
    <div className="item-table-wrap">
      <table className="item-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>ETA / Notes</th>
            <th className="th-actions"></th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <ItemRow
              key={item.id}
              item={item}
              onSave={onUpdateItem}
              onDelete={onDeleteItem}
            />
          ))}
          <NewItemRow onAdd={onAddItem} />
        </tbody>
      </table>
    </div>
  )
}
