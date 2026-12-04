"use client";

// Formulário de reserva (spec 003, migrado da v0.1).
// Agora grava a reserva na tabela reservas do Supabase (spec 006).
// Continua com validações de dia, horário, pessoas e observação.

import { useEffect, useState } from "react";
import { criarSupabaseBrowser } from "../../lib/supabase/cliente";

// Converte o texto do campo de data ("2026-12-05") em data local.
function dataDeTexto(texto) {
  const partes = texto.split("-");
  return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
}

// Converte uma data em texto para os atributos min e max do campo de dia.
function textoDeData(data) {
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

// RN04 e RN05 da spec 003: horários de 30 em 30 minutos, dentro das janelas.
// Decisão da sessão 01: 14h30 e 22h contam como horários válidos de início.
function gerarHorarios(dataEscolhida) {
  const diaSemana = dataEscolhida.getDay(); // 0 = domingo, 1 = segunda
  if (diaSemana === 1) {
    return []; // segunda não abre
  }
  const janelas = diaSemana === 0
    ? [["11:30", "14:30"]] // domingo: só almoço
    : [["11:30", "14:30"], ["18:30", "22:00"]];
  const horarios = [];
  janelas.forEach(function (janela) {
    let hora = Number(janela[0].split(":")[0]);
    let minuto = Number(janela[0].split(":")[1]);
    const fimHora = Number(janela[1].split(":")[0]);
    const fimMinuto = Number(janela[1].split(":")[1]);
    while (hora < fimHora || (hora === fimHora && minuto <= fimMinuto)) {
      horarios.push(`${String(hora).padStart(2, "0")}:${String(minuto).padStart(2, "0")}`);
      minuto = minuto + 30;
      if (minuto === 60) {
        minuto = 0;
        hora = hora + 1;
      }
    }
  });
  return horarios;
}

// Mensagens e validação iguais às da versão 0.1.
export default function FormReserva() {
  const [valores, setValores] = useState({
    nome: "",
    telefone: "",
    dia: "",
    horario: "",
    pessoas: "",
    observacao: "",
  });
  const [limitesDia, setLimitesDia] = useState({ min: "", max: "" });
  const [erros, setErros] = useState({});
  const [confirmacao, setConfirmacao] = useState("");
  const [erroServidor, setErroServidor] = useState("");
  const [enviando, setEnviando] = useState(false);

  // RN02: o dia válido começa amanhã e vai até 30 dias de antecedência.
  // Roda só no navegador (depende da data de hoje).
  useEffect(function () {
    const hoje = new Date();
    const amanha = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 1);
    const limite = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 30);
    setLimitesDia({ min: textoDeData(amanha), max: textoDeData(limite) });
  }, []);

  // Guarda o valor digitado; mudar o dia limpa o horário escolhido.
  function mudarCampo(evento) {
    const campo = evento.target.name;
    const valor = evento.target.value;
    setValores(function (atuais) {
      const atualizados = { ...atuais, [campo]: valor };
      if (campo === "dia") {
        atualizados.horario = "";
      }
      return atualizados;
    });
  }

  // Horários possíveis para o dia escolhido (null = dia ainda não escolhido).
  const horariosDoDia = valores.dia ? gerarHorarios(dataDeTexto(valores.dia)) : null;

  // Valida o envio (RN01, RN02, RN03, RN06 da spec 003).
  function aoEnviar(evento) {
    evento.preventDefault();
    const novosErros = {};
    setConfirmacao("");
    setErroServidor("");

    if (valores.nome.trim() === "") {
      novosErros.nome = "Informe seu nome.";
    }

    const digitos = valores.telefone.replace(/\D/g, "");
    if (digitos.length !== 10 && digitos.length !== 11) {
      novosErros.telefone = "Informe um telefone com DDD (10 ou 11 números).";
    }

    if (!valores.dia) {
      novosErros.dia = "Escolha o dia da reserva.";
    } else {
      const data = dataDeTexto(valores.dia);
      const hoje = new Date();
      const hojeMeiaNoite = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
      const dias = Math.round((data - hojeMeiaNoite) / 86400000);
      if (dias < 1) {
        novosErros.dia = "A reserva é a partir de amanhã.";
      } else if (dias > 30) {
        novosErros.dia = "No máximo com 30 dias de antecedência.";
      } else if (data.getDay() === 1) {
        novosErros.dia = "Segunda não abrimos. Escolha outro dia.";
      }
    }

    if (valores.horario === "") {
      novosErros.horario = "Escolha o horário da reserva.";
    } else if (valores.dia && gerarHorarios(dataDeTexto(valores.dia)).indexOf(valores.horario) === -1) {
      novosErros.horario = "Escolha um horário da lista.";
    }

    const pessoas = Number(valores.pessoas);
    if (valores.pessoas === "" || !Number.isInteger(pessoas) || pessoas < 1) {
      novosErros.pessoas = "Informe de 1 a 5 pessoas.";
    } else if (pessoas > 5) {
      // RN01: mais de 5 pessoas, tem que ligar.
      novosErros.pessoas = "Mesa para até 5 pessoas. Mais que isso, tem que ligar: (11) 4000-0000.";
    }

    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      return;
    }

    // Grava a reserva no Supabase (spec 006, RN05).
    async function gravarReserva() {
      setEnviando(true);
      try {
        const supabase = criarSupabaseBrowser();
        const { error } = await supabase
          .from("reservas")
          .insert([
            {
              nome: valores.nome.trim(),
              telefone: digitos,
              data_reserva: valores.dia,
              horario: valores.horario,
              pessoas: pessoas,
              observacao: valores.observacao.trim() || null,
            },
          ]);
        if (error) throw error;
        setConfirmacao("Reserva solicitada com sucesso! Entraremos em contato pelo telefone informado.");
        setValores({
          nome: "",
          telefone: "",
          dia: "",
          horario: "",
          pessoas: "",
          observacao: "",
        });
      } catch (e) {
        setErroServidor("Não foi possível gravar a reserva. Tente novamente ou ligue para (11) 4000-0000.");
      } finally {
        setEnviando(false);
      }
    }

    gravarReserva();
  }

  // O visual do formulário está na segunda parte deste arquivo (abaixo).

  return (
    <>
      <form id="form-reserva" noValidate onSubmit={aoEnviar}>
        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" name="nome" value={valores.nome} onChange={mudarCampo} required />
          <p className="erro" id="erro-nome" hidden={!erros.nome}>{erros.nome}</p>
        </div>
        <div className="campo">
          <label htmlFor="telefone">Telefone</label>
          <input type="tel" id="telefone" name="telefone" placeholder="(11) 4000-0000" value={valores.telefone} onChange={mudarCampo} required />
          <p className="erro" id="erro-telefone" hidden={!erros.telefone}>{erros.telefone}</p>
        </div>
        <div className="campo">
          <label htmlFor="dia">Dia</label>
          <input type="date" id="dia" name="dia" min={limitesDia.min} max={limitesDia.max} value={valores.dia} onChange={mudarCampo} required />
          <p className="erro" id="erro-dia" hidden={!erros.dia}>{erros.dia}</p>
        </div>
        <div className="campo">
          <label htmlFor="horario">Horário</label>
          <select id="horario" name="horario" value={valores.horario} onChange={mudarCampo} required disabled={horariosDoDia === null || horariosDoDia.length === 0}>
            {!valores.dia && <option value="">Escolha primeiro o dia</option>}
            {valores.dia && horariosDoDia.length === 0 && (
              <option value="">Segunda não abrimos — escolha outro dia</option>
            )}
            {valores.dia && horariosDoDia.length > 0 && (
              <>
                <option value="">Escolha um horário</option>
                {horariosDoDia.map(function (horario) {
                  return (
                    <option key={horario} value={horario}>
                      {horario.replace(":", "h")}
                    </option>
                  );
                })}
              </>
            )}
          </select>
          <p className="erro" id="erro-horario" hidden={!erros.horario}>{erros.horario}</p>
        </div>
        <div className="campo">
          <label htmlFor="pessoas">Quantas pessoas</label>
          <input type="number" id="pessoas" name="pessoas" min="1" step="1" value={valores.pessoas} onChange={mudarCampo} required />
          <p className="erro" id="erro-pessoas" hidden={!erros.pessoas}>{erros.pessoas}</p>
        </div>
        <div className="campo campo-largo">
          <label htmlFor="observacao">Observação (opcional)</label>
          <textarea id="observacao" name="observacao" maxLength="200" rows="3" value={valores.observacao} onChange={mudarCampo} />
          <p className="contador" id="contador-observacao">{valores.observacao.length}/200</p>
        </div>
        <div className="campo campo-largo aviso-consentimento">
          <p className="aviso-telefone">Seu telefone é guardado apenas para esta reserva.</p>
        </div>
        <button type="submit" className="botao" disabled={enviando}>
          {enviando ? "Enviando..." : "Fazer reserva"}
        </button>
      </form>
      {erroServidor && <p className="erro" id="erro-servidor">{erroServidor}</p>}
      <p className="confirmacao" id="confirmacao-reserva" hidden={!confirmacao}>{confirmacao}</p>
    </>
  );
}