import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { motion } from "framer-motion";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../services/firebaseConfig";

const data = [
  { day: "Seg", consultas: 12 },
  { day: "Ter", consultas: 18 },
  { day: "Qua", consultas: 10 },
  { day: "Qui", consultas: 20 },
  { day: "Sex", consultas: 14 },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [historico, setHistorico] = useState([]);

  // Saudação dinâmica
  const horaAtual = new Date().getHours();
  let saudacao;
  if (horaAtual < 12) saudacao = "Bom dia";
  else if (horaAtual < 18) saudacao = "Boa tarde";
  else saudacao = "Boa noite";

  const nomeUsuario = user?.email ? user.email.split("@")[0] : "Usuário";

  // Último login
  const ultimoLogin = user?.metadata?.lastSignInTime
    ? new Date(user.metadata.lastSignInTime).toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Data não disponível";

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      alert("Você saiu do sistema.");
      navigate("/login");
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  };

  // Busca histórico de logins do Firestore
  useEffect(() => {
    const buscarHistorico = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, "loginHistory"),
          where("email", "==", user.email),
          orderBy("dataHora", "desc"),
          limit(5)
        );
        const querySnapshot = await getDocs(q);
        const registros = querySnapshot.docs.map((doc) => doc.data());
        setHistorico(registros);
      } catch (error) {
        console.error("Erro ao carregar histórico:", error);
      }
    };

    buscarHistorico();
  }, [user]);

  return (
    <motion.div
      className="p-6 bg-white rounded-2xl shadow-md"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Cabeçalho */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            color: "#1e3a8a",
            fontSize: "1.5rem",
            fontWeight: "bold",
          }}
        >
          Painel Administrativo - JurisApp
        </h2>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Sair
        </button>
      </div>

      {/* Saudação e último acesso */}
      <div
        style={{
          backgroundColor: "#eef2ff",
          borderLeft: "4px solid #4338ca",
          padding: "12px 20px",
          borderRadius: "8px",
          marginBottom: "24px",
        }}
      >
        <p style={{ color: "#1e3a8a", fontSize: "1.1rem", fontWeight: "500" }}>
          {saudacao}, <strong>{nomeUsuario}</strong>!<br />
          Espero que esteja bem.<br />
          Seja bem-vindo ao JurisApp.
        </p>
        <p
          style={{
            color: "#4338ca",
            fontSize: "0.95rem",
            marginTop: "8px",
          }}
        >
          Último acesso: <strong>{ultimoLogin}</strong>
        </p>
      </div>

      {/* Histórico de Logins */}
      <div
        style={{
          marginBottom: "24px",
          backgroundColor: "#f8fafc",
          borderRadius: "8px",
          padding: "16px",
          border: "1px solid #e2e8f0",
        }}
      >
        <h3 style={{ color: "#1e40af", marginBottom: "10px" }}>
          Últimos acessos registrados
        </h3>
        {historico.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {historico.map((item, index) => (
              <li
                key={index}
                style={{
                  borderBottom: "1px solid #cbd5e1",
                  padding: "6px 0",
                  color: "#1e293b",
                }}
              >
                {item.dataHora}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: "#64748b" }}>Nenhum histórico encontrado.</p>
        )}

        {/* Novo botão */}
        <button
          onClick={() => navigate("/admin/logins")}
          style={{
            marginTop: "10px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Ver todos os logins →
        </button>
      </div>

      {/* Gráfico */}
      <h3
        style={{
          color: "#1e40af",
          fontSize: "1.25rem",
          marginBottom: "16px",
        }}
      >
        Estatísticas de Consultas
      </h3>
      <LineChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="consultas" stroke="#6366f1" strokeWidth={2} />
      </LineChart>
    </motion.div>
  );
};

export default Dashboard;
