import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NewspaperPage from './components/NewspaperPage'
import PaintPage from './components/PaintPage'
import SlobPlusPage from './components/SlobPlusPage'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NewspaperPage />} />
        <Route path="/paint" element={<PaintPage />} />
        <Route path="/ai-slob-plus" element={<SlobPlusPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
