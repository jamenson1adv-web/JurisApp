// src/components/SearchForm.js

import React, { useState } from "react";
import { toast } from "react-toastify";

const SearchForm = ({ onSearch }) => {
  // Estado do formulário
  const [formData, setFormData] = useState({
    tribunal: "",
    tema: "",
    ministro: "",
    palavraChave: "",
  });

  // Atualiza o estado conforme o usuário digita
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Envia o formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.tema && !formData.palavraChave) {
      toast.warn("Informe ao menos um critério de pesquisa!");
      return;
    }
    onSearch(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-xl mx-auto"
    >
      <h2 className="text-xl font-bold mb-4 text-center">Pesquisar Jurisprudência</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Tribunal</label>
        <select
          name="tribunal"
          value={formData.tribunal}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded p-2"
        >
          <option value="">Selecione</option>
          <option value="STF">Supremo Tribunal Federal (STF)</option>
          <option value="STJ">Superior Tribunal de Justiça (STJ)</option>
          <option value="TST">Tribunal Superior do Trabalho (TST)</option>
          <option value="TSE">Tribunal Superior Eleitoral (TSE)</option>
          <option value="STM">Superior Tribunal Militar (STM)</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Tema</label>
        <input
          type="text"
          name="tema"
          value={formData.tema}
          onChange={handleChange}
          placeholder="Ex: Mandado de segurança"
          className="w-full border border-gray-300 rounded p-2"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Ministro / Relator</label>
        <input
          type="text"
          name="ministro"
          value={formData.ministro}
          onChange={handleChange}
          placeholder="Ex: Luís Roberto Barroso"
          className="w-full border border-gray-300 rounded p-2"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Palavra-chave</label>
        <input
          type="text"
          name="palavraChave"
          value={formData.palavraChave}
          onChange={handleChange}
          placeholder="Ex: dano moral, aposentadoria..."
          className="w-full border border-gray-300 rounded p-2"
        />
      </div>

      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded w-full"
      >
        Pesquisar
      </button>
    </form>
  );
};

export default SearchForm;
import { salvarPesquisa } from "../services/scheduler";
