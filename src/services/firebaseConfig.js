// Importa as bibliotecas necessárias do Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️ ATENÇÃO:
// Substitua os valores abaixo pelos dados do seu projeto Firebase
// (você pega no site https://console.firebase.google.com)

const firebaseConfig = {
  apiKey: "AIzaSyD2N074ofpVrtBhHAS7TsMEqHDq64KMeyc",
  authDomain: "jurisapp-71c1b.firebaseapp.com",
  projectId: "jurisapp-71c1b",
  storageBucket: "jurisapp-71c1b.firebasestorage.app",
  messagingSenderId: "16175990903",
  appId: "1:16175990903:web:25a7c52496d2664d5bde72",
  measurementId: "G-M8LC3QKEZF"
};

// Inicializa o app
const app = initializeApp(firebaseConfig);

// Exporta para o resto do JurisApp poder usar
export const auth = getAuth(app);
export const db = getFirestore(app);
