import React, { useState, useEffect } from "react";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("jurisapp_history")) || [];
    setHistory(stored);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-indigo-200 p-10">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Histórico de Pesquisas</h2>
      {history.length > 0 ? (
        <ul className="space-y-4">
          {history.map((item, index) => (
            <li key={index} className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-lg text-indigo-700 font-semibold">{item.query}</p>
              <p className="text-sm text-gray-500">Data: {item.date}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-600">Nenhum histórico encontrado.</p>
      )}
    </div>
  );
};

export default History;
