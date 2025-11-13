import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <h2>⚖️ JurisApp</h2>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/scheduler">Agendar</Link>
      </nav>
    </header>
  );
}

export default Header;
