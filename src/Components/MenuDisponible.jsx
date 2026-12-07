import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function MenuDisponible({ elegido, alElegir }) {
  const [platos, setPlatos] = useState([])
  const [aviso, setAviso] = useState('Cargando menú…')

  useEffect(() => {
    let activo = true
    async function cargar() {
      try {
        const resultado = await getDocs(collection(db, 'menu_dia'))
        const disponibles = resultado.docs.map(doc => ({ ...doc.data(), id: doc.id }))
          .filter(item => item.disponible === true)
        if (activo) {
          setPlatos(disponibles)
          setAviso(disponibles.length ? '' : 'Hoy no hay platos disponibles.')
        }
      } catch {
        if (activo) setAviso('No se pudo cargar el menú. Revisa la conexión y recarga la página.')
      }
    }
    cargar()
    return () => { activo = false }
  }, [])

  return (
    <section>
      <h2>Menú disponible</h2>
      <p>Elige el plato que vas a recoger en caja.</p>
      <p role="status">{aviso}</p>
      {platos.map(item => (
        <button className="plato" key={item.id} aria-pressed={elegido?.id === item.id}
          onClick={() => alElegir(item)}>
          <span>{item.plato}</span><strong>${item.precio.toLocaleString('es-CO')}</strong>
        </button>
      ))}
    </section>
  )
}
