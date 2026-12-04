# Tasks — Spec 008 (Login simplificado do painel)

## Migrations (rules/07 e 08)
- [x] Criar migration de ajuste do banco (pgcrypto, usuarios, sessoes, verificar_login, drop admins/e_dono)
- [x] Dry-run da migration de ajuste (npx supabase db push --dry-run --remote) e aguardar "aprovo a migration"
- [x] Aplicar migration de ajuste (npx supabase db push --remote --yes)
- [x] Criar migration do usuario dono (dono@cantina.exemplo, senha como hash)
- [x] Dry-run da migration do usuario dono e aguardar "aprovo a migration"
- [x] Aplicar migration do usuario dono (npx supabase db push --remote --yes)

## Implementacao (rules/08)
- [x] Criar lib/supabase/admin.js (cliente de servidor com SUPABASE_SECRET_KEY)
- [x] Reescrever proxy.js para conferir sessao na tabela sessoes via cookie grilos_sessao
- [x] Reescrever app/admin/login/action.js (signIn verifica via verificar_login e cria sessao; signOut apaga sessao e cookie)
- [x] Ajustar app/admin/login/page.js (mostra erro "E-mail ou senha invalidos")
- [x] Ajustar app/admin/page.js (conferir sessao via cookie; nao usar admins)
- [x] Ajustar app/admin/cardapio/page.js (conferir sessao via cookie; nao usar admins)
- [x] Garantir que nenhuma requisicao do navegador exponha sb_secret_ (SUPABASE_SECRET_KEY só no servidor, nunca com NEXT_PUBLIC_)

## Testes (rules/03) — CA01 a CA05 (executar no navegador apos npm run dev)
- [x] CA01: visitante sem login e redirecionado para /admin/login (1280/768/375px)
- [x] CA02: dono@cantina.exemplo / cantina2026 abre o painel
- [x] CA03: senha errada mostra "E-mail ou senha invalidos"
- [ ] CA04: "Sair" encerra sessao e redireciona para /admin/login
- [ ] CA05: nenhuma requisicao do navegador mostra sb_secret_
- [ ] Console sem erros; navegacao pelo teclado; labels e alt-text (rules/04)

## Resultados dos testes (registrar apos execucao)
- CA01: ...
- CA02: ...
- CA03: ...
- CA04: ...
- CA05: ...

## Testes — auditoria de 04/12/2026 (sessão 04)

Sem alterações no código ou no banco. Testes em Edge headless real, com Next dev em execução e rede liberada após autorização no chat.

| Critério | Resultado observado |
|---|---|
| CA01 | Atendido nos acessos sem sessão a /admin e /admin/cardapio. /admin/inexistente também redireciona por HTTP 307 para /admin/login. |
| CA02 | Não atendido. A credencial de teste da spec retorna a mensagem genérica de erro, permanece em /admin/login e não cria cookie. A chamada RPC com a configuração do servidor retorna 42501: permission denied for table usuarios. |
| CA03 | A mensagem genérica aparece para e-mail inexistente e senha inválida. Validação parcial: o mesmo erro também encobre a falha de permissão do banco; não comprova autenticação correta. |
| CA04 | Pendente: não foi possível entrar nem criar sessão; o botão Sair não ficou acessível. |
| CA05 | Nenhum prefixo de chave secreta encontrado nos corpos de respostas de documento, script, Fetch e XHR que puderam ser lidos no fluxo público e de login. Fluxos autenticados permanecem pendentes. |
| CA06 | Parcial por inspeção: páginas e proxy consultam sessões e validade; as mutações dos painéis são onClick em componentes de servidor, sem Server Actions e sem nova conferência de sessão por operação. |

- Login sem transbordamento horizontal em 1280, 768 e 375 px; teclado percorre E-mail, Senha e Entrar. Campos visíveis têm label no código.
- Console da página pública apresentou erro React de chave ausente na lista de filtros do cardápio. Check de console limpo não atendido.
- O servidor Supabase respondeu 403/42501 nas leituras de categorias, pratos e usuarios com a configuração secreta; a chave pública leu categorias e pratos com HTTP 200 e teve a leitura de usuarios negada.
- As variáveis foram carregadas pelo processo apenas para os testes autorizados; nenhum valor foi registrado. O bloqueio inicial de rede EACCES foi superado com autorização e não explica o erro 42501 observado depois.
- A migration de login não declara SECURITY DEFINER na função verificar_login, embora R02 o exija. Não houve criação ou aplicação de migration nesta auditoria.
- Status da spec preservado: os checks da rules/02 ainda não foram atendidos.

## Correção de permissões — 04/12/2026 (sessão 05)

