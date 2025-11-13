import React, { useState, useEffect } from 'react';
import { agendarNotificacao } from '../services/scheduler';
import Toast from '../components/Toast';

function Scheduler() {
  const [dados, setDados] = useState({
    destinatario: '',
    titulo: '',
    descricao: '',
    data: '',
  });
  const [historico, setHistorico] = useState([]);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const salvos = JSON.parse(localStorage.getItem('agendamentos')) || [];
    setHistorico(salvos);
  }, []);

  const atualizarHistorico = (novoAgendamento) => {
    const novos = [novoAgendamento, ...historico];
    setHistorico(novos);
    localStorage.setItem('agendamentos', JSON.stringify(novos));
  };

  const handleChange = (e) => setDados({ ...dados, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCarregando(true);
    try {
      await agendarNotificacao(dados);
      atualizarHistorico({
        ...dados,
        dataCriacao: new Date().toLocaleString('pt-BR'),
      });
      setToast({
        visible: true,
        message: '✅ Notificação agendada com sucesso!',
        type: 'success',
      });
      setDados({ destinatario: '', titulo: '', descricao: '', data: '' });
    } catch {
      setToast({
        visible: true,
        message: '❌ Erro ao agendar notificação.',
        type: 'error',
      });
    } finally {
      setCarregando(false);
    }
  };

  const limparHistorico = () => {
    localStorage.removeItem('agendamentos');
    setHistorico([]);
    setToast({
      visible: true,
      message: '🗑️ Histórico apagado com sucesso.',
      type: 'info',
    });
  };

  return (
    <div className="card">
      <h1>Agendar Notificação</h1>
      <form onSubmit={handleSubmit}>
        <label>Email destinatário:</label>
        <input
          type="email"
          name="destinatario"
          value={dados.destinatario}
          onChange={handleChange}
          required
        />

        <label>Título:</label>
        <input
          type="text"
          name="titulo"
          value={dados.titulo}
          onChange={handleChange}
          required
        />

        <label>Descrição:</label>
        <textarea
          name="descricao"
          value={dados.descricao}
          onChange={handleChange}
        />

        <label>Data:</label>
        <input
          type="date"
          name="data"
          value={dados.data}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={carregando}
          className={carregando ? 'btn-loading' : 'btn-3d'}
        >
          {carregando ? 'Agendando...' : '📅 Agendar'}
        </button>
      </form>

      <h2 style={{ marginTop: '40px' }}>📜 Histórico de Agendamentos</h2>
      {historico.length === 0 ? (
        <p>Nenhum agendamento registrado.</p>
      ) : (
        <div>
          {historico.map((item, i) => (
            <div key={i} className="card" style={{ background: '#f8f9fa' }}>
              <p><strong>Destinatário:</strong> {item.destinatario}</p>
              <p><strong>Título:</strong> {item.titulo}</p>
              <p><strong>Descrição:</strong> {item.descricao || '—'}</p>
              <p><strong>Data:</strong> {item.data}</p>
              <p style={{ fontSize: '12px', color: '#666' }}>
                Criado em: {item.dataCriacao}
              </p>
            </div>
          ))}
          <button onClick={limparHistorico} style={{ background: '#dc3545' }}>
            🗑️ Limpar Histórico
          </button>
        </div>
      )}

      <Toast toast={toast} setToast={setToast} />
    </div>
  );
}

export default Scheduler;
