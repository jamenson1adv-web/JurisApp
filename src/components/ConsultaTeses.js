// ====== src/components/ConsultaTeses.js ======
import React, { useState } from "react";
import "../index.css";

export default function ConsultaTeses() {
  const [numero, setNumero] = useState("");
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleBuscar = async (e) => {
    e.preventDefault();
    setErro("");
    setDados(null);
    setCarregando(true);

    try {
      const resp = await fetch(`http://localhost:3001/api/teses/${numero}`);
      if (!resp.ok) throw new Error("Erro ao buscar tese.");
      const data = await resp.json();
      setDados(data);

      // 💾 Salva no localStorage para uso automático no Gerar Petição
      localStorage.setItem("ultimaTese", `${data.tema} — ${data.tese}`);
    } catch (err) {
      setErro("Erro ao consultar tese prevalecente.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>🧠 Teses Prevalecentes</h2>

      <form onSubmit={handleBuscar}>
        <input
          type="text"
          placeholder="Ex: 123 ou 987"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          required
        />
        <button type="submit">Consultar</button>
      </form>

      {carregando && <p>Buscando tese...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {dados && (
        <div
          style={{
            background: "#f9f9f9",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "20px",
            border: "1px solid #ddd",
            textAlign: "left",
          }}
        >
          <p><strong>Tribunal:</strong> {dados.tribunal}</p>
          <p><strong>Tema:</strong> {dados.tema}</p>
          <p><strong>Assunto:</strong> {dados.assunto}</p>
          <p><strong>Tese:</strong> {dados.tese}</p>
          <p><strong>Fundamento:</strong> {dados.fundamento}</p>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <a href="/dashboard">⬅️ Voltar</a>
      </div>
    </div>
  );
}
