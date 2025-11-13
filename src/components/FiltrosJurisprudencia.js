import React from "react";
import { gerarLinkPesquisa } from "../services/pesquisaJuris";

const FiltrosJurisprudencia = ({ onSearch }) => {
  const handleClick = () => {
    const url = onSearch(); // ou outra função que gere o link
    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-center text-indigo-700 mb-6">
        Filtros de Pesquisa de Jurisprudência
      </h2>

      <button
        onClick={handleClick}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300"
      >
        Pesquisar Jurisprudência
      </button>
    </div>
  );
};

export default FiltrosJurisprudencia;
