/* ===================================================
   ⚖️ JurisApp v5.0 - Módulo de Jurisprudência
   Pesquisa simulada de precedentes e teses jurídicas
   =================================================== */

import React, { useState } from "react";

export default function Jurisprudencia() {
  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState([]);

  const buscar = () => {
    if (!termo.trim()) {
      alert("Digite um termo ou número de processo para pesquisar.");
      return;
    }

    // Simula resultados locais — pode ser expandido futuramente
    const base = [
      {
        tribunal: "STJ",
        tema: "Tema 1.134/STJ",
        titulo: "Intimação da autoridade administrativa",
        resumo:
          "É necessária a intimação pessoal não apenas do órgão de representação judicial, mas também da autoridade administrativa responsável pela execução da decisão judicial.",
        link: "https://scon.stj.jus.br/",
      },
      {
        tribunal: "STF",
        tema: "Tema 660/STF",
        titulo: "Devido processo e contraditório na execução",
        resumo:
          "Reconhece-se a necessidade de intimação efetiva da parte interessada, garantindo o contraditório em todas as fases do processo.",
        link: "https://jurisprudencia.stf.jus.br/",
      },
      {
        tribunal: "TJSP",
        tema: "Apelação Cível nº 1020302-15.2020.8.26.0100",
        titulo: "Prescrição intercorrente em execução fiscal",
        resumo:
          "O magistrado deve fundamentar a decisão reconhecendo a prescrição intercorrente com base em marcos legais e períodos de suspensão do feito.",
        link: "https://esaj.tjsp.jus.br/",
      },
      {
        tribunal: "TRF5",
        tema: "ApCiv 0800123-17.2019.4.05.8300",
        titulo: "Restituição de indébito tributário",
        resumo:
          "Admite-se a compensação de valores pagos indevidamente após o trânsito em julgado, observados os prazos prescricionais do CTN.",
        link: "https://www.trf5.jus.br/",
      },
    ];

    const filtrados = base.filter(
      (item) =>
        item.tema.toLowerCase().includes(termo.toLowerCase()) ||
        item.titulo.toLowerCase().includes(termo.toLowerCase()) ||
        item.tribunal.toLowerCase().includes(termo.toLowerCase())
    );

    if (filtrados.length === 0) {
      alert("Nenhum resultado encontrado para o termo informado.");
      setResultados([]);
    } else {
      setResultados(filtrados);
    }
  };

  return (
    <div>
      <h2>🔎 Pesquisa de Jurisprudência</h2>
      <p>Pesquise por tema, tribunal ou número de processo.</p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Ex: Tema 1134, prescrição, TRF5..."
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
        />
        <button onClick={buscar}>Pesquisar</button>
      </div>

      {resultados.length > 0 && (
        <div>
          <h3>📚 Resultados encontrados:</h3>
          {resultados.map((r, i) => (
            <div key={i} className="card">
              <h4>{r.tema} — {r.tribunal}</h4>
              <p><strong>{r.titulo}</strong></p>
              <p>{r.resumo}</p>
              <a href={r.link} target="_blank" rel="noreferrer">
                🔗 Acessar decisão
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
