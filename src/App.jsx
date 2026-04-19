import { HashRouter, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage'
import BoardPage from './components/BoardPage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/board/:boardId" element={<BoardPage />} />
      </Routes>
    </HashRouter>
  )
}
