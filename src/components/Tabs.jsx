import { useState } from "react";
 import '../App.css';

 function Tabs () {
  const [abaAtiva, setAbaAtiva] = useState ("games");
  return (
    <div className="tabs-card">

      <h1 className="title">GameHub</h1>

      <div className="tabs-header">

        <button 
        className= {abaAtiva === "games" ? "active" : ""}
        onClick={() => setAbaAtiva("games")}
        >
          Games

        </button>
        <button className= {abaAtiva === "Tecnologia" ? "active" : ""}onClick={() => setAbaAtiva("Tecnologia")}
        >
            Tecnologia

        </button>
        <button className= {abaAtiva === "program" ? "active" : ""}onClick={() => setAbaAtiva("program")}
        >
            Programação
        </button>

      </div>


        <div className="tabs-conteiner">
          {abaAtiva === "games" && (
            <div><h2>Lista de jogos favoritos</h2></div>
          )}

          {abaAtiva === "Tecnologia" && (
            <div><h2>Curiosidades sobre tecnologia
</h2></div>
          )}

          {abaAtiva === "program" && (
            <div><h2>Linguagens de programação</h2></div>
          )}

        </div>

    </div>
  )
 }

 export default Tabs