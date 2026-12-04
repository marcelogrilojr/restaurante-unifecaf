# Spec 004 — Modelo de dados

Status: aprovada

Altera: 003 (a reserva deixa de ser simulação e passa a ser registrada no banco, conforme o briefing-02)

## Problema e objetivo

Na versão 0.1 a reserva era só simulação e o cardápio ficava fixo no código (specs 002 e 003). O briefing-02 pede: reservas guardadas e visíveis num lugar só para o dono (com senha), marcação de situação de cada reserva, e o dono tirando do site o prato que acabou, pelo celular. O objetivo desta spec é definir o banco (PostgreSQL do Supabase) que sustenta isso: tabelas, campos, restrições, segurança e dados iniciais. Ela não muda as specs 002 e 003: complementa a 002 e altera o fim da 003 (a reserva válida passa a ser gravada).

## Tabelas

Nomes no plural, em português, minúsculas, sem acento (rules/07). Toda tabela tem `id uuid` com `gen_random_uuid()`, `criado_em timestamptz` com `default now()`, RLS ativada e GRANT explícito só no necessário.

### categorias

| Campo | Tipo | Restrições |
|---|---|---|
| id | uuid | chave primária, default gen_random_uuid() |
| nome | text | not null, unique, check nome in ('Entradas', 'Pratos', 'Sobremesas', 'Bebidas') |
| criado_em | timestamptz | not null, default now() |

### pratos

| Campo | Tipo | Restrições |
|---|---|---|
| id | uuid | chave primária, default gen_random_uuid() |
| categoria_id | uuid | not null, chave estrangeira para categorias(id) |
| nome | text | not null; unique junto com categoria_id |
| descricao | text | not null |
| preco | numeric(10,2) | not null, check preco > 0 |
| foto | text | not null, check foto começa com "imagens/cardapio/" |
| destaque | text | pode ser nulo; check destaque in ('mais pedido', 'vegetariano') |
| acabou | boolean | not null, default false |
| criado_em | timestamptz | not null, default now() |
| atualizado_em | timestamptz | not null, default now() |

### reservas

| Campo | Tipo | Restrições |
|---|---|---|
| id | uuid | chave primária, default gen_random_uuid() |
| nome | text | not null |
| telefone | text | not null |
| data_reserva | date | not null |
| horario | time | not null |
| pessoas | smallint | not null, check pessoas entre 1 e 5 |
| observacao | text | pode ser nulo, check até 200 caracteres |
| status | text | not null, default 'pendente', check status in ('pendente', 'confirmada', 'cancelada', 'compareceu') |
| criado_em | timestamptz | not null, default now() |

Restrições de horário em reservas (não dependem da data de hoje, então podem ficar no banco, rules/07):

- check: a data_reserva não pode ser segunda-feira (dia da semana ≠ segunda).
- check: horario de almoço entre 11h30 e 14h30 (inclusive) para reserva de terça a domingo, OU horario de jantar entre 18h30 e 22h (inclusive) para reserva de terça a sábado.
- check: minutos do horario = 00 ou 30 (passo de 30 em 30 minutos).

### admins

| Campo | Tipo | Restrições |
|---|---|---|
| id | uuid | chave primária, default gen_random_uuid() |
| usuario_id | uuid | not null, unique, chave estrangeira para auth.users(id) |
| criado_em | timestamptz | not null, default now() |

A linha do dono não é criada pelo site: é criada no painel do Supabase, apontando para o usuário do Auth (rules/08).

## Relacionamentos

- categorias 1:N pratos (um prato pertence a uma categoria; a categoria tem vários pratos).
- auth.users 1:1 admins (cada usuário do Auth aparece na tabela admins no máximo uma vez; é isso que define quem é dono).
- reservas não se liga a nenhuma tabela de cliente: não existe tabela de clientes (LGPD: minimização; o briefing-02 não pede cadastro de cliente).

## Regras de negócio garantidas pelo banco

Das specs 002 e 003, viram restrição do banco as que não dependem da data de hoje:

