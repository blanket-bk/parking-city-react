import './App.css'

import Navbar from './components/Navbar'
import Home from './components/Home'
import RegistroVehiculo from './components/RegistroVehiculo'
import Confirmacion from './components/Confirmacion'

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <RegistroVehiculo />
      <Confirmacion />
    </div>
  )
}

export default App