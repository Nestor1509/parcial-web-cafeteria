# Cafetería universitaria

Proyecto Vite con React y JavaScript. Sitio público: https://parcial-web-ba6ac.web.app/. El sitio usa la base de datos de Firestore del proyecto parcial-web-ba6ac. En este equipo, npm run dev también usa ese proyecto mediante .env.local.

## Probar con el emulador

Para usar el emulador, aparta temporalmente .env.local y reinicia Vite. Con Node.js, Java 21 y Firebase CLI instalados, abre dos terminales en esta carpeta.

1. En la primera ejecuta `firebase emulators:start --only firestore --project demo-cafeteria`.
2. En la segunda ejecuta `npm install`, `node scripts/menu-local.mjs` y `npm run dev`.
3. Abre la dirección que muestre Vite. El menú de ejemplo contiene cuatro platos, tres disponibles. Los pedidos se guardan en el emulador durante la sesión.

## Conectar a un proyecto Firebase

Crea un archivo `.env.local` con los valores de la aplicación web de tu proyecto.

```
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_APP_ID=
```

Habilita Firestore y precarga `menu_dia` con los campos `plato` (cadena), `precio` (número) y `disponible` (booleano). Reinicia Vite. La aplicación necesita permiso de lectura en `menu_dia` y de creación en `pedidos`. El script de precarga solo opera en el emulador local.

