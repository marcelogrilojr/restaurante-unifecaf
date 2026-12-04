# Spec 008 — Login simplificado do painel

Status: aprovada
Altera: 007 (o login do painel passa a ser o login simplificado da rules/08: sem Supabase Auth, tabelas usuarios e sessoes no banco, senha como hash)

## Problema e objetivo
A rules/08 define o login do painel como um login simplificado, somente para a aula: nao usamos o Supabase Auth. Os usuarios do painel ficam na tabela de usuarios; todo usuario e dono. Nao existe cadastro pelo site. A senha e guardada apenas como hash (pgcrypto), nunca em texto, e a conferencia e feita no servidor por uma funcao do banco que recebe email e senha e devolve apenas o id do usuario. O login certo cria uma sessao na tabela de sessoes, com um codigo aleatorio e validade de 8 horas, e define um cookie httpOnly, sameSite lax e secure em producao. Login errado mostra apenas "E-mail ou senha invalidos", sem dizer qual dos dois errou. Todas as rotas /admin, exceto /admin/login, exigem sessao: o proxy redireciona quem nao tem cookie e o servidor confere a sessao na tabela em cada pagina e acao. "Sair" apaga a sessao da tabela e o cookie.

## Requisitos
- R01. Tabelas usuarios (email, senha como hash) e sessoes (codigo, usuario_id, expira_em), criadas por migration (rules/07).
- R02. Funcao do banco verificar_login(email, senha) que devolve apenas o id do usuario (ou null), em security definer.
- R03. Rota /admin/login com formulario de email e senha, validada no servidor pela funcao verificar_login.
- R04. proxy.js protege todas as rotas /admin, exceto /admin/login, conferindo a sessao na tabela sessoes pelo cookie.
- R05. Em cada pagina e acao do /admin, o servidor confere a sessao na tabela; se invalida, mostra "Acesso negado".
- R06. Botao "Sair" apaga a sessao da tabela e o cookie, voltando ao login.
- R07. Nenhuma requisicao do navegador expõe sb_secret_ (a chave secreta roda apenas no servidor, rules/08).

## Regras de negocio
- RN01. Nao usamos o Supabase Auth (rules/08).
- RN02. Todo usuario da tabela usuarios e dono; nao existe cadastro pelo site (rules/08).
- RN03. A senha nunca e guardada nem registrada em texto: apenas o hash com pgcrypto (rules/08).
- RN04. Login errado mostra apenas "E-mail ou senha invalidos", sem dizer qual dos dois errou (rules/08).
- RN05. A sessao dura 8 horas e e identificada por um codigo aleatorio (rules/08).
- RN06. O cookie da sessao e httpOnly, sameSite lax e secure em producao (rules/08).
- RN07. Todas as rotas /admin, exceto /admin/login, exigem sessao valida (rules/08).
- RN08. "Sair" apaga a sessao e o cookie (rules/08).

## Fora do escopo
- Supabase Auth, recuperacao de senha por email e cadastro de clientes (rules/08).
- Login para producao: e didatico; em producao usa-se um servico de autenticacao pronto (rules/08).

## Critérios de aceite
- CA01. Visitante (sem login) que abre /admin ou qualquer rota /admin (exceto /admin/login) e levado para /admin/login (RN07).
- CA02. dono@cantina.exemplo com cantina2026 faz login em /admin/login e chega ao painel (RN01, RN03).
- CA03. Senha errada (ou email inexistente) mostra apenas "E-mail ou senha invalidos" (RN04).
- CA04. Botao "Sair" encerra a sessao: em seguida, /admin redireciona para /admin/login (RN08).
- CA05. Nenhuma requisicao feita pelo navegador (inspecao de rede) mostra sb_secret_ (RN07).
- CA06. O servidor confere a sessao na tabela sessoes em cada pagina e acao do /admin (RN05, RN07).
