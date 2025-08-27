import { Routes , Route} from 'react-router-dom'
import HomePage from './pages/HomePage'
import './App.css'
import RegistrarCuenta from './pages/RegistrarCuenta'


function App() {
 

  return (

    <Routes>
      {/*Ruata principal(/)*/}
      {/* Ruta principal (/) para la página de inicio */}
      <Route path='/' element={<HomePage/>}/>

      {/* Nueva ruta para la página de registro de cuenta */}
      <Route path='/registrar-cuenta' element={<RegistrarCuenta />} />
     
    </Routes>
  )
}

export default App
