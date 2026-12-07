# Cafetería universitaria

Proyecto Vite con React y JavaScript. Sitio público: https://parcial-web-ba6ac.web.app/. El sitio usa la base de datos de Firestore del proyecto parcial-web-ba6ac. En este equipo, npm run dev también usa ese proyecto mediante .env.local.

## Probar con el emulador

Para usar el emulador, aparta temporalmente .env.local y reinicia Vite. Con Node.js, Java 21 y Firebase CLI instalados, abre dos terminales en esta carpeta.

1. En la primera ejecuta `firebase emulators:start --only firestore --project demo-cafeteria`.
2. En la segunda ejecuta `npm install`, `node scripts/menu-local.mjs` y `npm run dev`.
3. Abre la dirección que muestre Vite. El menú de ejemplo contiene cuatro platos, tres disponibles. Los pedidos se guardan en el emulador durante la sesión.
