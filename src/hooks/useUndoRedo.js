import { useState, useCallback } from 'react'

export function useUndoRedo(initialState) {
  const [history, setHistory] = useState([initialState])
  const [index, setIndex] = useState(0)

  const state = history[index]

  const setState = useCallback((newState) => {
    setHistory(prev => {
      const trimmed = prev.slice(0, index + 1)
      return [...trimmed, JSON.parse(JSON.stringify(newState))]
    })
    setIndex(prev => prev + 1)
  }, [index])

  const undo = useCallback(() => {
    setIndex(prev => Math.max(0, prev - 1))
  }, [])

  const redo = useCallback(() => {
    setHistory(prev => {
      setIndex(i => Math.min(prev.length - 1, i + 1))
      return prev
    })
  }, [])

  const canUndo = index > 0
  const canRedo = index < history.length - 1

  // Replace state without adding to history (e.g. after loading from Firebase)
  const resetState = useCallback((newState) => {
    setHistory([JSON.parse(JSON.stringify(newState))])
    setIndex(0)
  }, [])

  return { state, setState, undo, redo, canUndo, canRedo, resetState }
}