- RND01 (002, RN01): as categorias são exatamente Entradas, Pratos, Sobremesas e Bebidas — garantidas pelos dados iniciais e pelo check na coluna nome de categorias.
- RND02 (002, RN03): preço em numeric(10,2), maior que zero.
- RND03 (002, RN05): destaque só pode ser "mais pedido", "vegetariano" ou nulo.
- RND04 (002, RN06): foto só de imagens/cardapio/.
- RND05 (003, RN01): pessoas entre 1 e 5.
- RND06 (003, RN03): reserva nunca em segunda-feira.
- RND07 (003, RN04 e RN05): horário só nas janelas de almoço (11h30–14h30, terça a domingo) ou jantar (18h30–22h, terça a sábado), de 30 em 30 minutos. Domingo aceita só almoço.
- RND08 (003, RN06): nome, telefone, data_reserva, horario e pessoas obrigatórios (not null); observacao com no máximo 200 caracteres.
- RND09 (003, RN08): os horários de funcionamento gerais não valem para reserva; vale só o que está nas restrições acima.

Ficam no site, por dependerem da data de hoje (rules/07): dia a partir de amanhã e no máximo 30 dias (003, RN02); recusar hoje e datas passadas; a orientação para ligar quando são mais de 5 pessoas; o aviso de que o telefone é guardado só para a reserva.

## Quem pode o quê (RLS + GRANT)

| Ação | Visitante (anon) | Dono (logado e em admins) | Outro usuário logado |
|---|---|---|---|
| Ler categorias | sim | sim | sim |
| Ler pratos (incluindo "acabou") | sim | sim | sim |
| Marcar/desmarcar "acabou" de um prato | não | sim (só a coluna acabou) | não |
| Enviar (inserir) reserva | sim | sim | sim |
| Ler reservas | não | sim | não |
| Mudar status da reserva | não | sim | não |
| Ler a tabela admins | não | só a própria linha | não |
| Criar/apagar categoria ou prato, mudar preço | não | não (só por migration) | não |

Detalhes de segurança:

- policies pelo menor privilégio; uma função `e_dono()` (security definer) verifica se o usuário logado está na tabela admins.
- Em pratos, o dono recebe GRANT de UPDATE apenas na coluna acabou (briefing-02: ele só tira o prato que acabou; não cadastra prato nem muda preço pelo painel).
- Em reservas, o visitante recebe GRANT de INSERT apenas nas colunas do formulário; SELECT e UPDATE são só do dono.
- O visitante (anon) nunca lê dados pessoais (rules/07): não lê reservas nem admins.

## Dados pessoais guardados e motivo (LGPD)

| Dado | Onde | Motivo |
|---|---|---|
| Nome da pessoa | reservas.nome | O dono precisa saber quem fez a reserva, para receber a mesa ("Preciso de nome", briefing) |
| Telefone | reservas.telefone | Único contato para o dono confirmar ou avisar mudança ("guardar o telefone dele só para a reserva", briefing-02) |

Nada mais é guardado: sem e-mail, sem CPF, sem cadastro de cliente (briefing-02: "Não quero e-mail, CPF, nada disso"). O site deve avisar o cliente que o telefone fica guardado só para a reserva.

## Dados iniciais (seed, em migration separada da estrutura)

Categorias: Entradas, Pratos, Sobremesas, Bebidas.

Pratos (exatamente os do briefing; "acabou" segue a coluna "Tem hoje?"):

