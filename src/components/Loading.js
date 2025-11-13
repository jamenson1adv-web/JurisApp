// ===============================
// JurisApp v5.0 — Tela de Carregamento e Verificação do Servidor
// ===============================
import React, { useEffect, useState } from "react";
import API_URL from "../api";

function Loading() {
  const [status, setStatus] = useState("Carregando JurisApp v5.0 ⚖️...");

  useEffect(() => {
    const testarServidor = async () => {
      try {
        const resposta = await fetch(`${API_URL}/status`);
        if (resposta.ok) {
          setStatus("✅ Servidor conectado! Redirecionando...");
          setTimeout(() => (window.location.href = "/login"), 1500);
        } else {
          setStatus("⚠️ Servidor respondeu incorretamente.");
        }
      } catch (erro) {
        setStatus("❌ Não foi possível conectar ao servidor local.");
        console.error("Erro ao conectar ao servidor:", erro);
      }
    };
    testarServidor();
  }, []);

  return (
    <div style={{
      textAlign: "center",
      marginTop: "20%",
      fontFamily: "Segoe UI, sans-serif",
      color: "#1a237e"
    }}>
      <h2>{status}</h2>
      <p style={{ color: "#555" }}>
        Verificando servidor em <b>{API_URL}</b>
      </p>
    </div>
  );
}

export default Loading;
