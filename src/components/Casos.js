/* ===================================================
   ⚖️ JurisApp v5.0 - Módulo de Casos e Processos
   Cadastro e acompanhamento de processos jurídicos
   =================================================== */

import React, { useState, useEffect } from "react";
import { salvarDados, carregarDados } from "../services/storage";

export default function Casos() {
  const [senha, setSenha] = useState("");
  const [numero, setNumero] = useState("");
  const [partes, setPartes] = useState("");
  const [status, setStatus] = useState("Em andamento");
  const [observacoes, setObservacoes] = useState("");
  const [casos, setCasos] = useState([]);

  // Carrega os dados ao iniciar
  useEffect(() => {
    const senhaInicial = prompt("Digite sua senha para acessar os casos:");
    if (senhaInicial) {
      setSenha(senhaInicial);
      const dados = carregarDados("casos_jurisapp", senhaInicial);
      if (dados) setCasos(dados);
    }
  }, []);

  // Salva automaticamente quando algo muda
  useEffect(() => {
    if (senha) {
      salvarDados("casos_jurisapp", casos, senha);
    }
  }, [casos, senha]);

  const adicionar = () => {
    if (!numero.trim() || !partes.trim()) {
      alert("Preencha o número do processo e as partes.");
      return;
    }

    const novo = {
      numero,
      partes,
      status,
      observacoes,
      dataCadastro: new Date().toLocaleDateString("pt-BR"),
    };

    setCasos([...casos, novo]);
    setNumero("");
    setPartes("");
    setStatus("Em andamento");
    setObservacoes("");
  };

  const excluir = (index) => {
    if (window.confirm("Deseja realmente excluir este processo?")) {
      const novos = casos.filter((_, i) => i !== index);
      setCasos(novos);
    }
  };

  const alterarStatus = (index, novoStatus) => {
    const novos = [...casos];
    novos[index].status = novoStatus;
    setCasos(novos);
  };

  return (
    <div>
      <h2>⚖️ Gerenciamento de Casos e Processos</h2>
      <p>Cadastre seus processos e acompanhe as movimentações.</p>

      <div className="card">
        <label>Número do processo:</label>
        <input
          type="text"
          placeholder="Ex: 0800123-17.2019.4.05.8300"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        <label>Partes:</label>
        <input
          type="text"
          placeholder="Autor, Réu..."
          value={partes}
          onChange={(e) => setPartes(e.target.value)}
        />

        <label>Status:</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Em andamento</option>
          <option>Sentenciado</option>
          <option>Arquivado</option>
          <option>Recursal</option>
        </select>

        <label>Observações:</label>
        <textarea
          placeholder="Anotações ou movimentações relevantes..."
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
          style={{ width: "100%", height: "100px" }}
        />

        <button onClick={adicionar} style={{ marginTop: "10px" }}>
          Adicionar Processo
        </button>
      </div>

      {casos.length === 0 && (
        <p style={{ marginTop: "15px" }}>Nenhum processo cadastrado.</p>
      )}

      {casos.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>📁 Processos Cadastrados</h3>
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Partes</th>
                <th>Status</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {casos.map((c, i) => (
                <tr key={i}>
                  <td>{c.numero}</td>
                  <td>{c.partes}</td>
                  <td>
                    <select
                      value={c.status}
                      onChange={(e) => alterarStatus(i, e.target.value)}
                    >
                      <option>Em andamento</option>
                      <option>Sentenciado</option>
                      <option>Arquivado</option>
                      <option>Recursal</option>
                    </select>
                  </td>
                  <td>{c.dataCadastro}</td>
                  <td>
                    <button
                      onClick={() => excluir(i)}
                      style={{ backgroundColor: "#d9534f" }}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
