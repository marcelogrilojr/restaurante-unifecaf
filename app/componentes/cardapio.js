"use client";

// Cardápio do Restaurante Grilos lido do Supabase (spec 006).
// Filtro em pílulas e cartões montados a partir dos dados do banco.

import { useEffect, useState } from "react";
import { criarSupabaseBrowser } from "../../lib/supabase/cliente";

// Formata o preço numérico para "R$ XX,XX" em português do Brasil.
function formatarPreco(valor) {
  const num = Number(valor);
  return num.toLocaleString("pt-BR", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Coloca a primeira letra em maiúscula (ex.: "mais pedido" -> "Mais pedido").
function capitalizar(texto) {
  if (!texto) return "";
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Cartão de um prato, com etiquetas de destaque e de esgotado.
function CartaoPrato({ prato }) {
  const acabou = prato.acabou === true;
  return (
    <article className={acabou ? "cartao-prato esgotado" : "cartao-prato"}>
      <img src={`/${prato.foto}`} alt={`Foto do prato ${prato.nome}`} />
      <div className="etiquetas">
        {prato.destaque && <span className="etiqueta">{capitalizar(prato.destaque)}</span>}
        {acabou && <span className="etiqueta esgotada">Acabou hoje</span>}
      </div>
      <h4>{prato.nome}</h4>
      <p className="descricao">{prato.descricao}</p>
      <p className="preco">R$ {formatarPreco(prato.preco)}</p>
    </article>
  );
}

export default function Cardapio() {
  const [categorias, setCategorias] = useState([]);
  const [pratos, setPratos] = useState([]);
  const [ativa, setAtiva] = useState("todas");
  const [erro, setErro] = useState("");

  useEffect(function () {
    async function carregarCardapio() {
      try {
        const supabase = criarSupabaseBrowser();
        const { data: categoriasData, error: erroCategorias } = await supabase
          .from("categorias")
          .select("*")
          .order("nome");
        const { data: pratosData, error: erroPratos } = await supabase
          .from("pratos")
          .select("*")
          .order("nome");
        if (erroCategorias) throw erroCategorias;
        if (erroPratos) throw erroPratos;
        setCategorias(categoriasData || []);
        setPratos(pratosData || []);
      } catch (e) {
        setErro("Não foi possível carregar o cardápio. Tente novamente mais tarde.");
      }
    }
    carregarCardapio();
  }, []);

  const pilulas = [{ chave: "todas", nome: "Todas" }].concat(categorias);

  if (erro) {
    return (
      <div className="container">
        <h2>Cardápio</h2>
        <p className="erro">{erro}</p>
      </div>
    );
  }

  return (
    <>
      <div className="pilulas" role="group" aria-label="Filtrar o cardápio por categoria">
        {pilulas.map(function (pilula) {
          return (
            <button
              key={pilula.chave}
              type="button"
              className={ativa === pilula.chave ? "pilula ativa" : "pilula"}
              onClick={function () {
                setAtiva(pilula.chave);
              }}
            >
              {pilula.nome}
            </button>
          );
        })}
      </div>
      <div id="lista-cardapio">
        {categorias.map(function (categoria) {
          const pratosDaCategoria = pratos.filter(function (prato) {
            return prato.categoria_id === categoria.id;
          });
          if (pratosDaCategoria.length === 0) {
            return null;
          }
          const mostrar = ativa === "todas" || ativa === categoria.id;
          return (
            <div className="bloco-categoria" key={categoria.id} hidden={!mostrar}>
              <h3>{categoria.nome}</h3>
              <div className="grade-pratos">
                {pratosDaCategoria.map(function (prato) {
                  return <CartaoPrato key={prato.id} prato={prato} />;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}