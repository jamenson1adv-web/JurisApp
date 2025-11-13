import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const filtros = {
  ativo: true,
  tipo: 'geral',
};

const email = {
  remetente: 'noreply@jurisapp.com',
  async enviar(destinatario, assunto, mensagem) {
    console.log(`E-mail enviado a ${destinatario}: ${assunto}`);
    console.log(mensagem);
    return { sucesso: true };
  },
};

export async function agendarNotificacao(dados) {
  const { destinatario, titulo, descricao, data } = dados;

  if (!destinatario || !titulo || !data) {
    throw new Error('Preencha todos os campos obrigatórios.');
  }

  await email.enviar(
    destinatario,
    `Agendamento: ${titulo}`,
    `Descrição: ${descricao || 'Sem descrição'}\nData: ${data}`
  );

  await axios.post(`${API_BASE}/agendamentos`, { filtros, ...dados });

  return { sucesso: true };
}
