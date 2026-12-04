# Modelo de dados — Restaurante Grilos

Estado do banco após as migrations aplicadas (versão 0.2): `20261202164703_modelo_inicial.sql` (estrutura), `20261202164911_seed_cardapio.sql` (dados iniciais), `20261203120001_ajuste_login_simplificado_pgcrypto.sql` (ajuste do login simplificado), `20261203120002_usuario_dono.sql` (usuario dono) e `20261204114506_corrigir_permissoes_login.sql` (permissões do servidor e função de login), aprovadas no chat conforme a rules/07.

## Tabelas

### categorias — as seções do cardápio
- **nome**: Entradas, Pratos, Sobremesas ou Bebidas (só esses 4; não pode repetir).
- **criado_em**: quando foi criada.

### pratos — o cardápio cadastrado
- **categoria_id**: a qual categoria pertence.
- **nome** e **descricao**: o que é o prato (não pode existir prato repetido na mesma categoria).
- **preco**: valor em reais, maior que zero, com 2 casas.
- **foto**: arquivo dentro de imagens/cardapio/.
- **destaque**: "mais pedido", "vegetariano" ou vazio.
- **acabou**: verdadeiro quando o prato acabou no dia. É o único campo que o dono muda pelo site.
- **criado_em** e **atualizado_em**: datas automáticas.

### reservas — as mesas reservadas
- **nome** e **telefone**: quem reservou e como falar com a pessoa (os únicos dados pessoais guardados).
- **data_reserva** e **horario**: quando. Nunca segunda-feira; só almoço 11h30–14h30 (terça a domingo) ou jantar 18h30–22h (terça a sábado); de 30 em 30 minutos.
- **pessoas**: de 1 a 5.
- **observacao**: recado opcional, até 200 caracteres.
- **status**: nasce "pendente"; o dono muda para confirmada, cancelada ou compareceu.
- **criado_em**: quando a reserva foi feita.

### usuarios — quem pode entrar no painel (login simplificado, spec 008)
- **email**: e-mail do dono (unico). Todo usuario e dono; nao existe cadastro pelo site.
- **senha**: apenas o hash bcrypt (pgcrypto), nunca em texto claro.
- **criado_em**: quando foi criado.

### sessoes — sessao ativa do painel (spec 008)
- **codigo**: codigo aleatorio unico que identifica a sessao (guardado no cookie httpOnly grilos_sessao).
- **usuario_id**: a qual usuario pertence.
- **expira_em**: quando a sessao expira (validade de 8 horas).
- **criado_em**: quando foi criada.

A tabela `admins` e a funcao `e_dono()` do Supabase Auth foram removidas (spec 008). A conferencia de login e feita pela funcao `verificar_login(email, senha)`, que devolve apenas o id do usuario (ou null). O visitante (anon) nunca lê usuarios nem sessoes.

## Quem pode o quê

| Ação | Visitante (anon) | Dono (logado e em usuarios) | Outro usuário logado |
|---|---|---|---|
| Ler categorias e pratos | sim | sim | sim |
| Marcar "acabou" num prato | não | sim (só essa coluna) | não |
| Enviar reserva | sim | sim | sim |
| Ler reservas | não | sim | não |
| Mudar status da reserva | não | sim (só essa coluna) | não |
| Ler a tabela usuarios | não | não (só o servidor confere o login) | não |
| Ler a tabela sessoes | não | não (sao confere a propria sessao) | não |
| Criar prato/categoria ou mudar preço | não | não (só por migration) | não |

## Permissões do servidor após a correção de 04/12/2026

- A função verificar_login confere a senha com os privilégios de seu proprietário (SECURITY DEFINER), usa search_path vazio e identifica explicitamente os schemas public e extensions. Ela devolve somente o identificador do usuário ou vazio; não devolve o hash da senha.
- Entre os papéis usados pela aplicação, somente service_role, utilizado pelo servidor com a chave secreta, pode executar essa função. PUBLIC, anon e authenticated não têm execução concedida por esta migration.
- O servidor pode consultar, criar e excluir sessões para implementar entrada, proteção do painel e saída.
- O servidor pode consultar categorias, pratos e reservas. As permissões de atualização concedidas são somente acabou nos pratos e status nas reservas.
- A migration não concede leitura direta de usuarios ao servidor; a conferência das credenciais acontece pela função.
- As tabelas continuam com RLS. A migration não concede novas permissões aos visitantes. Login próprio não transforma o navegador em um usuário do Supabase Auth: o servidor confere o cookie e a sessão antes de atender operações administrativas.
- Testes após a aplicação: login válido e inválido diferenciados corretamente; sessão de oito horas; logout remove cookie e invalida a sessão anterior. Leitura pública de usuarios, sessoes e reservas e execução pública de verificar_login recusadas.

## Dados iniciais no ar
- 4 categorias: Entradas, Pratos, Sobremesas, Bebidas.
- 8 pratos do briefing; Peixe grelhado entrou com "acabou" verdadeiro; os demais disponíveis.
- Usuario dono: dono@cantina.exemplo (senha como hash, nunca em texto claro).

## Regras que ficam no site (não no banco)
Dia da reserva a partir de amanhã e no máximo 30 dias; orientação para ligar (11) 4000-0000 quando são mais de 5 pessoas; aviso de que o telefone é guardado só para a reserva.
