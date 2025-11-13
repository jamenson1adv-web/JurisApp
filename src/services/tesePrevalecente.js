// src/services/tesePrevalente.js
/**
 * Módulo de análise de ementas e geração da tese prevalecente.
 * Agora grava automaticamente cada tese gerada no Firestore (coleção 'tesesGeradas').
 */

import { getFirestore, collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import natural from "natural"; // NLP para análise textual

// ⚙️ Configuração Firebase
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_AUTH_DOMAIN_AQUI",
  projectId: "SEU_PROJECT_ID_AQUI",
  storageBucket: "SEU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID_AQUI",
  appId: "SEU_APP_ID_AQUI",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/**
 * 🔹 Extrai termos-chave das ementas (remove palavras comuns).
 */
const extrairTermosChave = (texto) => {
  const tokenizer = new natural.WordTokenizer();
  const palavras = tokenizer.tokenize(texto.toLowerCase());
  const stopWords = [
    "de", "a", "o", "da", "do", "e", "em", "por", "com", "para",
    "não", "que", "se", "como", "nos", "das", "dos", "entre", "ser",
  ];
  return palavras.filter((p) => p.length > 3 && !stopWords.includes(p));
};

/**
 * 🔹 Gera e registra a tese prevalecente no Firestore.
 */
export async function gerarTesePrevalente(tema) {
  try {
    const ementasSnapshot = await getDocs(collection(db, "ementas"));
    const ementas = ementasSnapshot.docs
      .map((doc) => doc.data())
      .filter((d) => d.tema && d.tema.toLowerCase().includes(tema.toLowerCase()));

    if (!ementas.length) {
      const msg = "Ainda não há decisões suficientes para consolidar uma tese prevalecente.";
      await registrarTese(tema, msg, [], 0);
      return { tema, tese: msg, prevalencia: [], totalEmentas: 0 };
    }

    const termosTotais = ementas.flatMap((e) => extrairTermosChave(e.textoEmenta || ""));
    const frequencia = termosTotais.reduce((acc, termo) => {
      acc[termo] = (acc[termo] || 0) + 1;
      return acc;
    }, {});
    const termosOrdenados = Object.entries(frequencia).sort((a, b) => b[1] - a[1]);
    const principais = termosOrdenados.slice(0, 10).map(([t]) => t);

    const tese = `A tese predominante sobre "${tema}" destaca termos como: ${principais.join(
      ", "
    )}. A análise indica que a maioria das decisões convergem nesse sentido, 
    ainda que com nuances conforme o tribunal e o caso concreto.`;

    // 🔸 Salva a tese gerada no Firestore
    await registrarTese(tema, tese, principais, ementas.length);

    return { tema, tese, prevalencia: principais, totalEmentas: ementas.length };
  } catch (error) {
    console.error("❌ Erro ao gerar tese prevalecente:", error);
    return { tema, tese: "Erro ao gerar tese prevalecente.", prevalencia: [] };
  }
}

/**
 * 🔸 Registra a tese gerada na coleção 'tesesGeradas'
 */
async function registrarTese(tema, tese, termos, totalEmentas) {
  try {
    await addDoc(collection(db, "tesesGeradas"), {
      tema,
      tese,
      termos,
      totalEmentas,
      dataGeracao: serverTimestamp(),
    });
    console.log(`✅ Tese registrada: ${tema}`);
  } catch (error) {
    console.error("Erro ao salvar tese gerada:", error);
  }
}
