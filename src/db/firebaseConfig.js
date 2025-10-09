import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCwn-wFYQmBCrU8nhaZ7aY2TgSP9t0700Y",
  authDomain: "App-Controle-de-Estoque-3c0d2.firebaseapp.com",
  projectId: "App-Controle-de-Estoque-3c0d2",
  storageBucket: "App-Controle-de-Estoque-3c0d2.appspot.com",
  messagingSenderId: "14214222819",
  appId: "1:14214222819:web:ce6c0d3ea7280ab1bfc6d6"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app); // banco de dados
export const auth = getAuth(app);    // autenticação
