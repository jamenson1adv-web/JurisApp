// src/admin/AuditDashboard.js
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// ⚙️ Configuração Firebase
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_AUTH_DOMAIN_AQUI",
  projectId: "SEU_PROJECT_ID_AQUI",
  storageBucket: "SEU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID_AQUI",
  appId: "SEU_APP_ID_AQUI",
};

// 🔥 Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const AuditDashboard = () => {
  const navigate = useNavigate();
  const [totalTeses, setTotalTeses] = useState(0);

  // 📊 Carrega o número total de teses
  useEffect(() => {
    const carregarContagemTeses = async () => {
      try {
        const snapshot = await getDocs(collection(db, "tesesGeradas"));
        setTotalTeses(snapshot.size);
      } catch (error) {
        console.error("Erro ao contar teses:", error);
      }
    };
    carregarContagemTeses();
  }, []);

  return (
    <motion.div
      className="p-6 bg-gray-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
          ⚖️ Painel Administrativo — JurisApp
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 📚 Histórico de Teses */}
          <div
            onClick={() => navigate("/admin/teses")}
            className="cursor-pointer bg-indigo-100 hover:bg-indigo-200 transition rounded-2xl shadow p-6 text-center"
          >
            <h2 className="text-xl font-semibold text-indigo-700">
              📚 Histórico de Teses
            </h2>
            <p className="text-gray-600 mt-2">
              Consulte todas as teses jurídicas geradas, com filtros por tema e data.
            </p>
            <p className="text-sm text-gray-700 mt-3 font-medium">
              Total de Teses:{" "}
              <span className="text-indigo-700">{totalTeses}</span>
            </p>
          </div>

          {/* 🧾 Auditoria de Pesquisas */}
          <div
            onClick={() => navigate("/admin/logins")}
            className="cursor-pointer bg-blue-100 hover:bg-blue-200 transition rounded-2xl shadow p-6 text-center"
          >
            <h2 className="text-xl font-semibold text-blue-700">
              🧾 Auditoria de Pesquisas
            </h2>
            <p className="text-gray-600 mt-2">
              Veja o histórico completo de acessos e buscas realizadas.
            </p>
          </div>

          {/* 📊 Estatísticas Gerais */}
          <div
            onClick={() => navigate("/admin/dashboard")}
            className="cursor-pointer bg-green-100 hover:bg-green-200 transition rounded-2xl shadow p-6 text-center"
          >
            <h2 className="text-xl font-semibold text-green-700">
              📊 Estatísticas Gerais
            </h2>
            <p className="text-gray-600 mt-2">
              Acompanhe os temas mais pesquisados e a evolução do sistema.
            </p>
          </div>
        </div>

        {/* Rodapé */}
        <footer className="text-center text-gray-400 text-xs mt-10">
          JurisApp © {new Date().getFullYear()} — Desenvolvido por{" "}
          <span className="text-indigo-600 font-semibold">Jamenson da Silva</span>
        </footer>
      </div>
    </motion.div>
  );
};

export default AuditDashboard;
