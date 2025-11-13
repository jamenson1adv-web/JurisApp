// ====== src/services/teseService.js ======

export async function consultarTese(numero) {
  const teses = {
    "123": {
      tribunal: "STJ",
      tema: 123,
      assunto: "Prescrição intercorrente em execução fiscal.",
      tese:
        "O magistrado, ao reconhecer a prescrição intercorrente, deve delimitar, de forma fundamentada, os marcos legais aplicados na contagem do prazo.",
      fundamento:
        "Tema 123/STJ — REsp 1.340.553/RS, Rel. Min. Mauro Campbell Marques, Primeira Seção, DJe 16/10/2018.",
    },
    "987": {
      tribunal: "STF",
      tema: 987,
      assunto: "Repercussão geral. Efeitos retroativos de decisão de inconstitucionalidade.",
      tese:
        "A modulação dos efeitos de decisão de inconstitucionalidade deve observar o princípio da segurança jurídica e da proteção da confiança legítima.",
      fundamento:
        "Tema 987/STF — RE 596.663/RS, Rel. Min. Gilmar Mendes, DJe 03/12/2015.",
    },
  };

  // Retorna tese correspondente ou mensagem padrão
  return (
    teses[numero] || {
      tribunal: "Desconhecido",
      tema: numero,
      assunto: "Tese não encontrada.",
      tese: "Nenhum registro localizado para o número informado.",
      fundamento: "Verifique se o número do tema está correto.",
    }
  );
}
