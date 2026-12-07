import { useState } from 'react'
import MenuDisponible from './Components/MenuDisponible'
import OrdenPedido from './Components/OrdenPedido'
import './App.css'

export default function App() {
  const [plato, setPlato] = useState(null)
  return (
    <main>
      <header><p>Cafetería universitaria</p><h1>Almuerzos del día</h1></header>
      <div className="columnas">
        <MenuDisponible elegido={plato} alElegir={setPlato} />
        <OrdenPedido key={plato?.id} plato={plato} />
      </div>
    </main>
  )
}
