# Spec 007 — Área do dono (/admin)

Status: rascunho

Altera: — (spec nova; usa as tabelas e as permissões da spec 004 e as rotas do ADR 0001)

## Problema e objetivo

O Seu Antônio pediu (briefing-02): "Quero que as reservas fiquem guardadas e que eu veja todas num lugar só. Só eu, com senha"; quer marcar se confirmou, se o cliente cancelou ou se ele já veio; e quer tirar do site, pelo celular, o prato que acabou. O objetivo é a área /admin com login por e-mail e senha, protegida em camadas conforme a rules/08: proxy que exige sessão, conferência no servidor de que o usuário está em admins, e a RLS do banco como última camada.

## Requisitos

- R01. Rota /admin/login com formulário de e-mail e senha, logando pelo Auth do Supabase no servidor (lib/supabase/ no servidor).
- R02. proxy.js protege todas as rotas /admin, exceto /admin/login: sem sessão, redireciona para /admin/login (rules/08).
- R03. app/admin/page.js — lista de reservas de hoje e das próximas datas, em ordem de dia e horário, mostrando nome, telefone, dia, horário, pessoas, observação e status.
- R04. Em cada reserva, o dono muda o status para confirmada, cancelada ou compareceu (e pode voltar a pendente); a mudança grava no banco.
- R05. app/admin/cardapio/page.js — lista dos pratos cadastrados com o estado "acabou"; botão que liga/desliga o "acabou" de cada prato.
- R06. Em cada página e ação do /admin, o servidor confere se o usuário está na tabela admins; se não estiver, mostra "Acesso negado" (rules/08).
- R07. Botão "Sair" encerra a sessão e volta ao site público.
- R08. Visual da área do dono segue o ADR 0002 (cores, fontes do sistema), com layout simples pensado também para celular (o dono usa pelo celular).

## Regras de negócio

- RN01. Só entra no painel quem está autenticado E está na tabela admins. Não existe cadastro pelo site: o usuário do dono é criado no painel do Supabase (rules/08).
- RN02. Visitante (anon) em qualquer rota /admin, exceto /admin/login, é redirecionado para /admin/login (proxy). Toda rota /admin exige sessão válida.
- RN03. Usuário logado que NÃO está em admins vê "Acesso negado" em toda página e ação do /admin — mesmo que tente a URL direto (conferência no servidor, não só no navegador).
- RN04. O painel mostra as reservas de hoje e das próximas datas; reservas passadas de hoje não aparecem na lista (ver pontos em aberto).
- RN05. Mudar o status grava na tabela reservas apenas a coluna status (GRANT e policy da spec 004); não é possível alterar nome, telefone ou dados do cliente pelo painel.
- RN06. O botão "acabou" grava apenas a coluna acabou da tabela pratos (GRANT de coluna da spec 004); preço, nome, descrição e foto não podem ser mudados pelo painel (briefing-02).
- RN07. Depois de mudar o "acabou", o cardápio público mostra o novo estado na próxima leitura (spec 006, RN01).
- RN08. A RLS do banco é a última camada: nenhuma tela do painel depende só do proxy ou da conferência de página para proteger dados (rules/08).
- RN09. O painel não guarda nem envia nada além do que as tabelas já guardam; o telefone do cliente é exibido ao dono, porque é a única forma de contato da reserva (LGPD: final da reserva).

## Fora do escopo

- Cadastro de usuários pelo site; recuperação de senha por e-mail (fica para decisão futura).
- Cadastrar pratos novos, mudar preços, descrição ou foto pelo painel (briefing-02).
- Editar endereço e horário de funcionamento pelo painel (continuam no código).
- Filtro/busca avançada de reservas, relatórios, notas fiscais.
- Publicar o site; pedidos, delivery, pagamento; e-mail ou WhatsApp automáticos.

## Critérios de aceite

- CA01. Visitante (sem login) que abre /admin, /admin/cardapio ou qualquer rota /admin é levado para /admin/login (RN02).
- CA02. Usuário logado que não está em admins: ao tentar /admin ou qualquer ação, vê "Acesso negado" — testado digitando a URL direto e tentando a ação pelo endereço (RN03).
- CA03. O dono (usuário em admins) faz login em /admin/login com e-mail e senha e chega à lista de reservas (RN01).
- CA04. A lista mostra as reservas de hoje e das próximas datas, em ordem de dia e horário, com todos os campos de R03; reservas passadas de hoje não aparecem (RN04).
- CA05. O dono muda o status de uma reserva para confirmada e depois para compareceu: a tabela reservas reflete a mudança (coluna status) (RN05).
- CA06. O dono marca "acabou" no Peixe grelhado: a tabela pratos reflete (acabou = verdadeiro) e o cardápio público passa a exibi-lo como "Acabou hoje"; desmarcando, volta ao normal (RN06, RN07).
- CA07. Tentativas de mudar preço, nome ou descrição de prato pelo painel não existem: a interface não oferece a ação, e o banco recusa (roteiro da spec 004, CA15) (RN06).
- CA08. "Sair" encerra a sessão: em seguida, /admin redireciona para /admin/login (R07, RN02).
- CA09. Testes de permissão no banco (repetir os roteiros 2, 3 e 4 da spec 004): visitante não lê nem altera reservas e não lê admins; dono lê reservas, muda status e só acabou; outro usuário logado não faz nada disso. Registrar os resultados no tasks.md.
- CA10. O painel funciona em 1280px, 768px e 375px (o dono usa pelo celular), é navegável só com teclado e o console não mostra erros (rules/03, rules/04).
