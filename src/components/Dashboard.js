// ====== src/components/Dashboard.js ======
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const usuario = localStorage.getItem("usuario");
  const [modoEscuro, setModoEscuro] = useState(false);

  // Alternar tema (claro/escuro)
  const alternarTema = () => {
    const novoModo = !modoEscuro;
    setModoEscuro(novoModo);
    document.body.classList.toggle("dark", novoModo);
    localStorage.setItem("tema", novoModo ? "dark" : "light");
  };

  // Carregar tema salvo
  useEffect(() => {
    const temaSalvo = localStorage.getItem("tema");
    if (temaSalvo === "dark") {
      setModoEscuro(true);
      document.body.classList.add("dark");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>⚖️ JurisApp v6.0</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={alternarTema} className="theme-toggle">
            {modoEscuro ? "☀️ Claro" : "🌙 Noturno"}
          </button>
          <button onClick={handleLogout} className="logout-button">
            Sair
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <h2>Bem-vindo(a), {usuario || "Usuário"}!</h2>
        <p>
          Este é o painel principal do <strong>JurisApp</strong> — seu ambiente jurídico
          moderno, inteligente e integrado.
        </p>

        <div className="dashboard-actions">
          <button onClick={() => navigate("/consulta")}>
            📚 Consultar Jurisprudência
          </button>
          <button onClick={() => navigate("/oab")}>
            🏛️ Serviços da OAB
          </button>
          <button onClick={() => navigate("/teses")}>
            🧠 Teses Prevalecentes
          </button>
          <button onClick={() => navigate("/peticao")}>
            📄 Gerar Petição
          </button>
        </div>
      </main>

      <footer className="dashboard-footer" style={{ marginTop: "20px" }}>
        <p>
          © {new Date().getFullYear()} JurisApp — Desenvolvido por Jamenson da Silva ⚖️
        </p>
      </footer>
    </div>
  );
}
