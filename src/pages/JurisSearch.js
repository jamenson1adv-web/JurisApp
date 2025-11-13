import React from "react";
import SearchForm from "../components/SearchForm";

const JurisSearch = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-10">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        Pesquisa de Jurisprudência
      </h2>
      <SearchForm />
    </div>
  );
};

export default JurisSearch;
