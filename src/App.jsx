import { Routes, Route, Navigate } from 'react-router-dom'
import Prototype from './pages/Prototype'
import Guide from './pages/Guide'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/guide" replace />} />
      <Route path="/prototype" element={<Prototype />} />
      <Route path="/guide" element={<Guide />} />
    </Routes>
  )
}
