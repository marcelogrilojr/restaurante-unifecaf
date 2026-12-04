"use client";

// Cabeçalho fixo com menu (ADR 0002, migrado da v0.1).
// O menu do celular abre e fecha com o botão (spec 001).

import { useState } from "react";

const links = [
  { texto: "Início", ancora: "#inicio" },
  { texto: "Sobre", ancora: "#sobre" },
  { texto: "Cardápio", ancora: "#cardapio" },
  { texto: "Reservas", ancora: "#reservas" },
  { texto: "Contato e horários", ancora: "#contato" },
];

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="cabecalho">
      <a className="logo" href="#inicio">
        <img src="/imagens/logo.png" alt="Logo do Restaurante Grilos" />
        <span>Restaurante Grilos</span>
      </a>
      <button
        type="button"
        className="botao-menu"
        aria-expanded={aberto}
        aria-controls="menu-navegacao"
        onClick={function () {
          setAberto(!aberto);
        }}
      >
        Menu
      </button>
      <nav className={aberto ? "navegacao aberto" : "navegacao"} id="menu-navegacao">
        <ul>
          {links.map(function (link) {
            return (
              <li key={link.ancora}>
                <a href={link.ancora} onClick={function () { setAberto(false); }}>
                  {link.texto}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}