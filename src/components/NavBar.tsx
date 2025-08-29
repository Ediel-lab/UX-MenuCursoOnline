import React from 'react';
import './NavBar.css';

const NavBar: React.FC = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li><a href="#">Início</a></li>
        <li><a href="#">Cursos</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Contato</a></li>
        <li><a href="#">Minha Conta</a></li>
      </ul>
    </nav>
  );
};

export default NavBar;
