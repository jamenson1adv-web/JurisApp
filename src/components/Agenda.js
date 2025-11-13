/* ===================================================
   ⚖️ JurisApp v5.0 - Módulo de Agenda Jurídica
   Controle de prazos, compromissos e alertas automáticos
   =================================================== */

import React, { useState, useEffect } from "react";
import { salvarDados, carregarDados } from "../services/storage";

export default function Agenda() {
  const [senha, setSenha] = useState("");
  const [descricao, setDescricao] = useState("");
  const [data, setData] = useState("");
  const [itens, setItens] = useState([]);

  // Carrega dados ao iniciar
  useEffect(() => {
    const senhaInicial = prompt("Digite sua senha para acessar a agenda:");
    if (senhaInicial) {
      setSenha(senhaInicial);
      const dados = carregarDados("agenda_jurisapp", senhaInicial);
      if (dados) setItens(dados);
    }
  }, []);

  // Salva automaticamente ao alterar
  useEffect(() => {
    if (senha && itens.length >= 0) {
      salvarDados("agenda_jurisapp", itens, senha);
    }
  }, [itens, senha]);

  const adicionar = () => {
    if (!descricao || !data) {
      alert("Preencha a descrição e a data.");
      return;
    }
    const novo = { descricao, data, status: "Pendente" };
    setItens([...itens, novo]);
    setDescricao("");
    setData("");
  };

  const concluir = (index) => {
    const novos = [...itens];
    novos[index].status = "Concluído";
    setItens(novos);
  };

  const excluir = (index) => {
    if (window.confirm("Deseja excluir este compromisso?")) {
      const novos = itens.filter((_, i) => i !== index);
      setItens(novos);
    }
  };

  // Alerta visual e sonoro
  useEffect(() => {
    const hoje = new Date().toISOString().slice(0, 10);
    const pendentesHoje = itens.filter(
      (item) => item.data === hoje && item.status === "Pendente"
    );

    if (pendentesHoje.length > 0) {
      alert("📅 Você possui prazos para HOJE!");
      const som = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      );
      som.play();
    }
  }, [itens]);

  return (
    <div>
      <h2>📅 Agenda Jurídica</h2>
      <p>Cadastre e acompanhe prazos e compromissos do dia a dia.</p>

      <div className="card">
        <input
          type="text"
          placeholder="Descrição do compromisso"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />
        <button onClick={adicionar}>Adicionar</button>
      </div>

      {itens.length === 0 && (
        <p style={{ marginTop: "15px" }}>Nenhum compromisso cadastrado.</p>
      )}

      {itens.map((item, i) => (
        <div key={i} className="card">
          <p>
            <strong>{item.descricao}</strong>
          </p>
          <p>📆 {new Date(item.data).toLocaleDateString("pt-BR")}</p>
          <p>Status: {item.status}</p>
          {item.status === "Pendente" && (
            <button onClick={() => concluir(i)}>Concluir</button>
          )}
          <button
            onClick={() => excluir(i)}
            style={{ backgroundColor: "#d9534f", marginLeft: "10px" }}
          >
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}
