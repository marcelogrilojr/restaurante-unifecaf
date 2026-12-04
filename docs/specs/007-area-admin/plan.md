# Plan 007 — Área do dono (/admin)

## O que fazer (depende da spec 006 concluída)

1. **Criar `proxy.js`** — protege todas as rotas `/admin`, exceto `/admin/login`; sem sessão, redireciona para `/admin/login` (rules/08).
2. **Criar `app/admin/login/page.js`** — formulário de e-mail e senha, login pelo Auth do Supabase no servidor (R01).
3. **Criar `app/admin/page.js`** — lista de reservas de hoje e das próximas datas, ordem de dia e horário, mostrando nome, telefone, dia, horário, pessoas, observação e status (R03).
4. **Mudar status da reserva** — em cada reserva, botões para confirmada, cancelada, compareceu e pendente; grava apenas a coluna `status` na tabela `reservas` (R04, RN05).
5. **Criar `app/admin/cardapio/page.js`** — lista dos pratos com estado "acabou"; botão que liga/desliga o "acabou" de cada prato; grava apenas a coluna `acabou` na tabela `pratos` (R05, RN06).
6. **Conferência de administrador** — em cada página e ação do `/admin`, o servidor confere se o usuário está na tabela `admins`; se não, mostra "Acesso negado" (R06, RN03).
7. **Botão "Sair"** — encerra a sessão e volta ao site público (R07).
8. **Visual** — segue o ADR 0002 (cores, fontes do sistema), responsivo também para celular (R08).
9. **Testes** — CA01 a CA10 da spec 007, incluindo testes de permissão no banco (visitante, dono, outro usuário logado).

## Ordem de trabalho

spec 006 concluída → spec 007 aprovada → este plan.md → tasks.md → implementação → testes → checks → histórico.
