import { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function OrdenPedido({ plato }) {
  const [cliente, setCliente] = useState('')
  const [cantidad, setCantidad] = useState('1')
  const [guardando, setGuardando] = useState(false)
  const [aviso, setAviso] = useState('')
  const unidades = Number(cantidad)
  const cantidadValida = Number.isSafeInteger(unidades) && unidades > 0
  const total = plato && cantidadValida ? plato.precio * unidades : 0

  async function confirmar(evento) {
    evento.preventDefault()
    if (guardando || !plato || !cliente.trim() || !cantidadValida) return
    setGuardando(true)
    setAviso('')
    try {
      await addDoc(collection(db, 'pedidos'), {
        platoSeleccionado: plato.plato, precio: plato.precio,
        cliente: cliente.trim(), cantidad: unidades, total,
      })
      setCliente('')
      setCantidad('1')
      setAviso('Pedido confirmado. Recógelo en caja.')
    } catch {
      setAviso('No se pudo guardar el pedido. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section>
      <h2>Tu pedido</h2>
      {plato ? <form onSubmit={confirmar}>
        <p><strong>{plato.plato}</strong></p>
        <label>Nombre del estudiante
          <input required maxLength={120} value={cliente} onChange={e => { setCliente(e.target.value); setAviso('') }} />
        </label>
        <label>Cantidad de almuerzos
          <input type="number" min="1" step="1" required value={cantidad}
            onChange={e => { setCantidad(e.target.value); setAviso('') }} />
        </label>
        <p className="total">Total <strong>${total.toLocaleString('es-CO')}</strong></p>
        <button className="confirmar" disabled={guardando || !cliente.trim() || !cantidadValida}>
          {guardando ? 'Guardando…' : 'Confirmar pedido'}
        </button>
        <p role="status">{aviso}</p>
      </form> : <p>Selecciona un plato del menú.</p>}
    </section>
  )
}

