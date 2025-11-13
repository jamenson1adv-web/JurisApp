import React, { useState, useEffect } from "react";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("jurisapp_favorites")) || [];
    setFavorites(saved);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 p-10">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Favoritos</h2>
      {favorites.length > 0 ? (
        <ul className="space-y-4">
          {favorites.map((fav, idx) => (
            <li key={idx} className="p-4 bg-white rounded-lg shadow">
              <a href={fav.link} target="_blank" rel="noreferrer" className="text-indigo-600 font-medium">
                {fav.title}
              </a>
              <p className="text-gray-600 text-sm">{fav.date}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-600">Nenhum favorito salvo ainda.</p>
      )}
    </div>
  );
};

export default Favorites;
