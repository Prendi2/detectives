// Configuración de la nube (proyecto Firebase "detectives-verdad", plan Spark).
// Estos valores son públicos por diseño; los datos los protege firestore.rules.
// Para volver al modo local (sin nube): const FIREBASE_CONFIG = null;
// Para probar sin Firebase en un solo navegador: const FIREBASE_CONFIG = { simulada: true };
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCxgp1s31TkgxCI6abSOobRgFQrPl3MR-A",
  authDomain: "detectives-verdad.firebaseapp.com",
  projectId: "detectives-verdad",
  storageBucket: "detectives-verdad.firebasestorage.app",
  messagingSenderId: "1072048690634",
  appId: "1:1072048690634:web:6d97d189cbcc7a89e4ab33"
};
