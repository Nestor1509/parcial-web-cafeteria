import { initializeApp } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'

const proyecto = import.meta.env.VITE_FIREBASE_PROJECT_ID
const enHosting = /\.(web\.app|firebaseapp\.com)$/.test(window.location.hostname)
let config = {
  projectId: proyecto || 'demo-cafeteria',
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-key',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'demo-app',
}

if (!proyecto && enHosting) {
  const respuesta = await fetch('/__/firebase/init.json')
  if (!respuesta.ok) throw new Error('No se pudo leer la configuración de Firebase Hosting.')
  config = await respuesta.json()
}

export const db = getFirestore(initializeApp(config))
if (!proyecto && !enHosting) connectFirestoreEmulator(db, '127.0.0.1', 8080)
