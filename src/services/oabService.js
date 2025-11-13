// ====== src/services/oabService.js ======

export async function consultarPorOAB(numero) {
  // Simulação de retorno (você pode integrar com API real futuramente)
  const exemplos = {
    "16814/PB": {
      nome: "Jamenson da Silva",
      inscricao: "16814/PB",
      situacao: "Ativo",
      uf: "Paraíba",
      email: "jamenson@oabpb.org.br",
    },
    "12345/SP": {
      nome: "Maria Helena Costa",
      inscricao: "12345/SP",
      situacao: "Ativo",
      uf: "São Paulo",
      email: "mariahcosta@oabsp.org.br",
    },
  };

  // Se não encontrar, retorna mensagem padrão
  return exemplos[numero] || {
    nome: "Não encontrado",
    inscricao: numero,
    situacao: "Verifique o número informado",
    uf: "Desconhecida",
  };
}
