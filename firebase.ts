// Arquivo: firebase.ts
// Responsabilidade: Inicializar o Firebase e exportar as instâncias de autenticação e banco de dados
// Requisito atendido: AUTENTICAÇÃO (Firebase Authentication) e FIRESTORE (Banco de dados em nuvem)

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"; // Para autenticação de usuários (login e cadastro)
import {getFirestore} from "firebase/firestore"; // Para armazenar dados de forma permanente
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDy_v7Xx1TjEh2Zr1IrW_mNabI4xt1mvlQ",
  authDomain: "taskflow-31d2e.firebaseapp.com",
  projectId: "taskflow-31d2e",
  storageBucket: "taskflow-31d2e.firebasestorage.app",
  messagingSenderId: "607894738442",
  appId: "1:607894738442:web:82945bbf3f04d5598eb1f3"
};

// Initialize Firebase - conecta ao projeto no Firebase Console
const app = initializeApp(firebaseConfig);

// exporta 'auth' para ser usado em login.tsx e cadastro.tsx (AUTENTICAÇÃO)
export const auth = getAuth(app);

// exporta 'db' para ser usado em home.tsx e task.tsx (CRUD no Firestore)
export const db = getFirestore(app);
