# Regra 08 — Segredos e acesso

## Variáveis de ambiente
- Endereços e chaves ficam em .env.local, nunca no código, na documentação, no histórico ou nas respostas.
- Nunca leia, mostre ou copie o conteúdo de .env.local.
- .env.example lista os nomes das variáveis, sempre sem valores. Atualize-o quando criar uma variável nova.

## Chaves do Supabase
- No navegador (site público), só NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (sb_publishable_...).
- SUPABASE_SECRET_KEY (sb_secret_...) só em código que roda no servidor (server actions, rotas e componentes de servidor), para o login e o painel do dono. Nunca em componente do navegador e nunca com o prefixo NEXT_PUBLIC_.
- Não use as chaves legadas (anon e service_role, longas, começando com eyJ).

## Login do painel (simplificado, só para a aula)
- Não usamos o Supabase Auth. Os usuários do painel ficam na tabela de usuários; todo usuário é dono. Não existe cadastro pelo site.
- A senha nunca é guardada nem registrada em texto: só o hash (pgcrypto). A conferência é feita no servidor, por uma função do banco que recebe e-mail e senha e devolve só o id do usuário.
- Login certo cria uma sessão na tabela de sessões, com um código aleatório e validade de 8 horas, e um cookie httpOnly, sameSite lax e secure em produção.
- Login errado mostra só "E-mail ou senha inválidos", sem dizer qual dos dois errou.
- Todas as rotas /admin, exceto /admin/login, exigem sessão: o proxy redireciona quem não tem cookie, e o servidor confere a sessão na tabela em cada página e ação.
- "Sair" apaga a sessão da tabela e o cookie.
- Este login é didático. Não o recomende para produção: no mundo real, use um serviço de autenticação pronto (como o Supabase Auth).

## Git
- Antes de cada commit, confira com git status que nenhum segredo, dado pessoal ou pasta gerada (node_modules, .next) vai junto.
- Nunca faça commit nem push sem a minha aprovação.