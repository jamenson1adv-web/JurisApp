// ====== src/components/GerarPeticao.js ======
import React, { useEffect, useState } from "react";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun } from "docx";
import "../index.css";

export default function GerarPeticao() {
  const [dados, setDados] = useState({
    tribunal: "",
    comarca: "",
    vara: "",
    advogado: "",
    oab: "",
    jurisprudencia: "",
    tese: "",
  });

  const [modelo, setModelo] = useState("");
  const [gerado, setGerado] = useState(false);

  // 🔁 Carrega automaticamente últimas consultas e cabeçalho
  useEffect(() => {
    const ultimaJuris = localStorage.getItem("ultimaJurisprudencia");
    const ultimaTese = localStorage.getItem("ultimaTese");
    const ultimoCabecalho = JSON.parse(localStorage.getItem("ultimoCabecalho") || "{}");

    setDados((prev) => ({
      ...prev,
      tribunal: ultimoCabecalho.tribunal || "",
      comarca: ultimoCabecalho.comarca || "",
      vara: ultimoCabecalho.vara || "",
      jurisprudencia: ultimaJuris || "",
      tese: ultimaTese || "",
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDados({ ...dados, [name]: value });
  };

  const gerarPeticao = () => {
    const { tribunal, comarca, vara, advogado, oab, jurisprudencia, tese } = dados;

    // 💾 Salva cabeçalho para uso futuro
    localStorage.setItem(
      "ultimoCabecalho",
      JSON.stringify({ tribunal, comarca, vara })
    );

    const texto = `
${tribunal ? tribunal.toUpperCase() : "TRIBUNAL DE JUSTIÇA"}
${comarca ? "Comarca de " + comarca : ""}
${vara ? vara : "___ Vara Cível"}

EXCELENTÍSSIMO(A) SENHOR(A) JUIZ(A) DE DIREITO

⚖️ ${advogado.toUpperCase()}, advogado, inscrito na OAB sob o n.º ${oab}, vem, respeitosamente, à presença de Vossa Excelência, com fundamento nos princípios constitucionais da ampla defesa e do contraditório, expor e requerer o que segue:

1️⃣ – DOS FUNDAMENTOS JURÍDICOS

${jurisprudencia
  ? `Conforme jurisprudência recente: ${jurisprudencia}`
  : "A parte fundamenta seu pleito no direito vigente e na interpretação sistemática da norma."}

${tese
  ? `Ainda, aplica-se a tese prevalecente: ${tese}`
  : "Sem prejuízo, invoca-se entendimento jurisprudencial aplicável à espécie."}

2️⃣ – DO PEDIDO

Diante do exposto, requer-se a análise e deferimento do pedido em conformidade com a legislação aplicável e precedentes jurisprudenciais.

Nestes termos,
Pede deferimento.

_____________________________________
${advogado}
OAB ${oab}
`;

    setModelo(texto.trim());
    setGerado(true);
  };

  const imprimirPeticao = () => {
    const novaJanela = window.open("", "_blank");
    novaJanela.document.write(
      `<pre style="font-family: 'Times New Roman'; font-size: 16px;">${modelo}</pre>`
    );
    novaJanela.document.close();
    novaJanela.print();
  };

  const exportarWord = async () => {
    const { tribunal, comarca, vara, advogado, oab, jurisprudencia, tese } = dados;

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: tribunal.toUpperCase() || "TRIBUNAL DE JUSTIÇA",
                  bold: true,
                  size: 32,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${comarca ? "Comarca de " + comarca : ""}`,
                  italics: true,
                  size: 26,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: vara || "___ Vara Cível",
                  size: 26,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "EXCELENTÍSSIMO(A) SENHOR(A) JUIZ(A) DE DIREITO",
                  bold: true,
                  size: 28,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${advogado.toUpperCase()}, advogado, inscrito na OAB sob o n.º ${oab}, vem, respeitosamente, à presença de Vossa Excelência, expor e requerer o que segue:`,
                  size: 24,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "1️⃣ – DOS FUNDAMENTOS JURÍDICOS",
                  bold: true,
                  size: 26,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text:
                    jurisprudencia ||
                    "A parte fundamenta seu pleito no direito vigente e na interpretação sistemática da norma.",
                  size: 24,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text:
                    tese ||
                    "Sem prejuízo, invoca-se entendimento jurisprudencial aplicável à espécie.",
                  size: 24,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({ text: "2️⃣ – DO PEDIDO", bold: true, size: 26 }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Diante do exposto, requer-se a análise e deferimento do pedido em conformidade com a legislação aplicável e precedentes jurisprudenciais.",
                  size: 24,
                }),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [new TextRun({ text: "Nestes termos,", size: 24 })],
            }),
            new Paragraph({
              children: [new TextRun({ text: "Pede deferimento.", size: 24 })],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "_____________________________________",
                  size: 22,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `${advogado}\nOAB ${oab}`,
                  size: 24,
                }),
              ],
            }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Peticao_JurisApp.docx");
  };

  return (
    <div className="dashboard-container">
      <h2>📄 Gerar Petição</h2>
      <p>
        Os campos abaixo são preenchidos automaticamente com as últimas consultas e cabeçalhos.
      </p>

      <input
        type="text"
        name="tribunal"
        placeholder="Tribunal (Ex: TJ/PB)"
        value={dados.tribunal}
        onChange={handleChange}
      />
      <input
        type="text"
        name="comarca"
        placeholder="Comarca (Ex: João Pessoa)"
        value={dados.comarca}
        onChange={handleChange}
      />
      <input
        type="text"
        name="vara"
        placeholder="Vara (Ex: 3ª Vara Cível)"
        value={dados.vara}
        onChange={handleChange}
      />
      <input
        type="text"
        name="advogado"
        placeholder="Nome do advogado"
        value={dados.advogado}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="oab"
        placeholder="Número da OAB (Ex: 16814/PB)"
        value={dados.oab}
        onChange={handleChange}
        required
      />
      <textarea
        name="jurisprudencia"
        placeholder="Resumo da jurisprudência"
        value={dados.jurisprudencia}
        onChange={handleChange}
        style={{
          width: "90%",
          height: "80px",
          margin: "8px 0",
          borderRadius: "8px",
          padding: "10px",
          border: "1px solid var(--border-color)",
          fontFamily: "inherit",
        }}
      />
      <textarea
        name="tese"
        placeholder="Tese prevalecente"
        value={dados.tese}
        onChange={handleChange}
        style={{
          width: "90%",
          height: "80px",
          margin: "8px 0",
          borderRadius: "8px",
          padding: "10px",
          border: "1px solid var(--border-color)",
          fontFamily: "inherit",
        }}
      />

      <button onClick={gerarPeticao}>Gerar Petição</button>

      {gerado && (
        <>
          <h3 style={{ marginTop: "20px" }}>📝 Modelo Gerado:</h3>
          <pre
            style={{
              textAlign: "left",
              backgroundColor: "#f9f9f9",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              whiteSpace: "pre-wrap",
            }}
          >
            {modelo}
          </pre>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <button onClick={imprimirPeticao}>🖨️ Imprimir / PDF</button>
            <button onClick={exportarWord}>🧾 Exportar Word (.docx)</button>
          </div>
        </>
      )}

      <div style={{ marginTop: "20px" }}>
        <a href="/dashboard">⬅️ Voltar</a>
      </div>
    </div>
  );
}
