import { useState } from "react"
import '../App.css'

function AccordionItem({ pergunta, resposta}) {
  const [expandido, setExpandido] = useState(false)

  return (
    <div className="accordion-item">
      <div className="accordion-button" onClick={() => setExpandido(!expandido)}>
        <h3>{pergunta}</h3>
        <span className='icon'>{expandido ? '↑' : ' →'}</span>
      </div>
      {expandido && <p className="accordion-content">{resposta}</p>}
    </div>
  )
}

function Accordion() {
  return (
    <div className="app-container">
      <div className="accordion-card">
        <h1 className="title">❓ Perguntas Frequentes</h1>
        <p className="subtitle">Clique nas perguntas para revelar o conteúdo oculto.</p>

        <div className="accordion-list">
          <AccordionItem
          pergunta="O que é React?"
          resposta="React é uma biblioteca JavaScript de código aberto, criada pelo Facebook, usada para construir interfaces de usuário (UI) rápidas, interativas e escaláveis no frontend"
          />
          <AccordionItem
          pergunta="Para que serve o useState?"
          resposta="O UseState permite criar e controlar estados dentro de um componente."
          />
          <AccordionItem
          pergunta="O que são eventos em interfaces?"
          resposta="São gatilhos, ou seja, permitem que o usuário interaja com a interface"
          />
        </div>
      </div>
    </div>
  );
}

export default Accordion