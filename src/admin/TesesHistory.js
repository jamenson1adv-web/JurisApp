// src/admin/TesesHistory.js
import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import { motion } from "framer-motion";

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

const TesesHistory = () => {
  const [teses, setTeses] = useState([]);
  const [temaFiltro, setTemaFiltro] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [loading, setLoading] = useState(false);

  const carregarTeses = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "tesesGeradas"), orderBy("dataGeracao", "desc"));
      const snapshot = await getDocs(q);

      let lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      if (temaFiltro.trim()) {
        lista = lista.filter((t) =>
          t.tema.toLowerCase().includes(temaFiltro.toLowerCase())
        );
      }

      if (dataInicio && dataFim) {
        const inicio = new Date(dataInicio);
        const fim = new Date(dataFim);
        lista = lista.filter(
          (t) =>
            t.dataGeracao?.toDate() >= inicio &&
            t.dataGeracao?.toDate() <= fim
        );
      }

      setTeses(lista);
    } catch (error) {
      console.error("Erro ao carregar histórico de teses:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    carregarTeses();
  }, []);

  return (
    <motion.div
      className="p-6 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-indigo-700 mb-4 text-center">
          📚 Histórico de Teses Geradas — JurisApp
        </h1>

        {/* FILTROS */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <input
            type="text"
            value={temaFiltro}
            onChange={(e) => setTemaFiltro(e.target.value)}
            placeholder="Filtrar por tema..."
            className="border border-gray-300 rounded px-3 py-2 w-64"
          />
          <input
            type="date"
            value={dataInicio}
            onChange={(e) => setDataInicio(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="date"
            value={dataFim}
            onChange={(e) => setDataFim(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <button
            onClick={carregarTeses}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            🔍 Buscar
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Carregando histórico...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="p-3 text-left">Tema</th>
                  <th className="p-3 text-left">Resumo da Tese</th>
                  <th className="p-3 text-left">Data</th>
                  <th className="p-3 text-left">Ementas</th>
                </tr>
              </thead>
              <tbody>
                {teses.length ? (
                  teses.map((tese) => (
                    <tr
                      key={tese.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="p-3 font-semibold text-indigo-700">
                        {tese.tema}
                      </td>
                      <td className="p-3 text-gray-700">{tese.tese}</td>
                      <td className="p-3 text-gray-600">
                        {tese.dataGeracao
                          ? tese.dataGeracao.toDate().toLocaleString("pt-BR")
                          : "—"}
                      </td>
                      <td className="p-3 text-center text-gray-600">
                        {tese.totalEmentas || 0}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-gray-500 py-6 italic">
                      Nenhuma tese encontrada para os filtros aplicados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TesesHistory;
