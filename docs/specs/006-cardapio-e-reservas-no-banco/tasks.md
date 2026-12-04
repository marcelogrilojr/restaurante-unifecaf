# Tasks — Spec 006 (Cardápio do banco e reserva gravada)

## Implementação

- [x] Criar `lib/supabase/cliente.js` (conexão navegador com Supabase)
- [x] Criar `lib/supabase/servidor.js` (conexão servidor com Supabase)
- [x] Criar `.env.example` (nomes das variáveis sem valores)
- [x] Criar `.env.local` (variáveis com valores — não commitar)
- [x] Modificar `app/componentes/cardapio.js` — ler pratos do Supabase
- [x] Modificar `app/componentes/form-reserva.js` — gravar reserva no banco, aviso de consentimento, observação 200 chars
- [x] Testar build e dev (`npm run build` passou com 0 erros)

## Testes (rules/03) — pendentes (requerem navegador e .env.local preenchido)

- [ ] Cardápio mostra 4 categorias e 8 pratos do banco (CA01)
- [ ] Mudar "acabou" no banco reflete no cardápio público (CA02)
- [ ] Reserva válida gravada com status "pendente" (CA03)
- [ ] Regras da spec 003 bloqueiam: 6 pessoas, hoje, dia 31+, segunda, horários inválidos, domingo jantar (CA04)
- [ ] Observação 200 aceita, 201 recusada, contador visível (CA05)
- [ ] Aviso de consentimento visível em 1280/768/375px (CA06)
- [ ] Banco indisponível mostra erro e não grava (CA07)
- [ ] Reserva não guarda campos extras (CA08)
- [ ] Testes de permissão no banco (anon, dono, outro usuário) — roteiros 2, 3, 4 da spec 004 (CA09)
- [ ] Formulário: label em todos os campos, 1280/768/375px, teclado, console limpo (CA10)

## Testes — auditoria de 04/12/2026 (sessão 04)

- Leitura real pelo navegador: 4 categorias e 8 pratos carregados; nenhuma imagem quebrada ou sem atributo alt. Conferência item a item dos dados do seed não foi repetida.
- Falha reproduzida no filtro: selecionar uma categoria oculta todos os blocos e deixa quatro botões ativos. O componente usa pilula.chave para objetos que têm id. Console acusa chave React ausente.
- Página pública sem transbordamento horizontal em 1280, 768 e 375 px; aviso de finalidade do telefone presente. Menu mobile abre e fecha e a âncora de reserva funciona.
- Formulário vazio mostra os cinco erros obrigatórios. Pessoas: 0 recusado; 1, 4 e 5 não geram erro desse campo; 6 mostra orientação para ligar.
- Datas relativas ao dia do teste: ontem e hoje recusados; amanhã, +29 e +30 aceitos pela validação de data; +31 recusado. Segunda-feira recusada e sem horários.
- Sábado: 11h30 a 14h30 e 18h30 a 22h, de 30 em 30 minutos. Domingo: apenas 11h30 a 14h30. Opções conferidas no DOM.
- Observação tem maxlength 200 e contador. Limites de persistência de 200/201 caracteres não testados.
- Nenhuma reserva inserida: durante os testes de fronteira o nome permaneceu vazio para bloquear a gravação. Persistência, mudança de status e estado acabou continuam pendentes.
- Leitura de usuarios com configuração pública negada; não houve teste de escrita nem leitura de dados pessoais. Demais testes de permissões e console limpo continuam pendentes ou falhando, sem concluir a spec.
