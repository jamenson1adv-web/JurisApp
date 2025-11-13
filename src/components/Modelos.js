/* ===================================================
   ⚖️ JurisApp v5.0 - Gerador de Modelos Jurídicos
   Criação, salvamento e edição de documentos padrão
   =================================================== */

import React, { useState, useEffect } from "react";
import { salvarDados, carregarDados } from "../services/storage";

export default function Modelos() {
  const [senha, setSenha] = useState("");
  const [tipo, setTipo] = useState("peticao");
  const [conteudo, setConteudo] = useState("");
  const [resultado, setResultado] = useState("");

  useEffect(() => {
    const senhaInicial = prompt("Digite sua senha para acessar seus modelos:");
    if (senhaInicial) {
      setSenha(senhaInicial);
      const dados = carregarDados("modelos_jurisapp", senhaInicial);
      if (dados) setConteudo(dados.conteudo || "");
    }
  }, []);

  useEffect(() => {
    if (senha) {
      salvarDados("modelos_jurisapp", { conteudo }, senha);
    }
  }, [conteudo, senha]);

  const gerarModelo = () => {
    if (!conteudo.trim()) {
      alert("Digite o conteúdo principal da peça.");
      return;
    }

    let modelo = "";

    switch (tipo) {
      case "peticao":
        modelo = `Excelentíssimo(a) Senhor(a) Doutor(a) Juiz(a) de Direito,\n\n${conteudo}\n\nTermos em que,\nPede deferimento.\n\n[Assinatura do Advogado]\nOAB/UF: _________`;
        break;

      case "recurso":
        modelo = `Ilustríssimo(a) Senhor(a) Presidente do Tribunal,\n\n${conteudo}\n\nDiante do exposto,\nRequer o conhecimento e provimento do presente recurso.\n\n[Assinatura do Advogado]\nOAB/UF: _________`;
        break;

      case "oficio":
        modelo = `Ofício nº _______/____\n\n${conteudo}\n\nAtenciosamente,\n[Assinatura]\nCargo/Função: _________`;
        break;

      default:
        modelo = conteudo;
    }

    setResultado(modelo);
  };

  const copiar = () => {
    navigator.clipboard.writeText(resultado);
    alert("📋 Modelo copiado para a área de transferência!");
  };

  const limpar = () => {
    setConteudo("");
    setResultado("");
  };

  return (
    <div>
      <h2>📄 Gerador de Modelos Jurídicos</h2>
      <p>Crie, salve e edite seus modelos personalizados.</p>

      <div className="card">
        <label>Tipo de documento:</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="peticao">Petição inicial</option>
          <option value="recurso">Recurso</option>
          <option value="oficio">Ofício</option>
        </select>

        <textarea
          placeholder="Digite aqui o corpo principal da peça..."
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
          style={{ width: "100%", height: "200px", marginTop: "10px" }}
        />

        <div style={{ marginTop: "10px" }}>
          <button onClick={gerarModelo}>Gerar Modelo</button>
          <button
            onClick={limpar}
            style={{ backgroundColor: "#d9534f", marginLeft: "10px" }}
          >
            Limpar
          </button>
        </div>
      </div>

      {resultado && (
        <div className="card" style={{ marginTop: "20px", whiteSpace: "pre-line" }}>
          <h3>📜 Resultado</h3>
          <p>{resultado}</p>
          <button onClick={copiar} style={{ marginTop: "10px" }}>
            📋 Copiar Texto
          </button>
        </div>
      )}
    </div>
  );
}
