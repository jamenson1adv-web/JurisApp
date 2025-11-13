import React, { useState } from "react";

function AcompanhamentoOAB() {
  const [oab, setOab] = useState("");
  const [resultados, setResultados] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const buscar = async () => {
    if (!oab.trim()) {
      setErro("Digite o número completo da OAB (ex: 16814/PB).");
      return;
    }

    setErro("");
    setCarregando(true);
    setResultados([]);

    try {
      const query = encodeURIComponent(oab);
      const resultadosTotais = [];

      // --- Consulta no CNJ/PJe ---
      const urlPJe = `https://pje-consulta-api.cnj.jus.br/api/publico/consultar-processos?oab=${query}`;
      const respPJe = await fetch(urlPJe);
      if (respPJe.ok) {
        const dadosPJe = await respPJe.json();
        if (dadosPJe && dadosPJe.length > 0) {
          dadosPJe.forEach((p) => {
            resultadosTotais.push({
              tribunal: "PJe/CNJ",
              numero: p.numeroProcesso,
              partes: p.partes || "—",
              movimentacao: p.ultimaMovimentacao || "—",
              data: p.dataUltimaMovimentacao || "—",
              link: p.linkConsulta || "https://pje-consulta-api.cnj.jus.br",
            });
          });
        }
      }

      // --- Consulta no Eproc (exemplo TRF5/PB) ---
      const urlEproc = `https://eproc.trf5.jus.br/eprocV2_consulta_publica/?secao=PB&tipo_consulta=OAB&texto=${query}`;
      resultadosTotais.push({
        tribunal: "Eproc TRF5/PB",
        numero: "Consulta direta",
        partes: "Abrirá no site oficial",
        movimentacao: "Clique abaixo",
        data: "—",
        link: urlEproc,
      });

      // --- Exemplo Projudi (PB) ---
      const urlProjudi = `https://projudi.tjpb.jus.br/projudi/externo_controlador.php?acao=advogado_pesquisa&numOAB=${query}`;
      resultadosTotais.push({
        tribunal: "Projudi TJPB",
        numero: "Consulta direta",
        partes: "Abrirá no site do tribunal",
        movimentacao: "Clique abaixo",
        data: "—",
        link: urlProjudi,
      });

      if (resultadosTotais.length > 0) {
        setResultados(resultadosTotais);
      } else {
        setErro("Nenhum processo encontrado para esta OAB.");
      }
    } catch (e) {
      console.error(e);
      setErro("Erro ao buscar dados. Alguns tribunais podem não responder.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>📑 Acompanhamento de Processos por OAB</h1>
      <p>Digite o número completo da OAB para listar processos, intimações e decisões.</p>

      <input
        type="text"
        placeholder="Ex: 16814/PB"
        value={oab}
        onChange={(e) => setOab(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={buscar}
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
        {carregando ? "Buscando..." : "Buscar Processos"}
      </button>

      {erro && <p style={{ color: "red", marginTop: "10px" }}>{erro}</p>}

      <div style={{ marginTop: "30px" }}>
        {resultados.map((item, i) => (
          <div
            key={i}
            style={{
              background: "#f8f9fa",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.tribunal}</h3>
            <p><strong>Número:</strong> {item.numero}</p>
            <p><strong>Partes:</strong> {item.partes}</p>
            <p><strong>Última movimentação:</strong> {item.movimentacao}</p>
            <p><strong>Data:</strong> {item.data}</p>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#0d6efd",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Acessar site do tribunal 🔗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AcompanhamentoOAB;
