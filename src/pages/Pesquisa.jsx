import React, { useState } from "react";

function Pesquisa() {
  const [aba, setAba] = useState("juris");
  const [entrada, setEntrada] = useState("");
  const [resultados, setResultados] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const pesquisarJuris = async () => {
    if (!entrada.trim()) return setErro("Digite um termo, processo ou tese.");
    setErro("");
    setCarregando(true);
    setResultados([]);

    try {
      let query = encodeURIComponent(entrada);
      let url;

      // Detecta número de processo
      const regexProcesso = /\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}/;
      const regexResp = /(REsp|RE|HC|MS|AREsp|AgRg|RMS)\s*\d+/i;

      if (regexProcesso.test(entrada) || regexResp.test(entrada)) {
        url = `https://infojuris.stj.jus.br/api/jurisprudencia?termo=${query}`;
      } else {
        url = `https://infojuris.stj.jus.br/api/jurisprudencia?termo=${query}&pagina=1`;
      }

      const resposta = await fetch(url);
      const data = await resposta.json();

      if (data && data.resultado?.length > 0) {
        setResultados(data.resultado);
      } else {
        setErro("Nenhum resultado encontrado.");
      }
    } catch (e) {
      console.error(e);
      setErro("Erro ao acessar o STJ.");
    } finally {
      setCarregando(false);
    }
  };

  const pesquisarOAB = async () => {
    if (!entrada.trim()) return setErro("Digite nome ou número de OAB.");
    setErro("");
    setCarregando(true);
    setResultados([]);

    try {
      const url = `https://www.oab.org.br/servicos/advogados?search=${encodeURIComponent(
        entrada
      )}`;
      setResultados([
        {
          nome: entrada,
          link: url,
          msg: "Clique abaixo para abrir os dados oficiais na OAB.",
        },
      ]);
    } catch {
      setErro("Erro ao consultar a OAB.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>⚖️ Painel de Pesquisa Jurídica</h1>

      <div style={{ display: "flex", marginBottom: "20px", gap: "10px" }}>
        <button
          onClick={() => setAba("juris")}
          style={{
            flex: 1,
            padding: "10px",
            background: aba === "juris" ? "#0d6efd" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Jurisprudência / Processo
        </button>
        <button
          onClick={() => setAba("oab")}
          style={{
            flex: 1,
            padding: "10px",
            background: aba === "oab" ? "#0d6efd" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Advogado (OAB)
        </button>
      </div>

      <input
        type="text"
        placeholder={
          aba === "juris"
            ? "Digite tese ou número de processo (ex: REsp 1340553)"
            : "Digite número ou nome do advogado"
        }
        value={entrada}
        onChange={(e) => setEntrada(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={aba === "juris" ? pesquisarJuris : pesquisarOAB}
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

      {erro && <p style={{ color: "red", marginTop: "10px" }}>{erro}</p>}

      <div style={{ marginTop: "30px" }}>
        {aba === "juris" &&
          resultados.map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                background: "#f8f9fa",
                padding: "15px",
                borderRadius: "8px",
              }}
            >
              <h3>{item.titulo || "Decisão"}</h3>
              <p>
                <strong>Relator:</strong> {item.relator || "Não informado"}
              </p>
              <p>
                <strong>Órgão julgador:</strong>{" "}
                {item.orgao_julgador || "Não informado"}
              </p>
              <p>
                <strong>Ementa:</strong> {item.ementa || "Não disponível."}
              </p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#0d6efd", fontWeight: "bold" }}
                >
                  Acessar decisão 🔗
                </a>
              )}
            </div>
          ))}

        {aba === "oab" &&
          resultados.map((item, index) => (
            <div
              key={index}
              style={{
                background: "#f8f9fa",
                padding: "20px",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              <h3>{item.nome}</h3>
              <p>{item.msg}</p>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0d6efd", fontWeight: "bold" }}
              >
                Abrir consulta na OAB 🔗
              </a>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Pesquisa;
