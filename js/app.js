// Comportamento do site: menu no celular, cardápio e reserva.
// ADR 0001: JavaScript puro, sem bibliotecas.

// ---------- Menu no celular ----------
const botaoMenu = document.querySelector(".botao-menu");
const navegacao = document.querySelector("#menu-navegacao");

// Abre e fecha o menu no celular.
botaoMenu.addEventListener("click", function () {
  const abriu = navegacao.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", abriu ? "true" : "false");
});

// Fecha o menu do celular quando um link é escolhido.
navegacao.addEventListener("click", function (evento) {
  if (evento.target.tagName === "A") {
    navegacao.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  }
});

// ---------- Cardápio (spec 002) ----------
// Monta o cartão de um prato, com etiquetas de destaque e de esgotado.
function criarCartaoPrato(prato) {
  const cartao = document.createElement("article");
  cartao.className = "cartao-prato";
  cartao.dataset.categoria = prato.categoria;
  if (!prato.temHoje) {
    cartao.classList.add("esgotado");
  }

  const etiquetas = [];
  if (prato.destaque) {
    etiquetas.push(`<span class="etiqueta">${prato.destaque}</span>`);
  }
  if (!prato.temHoje) {
    etiquetas.push(`<span class="etiqueta esgotada">Acabou hoje</span>`);
  }

  cartao.innerHTML = `
    <img src="${prato.foto}" alt="Foto do prato ${prato.nome}">
    <div class="etiquetas">${etiquetas.join("")}</div>
    <h4>${prato.nome}</h4>
    <p class="descricao">${prato.descricao}</p>
    <p class="preco">R$ ${prato.preco}</p>
  `;
  return cartao;
}

// Monta o cardápio agrupado por categoria, na ordem do briefing.
function montarCardapio() {
  const lista = document.querySelector("#lista-cardapio");
  categorias.forEach(function (categoria) {
    const pratos = cardapio.filter(function (prato) {
      return prato.categoria === categoria.chave;
    });
    if (pratos.length === 0) {
      return;
    }
    const bloco = document.createElement("div");
    bloco.className = "bloco-categoria";
    bloco.dataset.categoria = categoria.chave;
    bloco.innerHTML = `<h3>${categoria.nome}</h3>`;
    const grade = document.createElement("div");
    grade.className = "grade-pratos";
    pratos.forEach(function (prato) {
      grade.appendChild(criarCartaoPrato(prato));
    });
    bloco.appendChild(grade);
    lista.appendChild(bloco);
  });
}

// Filtro do cardápio em pílulas.
const pilulas = document.querySelectorAll(".pilula");
pilulas.forEach(function (pilula) {
  pilula.addEventListener("click", function () {
    pilulas.forEach(function (outra) {
      outra.classList.remove("ativa");
    });
    pilula.classList.add("ativa");
    const escolhida = pilula.dataset.categoria;
    document.querySelectorAll(".bloco-categoria").forEach(function (bloco) {
      const mostrar = escolhida === "todas" || bloco.dataset.categoria === escolhida;
      bloco.hidden = !mostrar;
    });
  });
});

// ---------- Reserva (spec 003) ----------
const campoDia = document.querySelector("#dia");
const campoHorario = document.querySelector("#horario");
const formReserva = document.querySelector("#form-reserva");
const confirmacaoReserva = document.querySelector("#confirmacao-reserva");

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

// RN02: o dia válido começa amanhã e vai até 30 dias de antecedência.
function limitarCampoDia() {
  const hoje = new Date();
  const amanha = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 1);
  const limite = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + 30);
  campoDia.min = textoDeData(amanha);
  campoDia.max = textoDeData(limite);
}

// RN04 e RN05: horários de 30 em 30 minutos, dentro das janelas do briefing.
// Decisão aprovada: 14h30 e 22h contam como horários válidos de início.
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

