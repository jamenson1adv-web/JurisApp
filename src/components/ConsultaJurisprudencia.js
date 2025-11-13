// ====== src/components/ConsultaJurisprudencia.js ======
import React, { useState } from "react";
import "../index.css";

export default function ConsultaJurisprudencia() {
  const [termo, setTermo] = useState("");
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleBuscar = async (e) => {
    e.preventDefault();
    setErro("");
    setResultado(null);
    setCarregando(true);

    try {
      const resp = await fetch(
        `http://localhost:3001/api/jurisprudencia?termo=${encodeURIComponent(
          termo
        )}`
      );
      if (!resp.ok) throw new Error("Erro ao buscar jurisprudência.");
      const data = await resp.json();
      setResultado(data);

      // 💾 Salva no localStorage para uso automático no Gerar Petição
      localStorage.setItem("ultimaJurisprudencia", data.resultado || termo);
    } catch (err) {
      setErro("Erro ao consultar jurisprudência.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>📚 Consulta de Jurisprudência</h2>

      <form onSubmit={handleBuscar}>
        <input
          type="text"
          placeholder="Digite o termo (ex: prescrição intercorrente)"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          required
        />
        <button type="submit">Buscar</button>
      </form>

      {carregando && <p>Buscando...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {resultado && (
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
          <p>
            <strong>Resultado:</strong> {resultado.resultado || "Não especificado"}
          </p>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <a href="/dashboard">⬅️ Voltar</a>
      </div>
    </div>
  );
}
