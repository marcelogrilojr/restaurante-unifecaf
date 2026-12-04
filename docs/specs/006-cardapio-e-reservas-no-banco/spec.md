# Spec 006 — Cardápio do banco e reserva gravada

Status: rascunho

Altera: 002, 003 (a fonte do cardápio passa a ser o banco e a reserva deixa de ser simulação; o formulário muda a observação para 200 caracteres e ganha o aviso de consentimento, conforme o briefing-02)

## Problema e objetivo

O Seu Antônio disse: "O cardápio do site tem que ser sempre o que está cadastrado" e a reserva precisa chegar em lugar algum. O banco já está pronto (spec 004). O objetivo é: o cardápio público ler as tabelas categorias e pratos do Supabase; a reserva válida ser gravada na tabela reservas; e o cliente ser avisado de que o telefone fica guardado só para a reserva.

## Requisitos

- R01. O cardápio do site público lê os dados das tabelas categorias e pratos no Supabase, usando a conexão do navegador com a chave publishable (rules/08: só NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY no navegador).
- R02. O formulário de reserva grava a reserva na tabela reservas quando tudo é válido.
- R03. O formulário mostra, junto ao botão de enviar, o aviso: "Seu telefone é guardado apenas para esta reserva."
- R04. A conexão fica em lib/supabase/ (navegador e servidor, ADR 0001); as chaves ficam em .env.local, e o .env.example lista os nomes sem valores (rules/08).

## Regras de negócio

- RN01. O cardápio exibido é exatamente o que está cadastrado no banco: categorias com seus pratos, preço, destaque e o estado "acabou" vêm das tabelas; nenhum prato fica fixo no código (briefing-02).
- RN02. A exibição segue as regras da spec 002 que continuam valendo: 4 categorias, preço no formato "R$ XX,XX", etiqueta do destaque, prato com acabou = verdadeiro aparece como "Acabou hoje" e apagado, mas continua listado; fotos de imagens/cardapio/ com texto alternativo; sem botão de pedido.
- RN03. A reserva mantém as regras da spec 003: 1 a 5 pessoas (mais de 5 mostra a orientação para ligar (11) 4000-0000); dia a partir de amanhã e no máximo 30 dias; segunda-feira recusada; horários de almoço 11h30–14h30 e jantar 18h30–22h, de 30 em 30 minutos; domingo só almoço; campos obrigatórios: nome, telefone, dia, horário e pessoas. Essas validações acontecem no site ANTES de gravar; o banco também recusa o que não depende da data de hoje (spec 004, RND05–RND08).
- RN04. A observação é opcional e passa a aceitar até 200 caracteres (briefing-02), com contador visível.
- RN05. A reserva válida é gravada na tabela reservas com status inicial "pendente" e a data/hora do cadastro automática. Nada é enviado por e-mail ou mensagem (fora do escopo).
- RN06. Se a gravação falhar (site sem conexão com o banco ou recusa do banco), o site mostra mensagem de erro clara, os dados do formulário continuam preenchidos e nada é gravado em silêncio.
- RN07. Nenhum dado além dos campos do formulário é enviado ou guardado (rules/01, LGPD).
- RN08. O aviso de consentimento está sempre visível no formulário; o envio funciona com ou sem marcar/interagir com o aviso (não é um checkbox de aceitação — ver pontos em aberto).

## Fora do escopo

- Painel do dono, login, mudar "acabou" pelo site (spec 007).
- Cadastro/login de clientes; confirmação por e-mail ou WhatsApp; pedidos, delivery, pagamento; publicar o site.
- Cadastrar pratos novos ou mudar preços pelo painel (briefing-02).

## Critérios de aceite

- CA01. Com o banco no ar, o cardápio do site mostra exatamente as 4 categorias e os 8 pratos gravados (CA01/CA02 da spec 004), com os mesmos preços, etiquetas e fotos.
- CA02. Mudando "acabou" de um prato direto no banco (dados, via painel), o cardápio público refletir o estado na próxima leitura — prova de que o cardápio vem do banco (RN01).
- CA03. Reserva com dados válidos (entre amanhã e 30 dias, dia de terça a sábado, 12h00, 3 pessoas) é gravada: a linha aparece na tabela reservas com status "pendente" (RN05).
- CA04. As regras da spec 003 continuam bloqueando no site: 6 pessoas mostra a orientação para ligar; hoje, data passada, dia 31 à frente e segunda-feira são recusados; 11h15 e 22h30 não aparecem; domingo não oferece jantar (RN03).
- CA05. Enviar com campo obrigatório vazio é bloqueado indicando o campo; observação de 200 caracteres é aceita e de 201 é recusada, com contador visível (RN04).
- CA06. O aviso "Seu telefone é guardado apenas para esta reserva." está visível no formulário, em 1280px, 768px e 375px (RN08).
- CA07. Gravação com o banco propositalmente indisponível (por exemplo, URL errada no .env.local durante o teste) mostra mensagem de erro e não grava nada (RN06).
- CA08. A reserva gravada não contém nenhum campo além de nome, telefone, data_reserva, horario, pessoas e observacao (RN07).
- CA09. Testes de permissão (no banco, como nos roteiros da spec 004): visitante (anon) consegue ler cardápio e inserir reserva, e NÃO consegue ler nem alterar reservas; outro usuário logado que não está em admins não consegue ler nem alterar reservas; o dono consegue ler e mudar status. Repetir os roteiros 2, 3 e 4 da spec 004 e registrar os resultados.
- CA10. O formulário tem label em todos os campos, funciona em 1280px, 768px e 375px, é navegável só com teclado e o console não mostra erros (rules/03, rules/04).
