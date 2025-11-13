import React, { useState } from "react";

function App() {
  const [status, setStatus] = useState("Aguardando ação...");
  const [termo, setTermo] = useState("");
  const [tema, setTema] = useState("");
  const [resumo, setResumo] = useState("");
  const [resultados, setResultados] = useState([]);

  // 🔍 Pesquisa jurídica
  const pesquisar = async () => {
    if (!termo.trim()) {
      setStatus("⚠️ Digite um termo para pesquisar.");
      return;
    }
    setStatus("🔎 Pesquisando...");
    try {
      const resp = await fetch(`http://localhost:3001/pesquisa?q=${encodeURIComponent(termo)}`);
      const data = await resp.json();
      if (data.resultados.length > 0) {
        setResultados(data.resultados);
        setStatus(`✅ ${data.resultados.length} resultado(s) encontrado(s).`);
      } else {
        setResultados([]);
        setStatus("⚠️ Nenhum resultado encontrado.");
      }
    } catch (err) {
      setStatus("❌ Erro ao conectar com o servidor.");
      console.error(err);
    }
  };

  // ➕ Cadastrar nova jurisprudência
  const cadastrar = async () => {
    if (!tema.trim() || !resumo.trim()) {
      setStatus("⚠️ Preencha todos os campos para cadastrar.");
      return;
    }
    setStatus("💾 Salvando...");
    try {
      const resp = await fetch("http://localhost:3001/jurisprudencia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema, resumo })
      });
      const data = await resp.json();
      if (data.status === "OK") {
        setStatus("✅ Jurisprudência cadastrada com sucesso!");
        setTema("");
        setResumo("");
      } else {
        setStatus("⚠️ Erro ao salvar.");
      }
    } catch (err) {
      setStatus("❌ Erro ao conectar com o servidor.");
      console.error(err);
    }
  };

  // 🔄 Sincronizar dados simulados
  const sincronizar = async () => {
    setStatus("🔄 Sincronizando...");
    const dados = [{ id: 1, nome: "Petição" }, { id: 2, nome: "Recurso" }];
    try {
      const resp = await fetch("http://localhost:3001/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });
      const res = await resp.json();
      setStatus(`✅ ${res.recebidos} dados sincronizados.`);
    } catch {
      setStatus("❌ Erro ao sincronizar.");
    }
  };

  return (
    <div style={estilos.container}>
      <h1 style={estilos.titulo}>⚖️ JurisApp v6.0</h1>
      <p style={estilos.subtitulo}>Banco local + Pesquisa + Cadastro + Sincronização</p>

      {/* 🔎 Pesquisa */}
      <div style={estilos.boxPesquisa}>
        <input
          style={estilos.input}
          placeholder="Pesquisar jurisprudência (ex: ISS, ICMS...)"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
        />
        <button style={estilos.botao} onClick={pesquisar}>Pesquisar</button>
      </div>

      {/* ➕ Cadastro */}
      <div style={estilos.formulario}>
        <h3>➕ Nova Jurisprudência</h3>
        <input
          style={estilos.input}
          placeholder="Tema"
          value={tema}
          onChange={(e) => setTema(e.target.value)}
        />
        <textarea
          style={estilos.textarea}
          placeholder="Resumo"
          value={resumo}
          onChange={(e) => setResumo(e.target.value)}
        />
        <button style={estilos.botao} onClick={cadastrar}>Salvar</button>
      </div>

      {/* 🔄 Sincronização */}
      <button style={estilos.botaoSync} onClick={sincronizar}>
        🔄 Sincronizar Dados
      </button>

      <p style={estilos.status}>{status}</p>

      {/* 📚 Resultados */}
      <div style={estilos.resultados}>
        {resultados.map((r) => (
          <div key={r.id} style={estilos.card}>
            <strong>{r.tema}</strong>
            <p>{r.resumo}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const estilos = {
  container: { textAlign: "center", marginTop: "8vh", fontFamily: "Segoe UI" },
  titulo: { color: "#1a237e", fontSize: "2rem" },
  subtitulo: { color: "#3949ab", marginBottom: "2rem" },
  input: { padding: "10px", width: "60%", borderRadius: "6px", border: "1px solid #ccc", marginBottom: "10px" },
  textarea: { width: "60%", height: "80px", borderRadius: "6px", border: "1px solid #ccc", padding: "10px", marginBottom: "10px" },
  botao: { padding: "10px 16px", background: "#1a237e", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", margin: "5px" },
  botaoSync: { marginTop: "15px", background: "#283593", color: "#fff", border: "none", borderRadius: "6px", padding: "10px 20px" },
  status: { marginTop: "15px", fontStyle: "italic", color: "#222" },
  resultados: { marginTop: "30px" },
  card: { background: "#f5f5f5", margin: "8px auto", padding: "10px", borderRadius: "6px", width: "60%", textAlign: "left" },
  formulario: { background: "#e8eaf6", padding: "15px", borderRadius: "8px", margin: "20px auto", width: "65%" },
  boxPesquisa: { marginBottom: "20px" }
};

export default App;
