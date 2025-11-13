import React from "react";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-indigo-700 text-white p-4">
      <h2 className="text-xl font-bold mb-4">JurisApp</h2>
      <ul>
        <li className="mb-2 hover:text-indigo-300 cursor-pointer">Início</li>
        <li className="mb-2 hover:text-indigo-300 cursor-pointer">Pesquisar</li>
        <li className="hover:text-indigo-300 cursor-pointer">Favoritos</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
