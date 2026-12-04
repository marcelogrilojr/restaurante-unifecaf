// Site público do Restaurante Grilos (spec 005).
// Página única com tudo o que as specs 001 a 003 aprovaram.

import Cabecalho from "./componentes/cabecalho";
import Cardapio from "./componentes/cardapio";
import FormReserva from "./componentes/form-reserva";

export default function Pagina() {
  return (
    <>
      <Cabecalho />

      <main>
        {/* Início (spec 001) */}
        <section id="inicio">
          <div className="container inicio-conteudo">
            <div>
              <h1>Restaurante Grilos</h1>
              <p className="frase-casa">A melhor comida do bairro Vila Clementino</p>
              <a className="botao" href="#reservas">Reservar mesa</a>
            </div>
            <img src="/imagens/hero.jpg" alt="Salão do Restaurante Grilos" />
          </div>
        </section>

        {/* Sobre (spec 001) */}
        <section id="sobre">
          <div className="container sobre-conteudo">
            <img src="/imagens/ambiente.jpg" alt="Ambiente do Restaurante Grilos" />
            <div>
              <h2>Sobre a casa</h2>
              <p>
                Somos um restaurante pequeno de bairro, na Vila Clementino,
                com comida caseira e clientes fiéis da vizinhança.
              </p>
            </div>
          </div>
        </section>

        {/* Cardápio (spec 002) */}
        <section id="cardapio">
          <div className="container">
            <h2>Cardápio</h2>
            <Cardapio />
          </div>
        </section>

        {/* Reservas (spec 003) */}
        <section id="reservas">
          <div className="container">
            <h2>Reserve sua mesa</h2>
            <p className="aviso-reserva">
              Reserva de 30 em 30 minutos. Terça a sábado: almoço das 11h30 às 14h30
              e jantar das 18h30 às 22h. Domingo: só almoço, das 11h30 às 14h30.
              Segunda não abrimos. Mesa para até 5 pessoas — mais que isso, ligue: (11) 4000-0000.
            </p>
            <FormReserva />
          </div>
        </section>

        {/* Contato e horários (spec 001) */}
        <section id="contato">
          <div className="container contato-conteudo">
            <div>
              <h2>Contato</h2>
              <p>Rua das Laranjeiras, 120 — Vila Clementino</p>
              <p>Telefone: (11) 4000-0000</p>
            </div>
            <div>
              <h2>Horários</h2>
              <ul className="horarios">
                <li>Segunda: fechado</li>
                <li>Terça a sexta: 11h30–15h e 18h30–23h</li>
                <li>Sábado: 11h30–23h</li>
                <li>Domingo: 11h30–16h</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <p>Restaurante Grilos — A melhor comida do bairro Vila Clementino</p>
      </footer>
    </>
  );
}