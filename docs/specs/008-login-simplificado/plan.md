# Plan 008 — Login simplificado do painel

## O que fazer
1. **Migration de ajuste do banco** — cria a extensão pgcrypto, remove a estrutura antiga do Auth (tabela admins e funcao e_dono com suas policies), cria as tabelas usuarios e sessoes, a funcao verificar_login, ativa o RLS e concede apenas as permissoes necessarias (rules/07 e rules/08).
2. **Migration do usuario dono** — insere dono@cantina.exemplo com a senha como hash (crypt com gen_salt 'bf'), nunca em texto (rules/08, RN03).
3. **Ajuste do codigo** — segue o tasks.md:
   - Criar lib/supabase/admin.js (cliente de servidor com SUPABASE_SECRET_KEY, somente servidor).
   - Reescrever proxy.js para conferir a sessao na tabela sessoes pelo cookie grilos_sessao (R04, RN07).
   - Reescrever app/admin/login/action.js: signIn chama verificar_login, cria a sessao e define o cookie; signOut apaga a sessao e o cookie (R03, R06).
   - Ajustar app/admin/login/page.js para mostrar "E-mail ou senha invalidos" quando o login falhar.
   - Ajustar app/admin/page.js e app/admin/cardapio/page.js para conferir a sessao pelo cookie, sem usar a tabela admins (R05).
   - Garantir que nenhuma requisicao do navegador exponha sb_secret_ (R07).
4. **Testes** — CA01 a CA05 da spec 008, em 1280px, 768px e 375px, navegacao pelo teclado e console sem erros (rules/03 e rules/04).

## Ordem de trabalho
spec 008 aprovada -> migration de ajuste (dry-run, aguardar "aprovo a migration", aplicar com --remote --yes) -> migration do usuario dono (mesmo ciclo) -> implementacao -> testes -> checks -> historico.
