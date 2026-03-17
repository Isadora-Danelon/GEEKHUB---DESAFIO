import { useState } from "react";
import '../App.css';


    function Menu() {
 const [menuAberto, setMenuAberto] = useState(false)

 const toggleMenu = () => { 
  setMenuAberto(!menuAberto)
 }
 
  return (
    <div className= "app-container">
      <header className="header">
        <button onClick={toggleMenu} className="botao-menu">
        {menuAberto ? '☰ Menu' : '☰ Menu'}
      </button>
      </header>

{menuAberto && (
        <div className="menu">
          <ul>
          <li><a href="#inicio">🏠 Início</a></li>
          <li><a href="#jogos">🎮 Jogos</a></li>
          <li><a href="#programacao">💻 Programação</a></li>
          <li><a href="#contato">📞 Contato</a></li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Menu


