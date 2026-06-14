// Importación del Hook useState
import { useState } from 'react'

// Estados para almacenar la información del vehículo 
function RegistroVehiculo() {
  const [placa, setPlaca] = useState('')
  const [propietario, setPropietario] = useState('')
  const [tipo, setTipo] = useState('Automóvil')
  const [vehiculo, setVehiculo] = useState(null)

  // Función para registrar un vehículo
  const registrarVehiculo = (e) => {
    e.preventDefault()

    // Guarda la información registrada por el usuario
    setVehiculo({
     placa,
     propietario,
     tipo
    })
  }

  return (
    <>
    <form onSubmit={registrarVehiculo}>
      <h2>Registro de Vehículos</h2>

      <label>Placa:</label>
      <br />
      <input
        type="text"
        value={placa}
        onChange={(e) => setPlaca(e.target.value)}
      />

      <br /><br />

      <label>Propietario:</label>
      <br />
      <input
        type="text"
        value={propietario}
        onChange={(e) => setPropietario(e.target.value)}
      />

      <br /><br />

      <label>Tipo de vehículo:</label>
      <br />
    <select
      value={tipo}
      onChange={(e) => setTipo(e.target.value)}
    >
      <option>Automóvil</option>
      <option>Moto</option>
      <option>Camioneta</option>
    </select>

      <button type="submit">
        Registrar
      </button>
    </form>

     {vehiculo && (
      <div className="resultado">
        <h3>Vehículo registrado</h3>

        <p>
          <strong>Placa:</strong> {vehiculo.placa}
        </p>

        <p>
          <strong>Propietario:</strong> {vehiculo.propietario}
        </p>

        <p>
          <strong>Tipo:</strong> {vehiculo.tipo}
        </p>
      </div>
    )}
  </>
  )
}

export default RegistroVehiculo