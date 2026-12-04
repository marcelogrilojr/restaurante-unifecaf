# tasks.md — Spec 004 (Modelo de dados)

## Checklist

- [x] plan.md aprovado
- [x] Migration de estrutura `modelo_inicial` criada e com o SQL escrito
- [x] Prévia `npx supabase db push --dry-run --remote` rodada e resumo mostrado
- [x] Migration de estrutura aplicada (após "aprovo a migration")
- [x] Migration `seed_cardapio` criada, prévia mostrada e aplicada (após "aprovo a migration")
- [ ] CA01: tabelas e campos conferidos no banco
- [ ] CA02: 4 categorias e 8 pratos conferidos item a item
- [ ] CA03 a CA13: restrições testadas (preço, destaque, foto, pessoas, segunda, horários, observação, obrigatoriedade, status, chave estrangeira)
- [ ] CA14 a CA16: permissões testadas (visitante, dono, outro usuário logado)
- [ ] docs/modelo-dados.md criado
- [ ] Status da spec mudado para "concluída" (só quando a rules/02 estiver toda atendida)
- [ ] Histórico da sessão registrado (rules/05)

## Testes

Roteiros executados conforme a rules/03 (o agente não abre o painel; os scripts são executados no SQL Editor do Supabase e os resultados registrados aqui).

### Roteiro 1 — Restrições (CA03 a CA13)
Script SQL com `set local role anon;` tentando inserções inválidas (preço 0, destaque inválido, foto fora da pasta, 0/6 pessoas, segunda-feira, 11h15, 22h30, domingo 18h30, 201 caracteres, campos vazios, status inválido, categoria inexistente) e válidas (limites exatos: 1 e 5 pessoas; 11h30, 14h30, 18h30, 22h00; 200 caracteres).
Resultado: pendente.

### Roteiro 2 — Visitante (CA14)
`set local role anon;` ler categorias e pratos (esperado: listar), inserir reserva (esperado: passar), ler reservas e admins (esperado: vazio/bloqueado), atualizar reserva (esperado: bloqueado).
Resultado: pendente.

### Roteiro 3 — Dono (CA15)
`set local role authenticated;` com jwt do usuário em admins: ler reservas (esperado: listar), mudar status (esperado: passar), mudar só acabou (esperado: passar), mudar preço/nome (esperado: bloqueado por GRANT de coluna).
Resultado: pendente.

### Roteiro 4 — Outro usuário logado (CA16)
`set local role authenticated;` com jwt de usuário que NÃO está em admins: ler reservas (vazio), mudar status/prato (bloqueado), ler admins (vazio).
Resultado: pendente.
