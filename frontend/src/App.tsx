import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NuevoContactoPage from './pages/NuevoContactoPage'
import EditarContactoPage from './pages/EditarContactoPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contacto/nuevo" element={<NuevoContactoPage />} />
        <Route path="/contacto/:pk/editar" element={<EditarContactoPage />} />
      </Routes>
    </BrowserRouter>
  )
}