// Preenche o select de horários conforme o dia escolhido.
function preencherHorarios() {
  if (!campoDia.value) {
    campoHorario.disabled = true;
    campoHorario.innerHTML = '<option value="">Escolha primeiro o dia</option>';
    return;
  }
  const horarios = gerarHorarios(dataDeTexto(campoDia.value));
  if (horarios.length === 0) {
    campoHorario.disabled = true;
    campoHorario.innerHTML = '<option value="">Segunda não abrimos — escolha outro dia</option>';
    return;
  }
  campoHorario.disabled = false;
  campoHorario.innerHTML = '<option value="">Escolha um horário</option>';
  horarios.forEach(function (horario) {
    const opcao = document.createElement("option");
    opcao.value = horario;
    opcao.textContent = horario.replace(":", "h");
    campoHorario.appendChild(opcao);
  });
}

campoDia.addEventListener("change", preencherHorarios);

// Mostra a mensagem de erro abaixo de um campo.
function definirErro(campo, mensagem) {
  const erro = document.querySelector(`#erro-${campo}`);
  erro.textContent = mensagem;
  erro.hidden = false;
}

// Esconde todas as mensagens de erro.
function limparErros() {
  document.querySelectorAll(".erro").forEach(function (erro) {
    erro.hidden = true;
  });
}

// Valida o envio da reserva (RN01, RN02, RN03, RN06).
formReserva.addEventListener("submit", function (evento) {
  evento.preventDefault();
  limparErros();
  confirmacaoReserva.hidden = true;
  let valido = true;

  const nome = formReserva.nome.value.trim();
  if (nome === "") {
    definirErro("nome", "Informe seu nome.");
    valido = false;
  }

  const digitos = formReserva.telefone.value.replace(/\D/g, "");
  if (digitos.length !== 10 && digitos.length !== 11) {
    definirErro("telefone", "Informe um telefone com DDD (10 ou 11 números).");
    valido = false;
  }

  if (!formReserva.dia.value) {
    definirErro("dia", "Escolha o dia da reserva.");
    valido = false;
  } else {
    const data = dataDeTexto(formReserva.dia.value);
    const hoje = new Date();
    const hojeMeiaNoite = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const dias = Math.round((data - hojeMeiaNoite) / 86400000);
    if (dias < 1) {
      definirErro("dia", "A reserva é a partir de amanhã.");
      valido = false;
    } else if (dias > 30) {
      definirErro("dia", "No máximo com 30 dias de antecedência.");
      valido = false;
    } else if (data.getDay() === 1) {
      definirErro("dia", "Segunda não abrimos. Escolha outro dia.");
      valido = false;
    }
  }

  const horario = formReserva.horario.value;
  if (horario === "") {
    definirErro("horario", "Escolha o horário da reserva.");
    valido = false;
  } else if (formReserva.dia.value && gerarHorarios(dataDeTexto(formReserva.dia.value)).indexOf(horario) === -1) {
    definirErro("horario", "Escolha um horário da lista.");
    valido = false;
  }

  const pessoas = Number(formReserva.pessoas.value);
  if (formReserva.pessoas.value === "" || !Number.isInteger(pessoas) || pessoas < 1) {
    definirErro("pessoas", "Informe de 1 a 5 pessoas.");
    valido = false;
  } else if (pessoas > 5) {
    // RN01: mais de 5 pessoas, tem que ligar.
    definirErro("pessoas", "Mesa para até 5 pessoas. Mais que isso, tem que ligar: (11) 4000-0000.");
    valido = false;
  }

  if (!valido) {
    return;
  }

  // RN07: simulação — nada é guardado nem enviado.
  confirmacaoReserva.textContent = "Reserva solicitada com sucesso! (Simulação: nada foi registrado.)";
  confirmacaoReserva.hidden = false;
  formReserva.reset();
  preencherHorarios();
});

// Contador da observação curta (máximo de 140 caracteres).
const campoObservacao = document.querySelector("#observacao");
const contadorObservacao = document.querySelector("#contador-observacao");
campoObservacao.addEventListener("input", function () {
  contadorObservacao.textContent = `${campoObservacao.value.length}/140`;
});

// Início do site: monta o cardápio e prepara a reserva.
montarCardapio();
limitarCampoDia();
preencherHorarios();


