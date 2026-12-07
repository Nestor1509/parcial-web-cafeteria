const base = 'http://127.0.0.1:8080/v1/projects/demo-cafeteria/databases/(default)/documents/menu_dia'
const platos = [
  ['pollo', 'Bandeja con pollo a la plancha', 14000, true],
  ['lentejas', 'Lentejas con arroz', 10000, true],
  ['pescado', 'Filete de pescado', 16000, true],
  ['sopa', 'Sopa de verduras', 9000, false],
]
for (const [id, plato, precio, disponible] of platos) {
  const res = await fetch(base + '?documentId=' + id, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: {
      plato: { stringValue: plato }, precio: { integerValue: String(precio) },
      disponible: { booleanValue: disponible },
    } }),
  })
  if (!res.ok && res.status !== 409) throw new Error(await res.text())
}
console.log('Menú local preparado.')
