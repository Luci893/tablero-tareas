import './App.css'
import Tarea from './components/Tarea'
import { BrowserRouter, Routes, Route } from 'react-router'
import Registro from './components/Registro'
import UserContextProvider from './context/sessionContext'
import Ingreso from './components/Ingreso'
import Proyectos from './components/Proyectos'
import Tablero from './components/Tablero'


function App() {

  return (
    <div>
      
        <BrowserRouter>
          <UserContextProvider>
            <Routes>
              <Route path="/" element={<Registro />} />
              <Route path="/tareas" element={<Tarea />} />
              <Route path="/ingreso" element={<Ingreso />} />
              <Route path="/proyectos" element={<Proyectos />} />
              <Route path="/proyectos/:id" element={<Tablero />} />
            </Routes>
          </UserContextProvider>
        </BrowserRouter>
    </div>

  )
}

export default App
