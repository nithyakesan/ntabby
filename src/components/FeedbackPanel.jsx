import { useState } from 'react'
import { submitFeedback } from '../firebase'

export default function FeedbackPanel({ boardId }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState(null) // 'sending' | 'sent' | 'error'

  async function handleSubmit() {
    if (!text.trim()) return
    setStatus('sending')
    try {
      await submitFeedback(boardId, text.trim())
      setText('')
      setStatus('sent')
      setTimeout(() => setStatus(null), 3000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="feedback-panel">
      <h2 className="feedback-title">Feedback & Suggestions</h2>
      <p className="feedback-subtitle">
        Have an idea or found something odd? Let us know!
      </p>
      <textarea
        className="feedback-textarea"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type your feedback or suggestion here..."
        rows={6}
      />
      <div className="feedback-actions">
        <button
          className="btn-submit-feedback"
          onClick={handleSubmit}
          disabled={status === 'sending' || !text.trim()}
        >
          {status === 'sending' ? 'Sending…' : 'Submit Feedback'}
        </button>
        {status === 'sent' && <span className="feedback-success">Thank you! ✓</span>}
        {status === 'error' && <span className="feedback-error">Something went wrong. Try again.</span>}
      </div>
      <footer className="feedback-credit">
        <em>crafted by Nithya Chandrasekaran × Claude</em>
      </footer>
    </div>
  )
}
