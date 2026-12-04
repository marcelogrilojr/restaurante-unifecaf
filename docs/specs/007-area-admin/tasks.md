# Tasks — Spec 007 (Área do dono /admin)

## Implementação

- [x] Criar `proxy.js` (protege rotas /admin, exceto /admin/login)
- [x] Criar `app/admin/login/page.js` (formulário de login e/senha)
- [x] Criar `app/admin/login/action.js` (server actions signIn/signOut)
- [x] Criar `app/admin/page.js` (lista de reservas com status)
- [x] Criar `app/admin/cardapio/page.js` (lista de pratos com botão "acabou")
- [x] Botão "Sair" (encerra sessão)
- [x] Conferência de admin na tabela `admins` em cada página/ação
- [x] Testar build (`npm run build` passou com 0 erros)

## Testes (rules/03) — CA01 a CA10 — pendentes (requerem navegador e .env.local preenchido)

- [x] CA01: visitante sem login é redirecionado para /admin/login
- [ ] CA02: usuário logado não admin vê "Acesso negado"
- [x] CA03: dono faz login e chega à lista de reservas
- [ ] CA04: lista mostra reservas de hoje e próximas, ordem dia/horário
- [ ] CA05: mudar status da reserva (confirmada/cancelada/compareceu/pendente)
- [x] CA06: marcar "acabou" no prato reflete no banco e no cardápio público
- [ ] CA07: não é possível mudar preço/nome/descrição pelo painel
- [ ] CA08: "Sair" encerra sessão e redireciona para /admin/login
- [ ] CA09: testes de permissão no banco (anon, dono, outro usuário)
- [ ] CA10: responsivo 1280/768/375px, teclado, console limpo

## Testes — auditoria de 04/12/2026 (sessão 04)

- Sem sessão, /admin e /admin/cardapio redirecionam para /admin/login, confirmado por HTTP e navegador real.
- O login atual é o da spec 008; testes antigos de Supabase Auth/admins não descrevem o fluxo atual. Nenhuma spec aprovada foi alterada.
- Entrada bloqueada pelo banco: verificar_login retorna 42501 (permission denied for table usuarios). Listagem autenticada, logout, alteração de status e de acabou não puderam ser validados.
- Inspeção: app/admin/page.js e app/admin/cardapio/page.js são componentes de servidor que passam onClick aos botões. As funções de mutação não são Server Actions, usam alert e não conferem novamente a sessão. Defeito identificado no código; renderização autenticada não foi alcançada para reproduzi-lo em execução.
- Nenhuma operação de escrita ou migration executada. Status da spec preservado.

## Testes após correção de permissões — 04/12/2026 (sessão 06)

- Migration aprovada da spec 008 aplicada: login válido chega a /admin e a tabela de reservas renderiza. Nenhum dado de cliente foi registrado nas saídas de teste.
- Botão Sair testado; cookie removido e reutilização da sessão encerrada redireciona para /admin/login.
- /admin/cardapio foi alcançado com sessão válida e falhou ao renderizar: erro React por event handlers em componente de servidor. O diagnóstico por inspeção da sessão 04 foi confirmado em execução.
- Painel de reservas testado em 1280/768/375 px: sem transbordamento nas duas primeiras larguras; em 375 px, documento com 630 px de largura. CA10 não atendido.
- Nenhum status de reserva ou estado de prato alterado. Testes de mutação e demais critérios continuam pendentes; nenhuma conclusão da spec.

## Correção dos botões — 04/12/2026 (sessão 07)

### Implementação

- [x] Substituir onClick nas páginas de reservas e cardápio por formulários com Server Actions.
- [x] Criar uma conexão nova e conferir a sessão novamente dentro de cada ação de atualização.
- [x] Validar identificadores, os quatro status e os valores true/false de disponibilidade antes de gravar.
- [x] Atualizar somente status de reservas e acabou de pratos, revalidar a página e apresentar mensagens genéricas em erros.
- [x] Conter a rolagem horizontal da tabela e permitir quebra das linhas de pratos no celular; corrigir a classe CSS de compareceu.
- [x] npm run build concluído com exit 0 após os ajustes finais.

### Testes executados

| Verificação | Resultado |
|---|---|
| Login e renderização | /admin abre a tabela, inclusive com reserva existente; /admin/cardapio renderiza os 8 pratos. Sem o erro de event handlers. |
| Larguras | Ambas as páginas testadas no Edge headless em 1280, 768 e 375 px, sem transbordamento horizontal do documento. A tabela tem região própria de rolagem, focalizável pelo teclado. |
| Disponibilidade | Peixe grelhado alternado e depois restaurado ao estado original. Alteração confirmada no banco e no site público. Restauração testada por Tab e Enter. |
| Limite de campos | Enviado campo extra preco no formulário de prato. Somente acabou mudou; preço, nome e demais campos de negócio permaneceram iguais. |
| Status de reserva | Reenviado o status já atual de uma reserva existente: ação concluída e retorno ao painel. Não testada sequência de transições em dados de cliente. |
| Dados inválidos | ID malformado/ausente, status fora da lista e disponibilidade inválida retornam erro de validação. A mensagem é exibida com role=alert. |
| Registro inexistente | Os quatro status permitidos e a atualização de prato foram enviados com UUID de teste inexistente; erro de atualização tratado, sem criar registros ou indicar sucesso falso. |
| Sem sessão | POST direto da ação com cookie inválido e com sessão já encerrada redireciona a /admin/login. |
| Logout | Botão Sair encerra a sessão; acesso posterior ao cardápio administrativo retorna ao login. |
| Console e rede | Verificação final somente das páginas administrativas: nenhum erro de console ou exceção. Nenhum prefixo de chave secreta nos corpos de resposta coletados. |

Nenhuma migration ou dependência nova. Não foram criadas reservas nem alterado o valor do status de clientes. A disponibilidade original do prato foi restabelecida e as sessões de teste foram removidas.

Pendências fora desta correção: sequência completa de transições de status com reserva fictícia, demais testes de permissões e listagem, filtro público do cardápio e divergências de documentação já registradas. Spec permanece rascunho; sem conclusão global.

## Navegação do painel — 04/12/2026 (sessão 08)

- Incluídos links Reservas (/admin) e Cardápio (/admin/cardapio) no topo de ambas as páginas com next/link, identificação da área de navegação e aria-current na página atual.
- Estilos com quebra de linha e foco visível, usando as cores já definidas no ADR de design.
- Build passou (exit 0). Edge headless: após login, Tab e Enter no link Cardápio abrem a lista dos 8 pratos; clicar em Reservas retorna ao painel e atualiza a indicação da página atual.
- Ambas as páginas testadas em 1280/768/375 px, com os dois links visíveis, sem transbordamento horizontal do documento e sem erros de console nas páginas administrativas.
- Logout testado ao final; acesso ao cardápio sem sessão redireciona ao login. Não foram alteradas reservas ou pratos.
- Correção de acesso à funcionalidade existente; nenhuma migration, pacote ou regra de negócio nova. Demais pendências da spec permanecem.
