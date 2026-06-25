/* =========================================================================
   CONFIGURAÇÃO DO FIREBASE  -  Avaliação PDV · Farmácia Luz
   Projeto: avaliacao-farmacia-luz
   ========================================================================= */

const firebaseConfig = {
  apiKey: "AIzaSyAYMCZ0PacEkbRsfkSGCJ8mBMEnvi5WSzQ",
  authDomain: "avaliacao-farmacia-luz.firebaseapp.com",
  databaseURL: "https://avaliacao-farmacia-luz-default-rtdb.firebaseio.com",
  projectId: "avaliacao-farmacia-luz",
  storageBucket: "avaliacao-farmacia-luz.firebasestorage.app",
  messagingSenderId: "950353914302",
  appId: "1:950353914302:web:32d815d978353d7899f1ef",
  measurementId: "G-KCRNYSFPJF"
};

/* Senha simples para abrir o PAINEL (cadastro + dashboard).
   Os clientes NÃO precisam disso — é só para você administrar.
   Troque por uma senha sua. */
const SENHA_PAINEL = "farmacia123";

// ---- Não precisa mexer daqui para baixo ----
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
