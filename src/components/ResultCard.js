import React from "react";

const ResultCard = ({ title, court, link }) => {
  return (
    <div className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-indigo-700">{title}</h3>
      <p className="text-gray-600">Tribunal: {court}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-indigo-500 hover:underline"
      >
        Acessar decisão
      </a>
    </div>
  );
};

export default ResultCard;