| Categoria | Prato | Descrição | Preço | Destaque | Acabou | Foto |
|---|---|---|---|---|---|---|
| Entradas | Bolinho de bacalhau | 6 unidades, com limão | 34,00 | mais pedido | não | imagens/cardapio/bolinho-bacalhau.jpg |
| Entradas | Bruschetta de tomate | Pão italiano, tomate e manjericão | 26,00 | vegetariano | não | imagens/cardapio/bruschetta.jpg |
| Pratos | Parmegiana de frango | Com arroz, fritas e molho da casa | 46,00 | mais pedido | não | imagens/cardapio/parmegiana.jpg |
| Pratos | Risoto de cogumelos | Cogumelos frescos e parmesão | 52,00 | vegetariano | não | imagens/cardapio/risoto-cogumelos.jpg |
| Pratos | Peixe grelhado | Legumes salteados e arroz de ervas | 58,00 | — | sim | imagens/cardapio/peixe-grelhado.jpg |
| Sobremesas | Pudim de leite | Receita da família | 16,00 | mais pedido | não | imagens/cardapio/pudim.jpg |
| Sobremesas | Petit gâteau | Com sorvete de creme | 22,00 | — | não | imagens/cardapio/petit-gateau.jpg |
| Bebidas | Limonada suíça | 500 ml | 14,00 | — | não | imagens/cardapio/limonada-suica.jpg |

## Fora do escopo

- Criar a migration (fica para depois da aprovação desta spec; quem aprova cada migration sou você, no chat).
- Cadastro ou login de clientes; confirmação por e-mail ou WhatsApp.
- Cadastrar pratos novos, mudar preços, categorias ou textos pelo painel (briefing-02).
- Editar endereço e horário de funcionamento pelo painel (continuam no código).
- Pedidos, delivery ou pagamento; publicar o site.

## Critérios de aceite (testáveis)

- CA01. Depois das migrations, o banco tem exatamente as tabelas categorias, pratos, reservas e admins, com os campos e tipos descritos acima (conferir listando colunas e tipos).
- CA02. Os dados iniciais contêm exatamente 4 categorias e 8 pratos, com nome, descrição, preço, destaque, "acabou" e foto idênticos à tabela de seed (conferir item a item).
- CA03. Inserir prato com preço 0,00 ou negativo falha; com preço válido passa (RND02).
- CA04. Inserir prato com destaque "mais pedido" ou "vegetariano" passa; com qualquer outro texto falha (RND03).
- CA05. Inserir prato com foto fora de imagens/cardapio/ falha (RND04).
- CA06. Inserir reserva com 0, 6 ou -1 pessoas falha; com 1 e com 5 passa (RND05).
- CA07. Inserir reserva numa segunda-feira falha; na terça e no domingo passa (RND06).
- CA08. Numa terça-feira: 11h15 falha; 11h30, 14h30, 18h30 e 22h00 passam; 22h30 e 15h00 falham (RND07).
- CA09. Numa domingo: 14h30 passa; 18h30 falha (RND07).
- CA10. Reserva com observação de 200 caracteres passa; com 201 falha (RND08).
- CA11. Reserva sem nome, sem telefone, sem data, sem horário ou sem pessoas falha; sem observação passa. Status nasce "pendente" (RND08).
- CA12. Reserva com status "confirmada", "cancelada" ou "compareceu" passa; com outro texto falha.
- CA13. Prato com categoria inexistente falha (chave estrangeira).
- CA14. Visitante (anon): consegue ler categorias e pratos, consegue inserir reserva, NÃO consegue ler nem alterar reservas, NÃO consegue ler admins.
- CA15. Dono (usuário em admins): lê reservas, muda status, muda só a coluna "acabou" de pratos; tentar mudar preço ou nome do prato falha.
- CA16. Outro usuário logado (não está em admins): não consegue ler reservas, nem mudar status, nem mudar pratos, nem ler admins.

## Decisões sobre os pontos em aberto (combinadas antes da aprovação)

1. **Caminho das fotos**: sem barra inicial — "imagens/cardapio/...", como no briefing (o site junta com a pasta public/ na hora de exibir).
2. **Duplicidade de reserva**: pode. Não há restrição unique em reservas — a mesma pessoa pode reservar duas vezes o mesmo dia e horário.
3. **Nomes de status**: confirmados os quatro — 'pendente', 'confirmada', 'cancelada', 'compareceu' — e toda reserva nasce 'pendente'.
4. **Bloquear categorias fixas**: sim — check na coluna nome de categorias limita aos 4 nomes; categoria nova só por migration.
5. **Domingo 14h30 como início válido**: confirmado — vale a decisão da sessão 01 (14h30 conta como horário de INÍCIO válido).



