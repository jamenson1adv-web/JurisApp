// ====== src/services/jurisprudenciaService.js ======

export async function consultarJurisprudencia(termo) {
  const exemplos = [
    {
      tribunal: "STJ",
      numero: "REsp 1.340.553/RS",
      ementa:
        "Execução fiscal. Prescrição intercorrente. Necessidade de fundamentação pelo magistrado ao reconhecer a prescrição.",
      data: "16/10/2018",
      relator: "Min. Mauro Campbell Marques",
    },
    {
      tribunal: "STF",
      numero: "RE 598.099/MS",
      ementa:
        "Repercussão geral. Direito ao contraditório em processo administrativo disciplinar.",
      data: "03/12/2015",
      relator: "Min. Gilmar Mendes",
    },
  ];

  // Retorna resultados simulados conforme o termo de busca
  return exemplos.filter((item) =>
    item.ementa.toLowerCase().includes(termo.toLowerCase())
  );
}