- [x] Criar migration nova pelo CLI: 20261204114506_corrigir_permissoes_login.sql.
- [x] Preparar verificar_login com SECURITY DEFINER, search_path vazio e nomes de schema explícitos, conforme R02.
- [x] Restringir execução da função ao service_role e conceder as permissões mínimas do painel e das sessões ao servidor.
- [x] Rodar npx supabase db push --dry-run --remote: exit 0, somente a migration nova listada, nenhum seed ou role pendente. A prévia lista alterações pendentes; não comprova execução do SQL nem autenticação funcional.
- [x] Receber a frase "aprovo a migration" no chat após apresentação da prévia (rules/07).
- [x] Aplicar a migration aprovada no banco remoto.
- [x] Atualizar o modelo de dados após aplicação e retestar login, sessão, acesso público e logout.

Na preparação da sessão 05 nenhuma alteração remota foi executada; a aprovação específica ainda estava pendente naquele momento. A aprovação, a aplicação e os testes posteriores estão registrados abaixo. Spec permanece aprovada, sem conclusão global.

## Testes após aplicação — 04/12/2026 (sessão 06)

A preparação acima descreve a sessão 05. Na sessão 06 o usuário escreveu "aprovo a migration" e a migration 20261204114506_corrigir_permissoes_login.sql foi aplicada com npx supabase db push --remote --yes (exit 0). Prévia posterior confirmou upToDate=true e migrations=[].

| Critério | Resultado atual |
|---|---|
| CA01 | Atendido nos acessos sem sessão já verificados e repetido em /admin; destino /admin/login. |
| CA02 | Atendido: credencial da spec entra em /admin e mostra a tabela de reservas. RPC com configuração do servidor retorna 200 e usuário encontrado, sem registrar identificadores. |
| CA03 | Atendido: senha errada e e-mail inexistente permanecem no login com a mensagem genérica. RPC com senha errada retorna 200 sem usuário. |
| CA04 | Atendido no encerramento da sessão: botão Sair funciona, cookie removido; recolocar o cookie anterior não recupera acesso e /admin redireciona ao login. O código retorna ao site público, divergência de destino em relação ao R06 da spec permanece. |
| CA05 | Nenhum prefixo de chave secreta encontrado nos corpos de respostas legíveis coletados no fluxo de login, painel, saída e tentativa de reutilização de sessão. |
| CA06 | Parcial: proxy e páginas validam a sessão; operações administrativas ainda usam onClick em componentes de servidor, problema fora da alteração de permissões. |

- Cookie confirmado: httpOnly=true, sameSite=Lax, validade aproximada de 8 horas. Secure=false no ambiente local de desenvolvimento; execução em produção não foi testada.
- Configuração pública: leituras de usuarios, sessoes e reservas recusadas com HTTP 401; execução de verificar_login recusada com HTTP 401.
- Console não está limpo ao visitar /admin/cardapio: erro React de event handlers em componente de servidor confirmado em execução; zero pratos renderizados nessa rota.
- Tabela de reservas sem transbordamento em 1280 e 768 px. Em 375 px, documento chega a 630 px de largura; responsividade do painel pendente.
- Testes não alteraram reservas, pratos, senhas ou usuários. Somente a sessão criada pelo login de teste foi criada e apagada pelo logout.
- Nenhuma alteração no código de aplicação nesta sessão. Spec permanece aprovada, sem conclusão global pelos checks da rules/02.

## Proteção das ações e erro de renderização — 04/12/2026 (sessão 07)

- Substituídos os event handlers de reservas e cardápio por Server Actions usadas em formulários. Cada uma cria a conexão de servidor e consulta a validade da sessão antes da atualização (CA06).
- Removidos os alert e onClick dessas páginas. Não foi adicionado componente de navegador com acesso à chave secreta.
- IDs e valores recebidos são validados; erros de gravação e registro inexistente retornam mensagens genéricas no painel, sem detalhes internos.
- Testes reais: login abre o painel com reserva existente e os 8 pratos; POST direto com cookie inválido ou sessão encerrada é redirecionado ao login; logout funciona; nenhuma chave secreta encontrada nas respostas coletadas.
- Verificação final das páginas administrativas em 1280/768/375 px: sem transbordamento do documento, sem erros no console e sem exceções. Botão de disponibilidade ativado por teclado e estado original do prato restaurado.
- Build final passou. Não houve alteração de migration, senha ou usuário nesta correção.
- O filtro público ainda apresenta o erro React de key já registrado na sessão 04. A divergência de destino do logout em relação a R06 e os demais checks globais não foram tratados; a spec não foi concluída.
