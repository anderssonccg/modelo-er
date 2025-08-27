import { NavBar } from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './pages/Layout'
import { Home } from './pages/Home'
import { Integrantes } from './pages/Integrantes'
import { ModeloErd } from './pages/ModeloErd'
import { Carousel } from './pages/Carousel'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/modelo-er" element={<ModeloErd />} />
          <Route path="/operaciones-prueba" element={<Carousel />} />
          <Route path="/integrantes" element={<Integrantes />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
