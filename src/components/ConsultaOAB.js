import React, { useState } from "react";
import "../index.css";

export default function ConsultaOAB() {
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
      const resp = await fetch(`http://localhost:3001/api/oab/${numero}`);
      if (!resp.ok) throw new Error("Erro ao consultar OAB.");
      const data = await resp.json();
      setDados(data);
    } catch (err) {
      setErro("Erro ao buscar advogado.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>🏛️ Consulta por OAB</h2>

      <form onSubmit={handleBuscar}>
        <input
          type="text"
          placeholder="Ex: 16814/PB"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          required
        />
        <button type="submit">Buscar</button>
      </form>

      {carregando && <p>Buscando informações...</p>}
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
          <p><strong>Nome:</strong> {dados.nome}</p>
          <p><strong>Inscrição:</strong> {dados.inscricao}</p>
          <p><strong>Situação:</strong> {dados.situacao}</p>
          <p><strong>UF:</strong> {dados.uf}</p>
          <p><strong>E-mail:</strong> {dados.email}</p>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <a href="/dashboard">⬅️ Voltar</a>
      </div>
    </div>
  );
}
