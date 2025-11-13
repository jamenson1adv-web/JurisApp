import React, { useState } from "react";

function Jurisprudencia() {
  const [termo, setTermo] = useState("");
  const [tribunal, setTribunal] = useState("todos");
  const [resultados, setResultados] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const pesquisar = async () => {
    if (!termo.trim()) {
      setErro("Digite um termo para pesquisar.");
      return;
    }

    setErro("");
    setCarregando(true);
    setResultados([]);

    try {
      const consultas = [];

      // --- STJ ---
      if (tribunal === "stj" || tribunal === "todos") {
        const query = encodeURIComponent(termo);
        const urlSTJ = `https://infojuris.stj.jus.br/api/jurisprudencia?termo=${query}&pagina=1`;
        consultas.push(fetch(urlSTJ).then((r) => r.json().then((d) => ({ fonte: "STJ", dados: d.resultado || [] }))));
      }

      // --- STF ---
      if (tribunal === "stf" || tribunal === "todos") {
        const query = encodeURIComponent(termo);
        const urlSTF = `https://jurisprudencia.stf.jus.br/api/search?query=${query}&page=1`;
        consultas.push(fetch(urlSTF).then((r) => r.json().then((d) => ({ fonte: "STF", dados: d.results || [] }))));
      }

      // --- CNJ ---
      if (tribunal === "cnj" || tribunal === "todos") {
        const query = encodeURIComponent(termo);
        const urlCNJ = `https://datajud.cnj.jus.br/api-publica/juris?query=${query}&page=1`;
        consultas.push(fetch(urlCNJ).then((r) => r.json().then((d) => ({ fonte: "CNJ", dados: d.hits || [] }))));
      }

      const respostas = await Promise.allSettled(consultas);

      const dadosCombinados = respostas
        .filter((r) => r.status === "fulfilled")
        .flatMap((r) =>
          r.value.dados.map((item) => ({
            fonte: r.value.fonte,
            titulo: item.titulo || item.tituloAcórdão || "Decisão sem título",
            ementa:
              item.ementa ||
              item.resumo ||
              item.descricao ||
              "Ementa não disponível.",
            link:
              item.link ||
              item.url ||
              item.linkAcórdão ||
              "https://www.stj.jus.br/sites/portalp/Paginas/default.aspx",
            relator: item.relator || item.ministro || "Não informado",
            orgao: item.orgao_julgador || item.orgaoJulgador || "Não informado",
          }))
        );

      if (dadosCombinados.length > 0) {
        setResultados(dadosCombinados);
      } else {
        setErro("Nenhum resultado encontrado.");
      }
    } catch (e) {
      console.error(e);
      setErro("Erro ao acessar as fontes jurídicas.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>🔎 Pesquisa de Jurisprudência Unificada</h1>
      <p>Pesquise jurisprudência diretamente nos tribunais STJ, STF e CNJ.</p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Exemplo: prescrição intercorrente"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={tribunal}
          onChange={(e) => setTribunal(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        >
          <option value="todos">Todos</option>
          <option value="stj">STJ</option>
          <option value="stf">STF</option>
          <option value="cnj">CNJ</option>
        </select>

        <button
          onClick={pesquisar}
          disabled={carregando}
          style={{
            backgroundColor: "#0d6efd",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {carregando ? "Pesquisando..." : "Pesquisar"}
        </button>
      </div>

      {erro && <p style={{ color: "red", marginTop: "10px" }}>{erro}</p>}

      <div style={{ marginTop: "30px" }}>
        {resultados.map((item, index) => (
          <div
            key={index}
            style={{
              marginBottom: "20px",
              background: "#f8f9fa",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>
              {item.titulo}{" "}
              <span style={{ color: "#0d6efd" }}>({item.fonte})</span>
            </h3>
            <p>
              <strong>Relator:</strong> {item.relator}
            </p>
            <p>
              <strong>Órgão julgador:</strong> {item.orgao}
            </p>
            <p style={{ color: "#333", lineHeight: "1.5" }}>
              <strong>Ementa:</strong> {item.ementa}
            </p>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#0d6efd", textDecoration: "none", fontWeight: "bold" }}
            >
              Acessar decisão completa 🔗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jurisprudencia;
