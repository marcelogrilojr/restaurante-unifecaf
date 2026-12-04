# Regra 01 — Restrições (o que nunca fazer)

## Dados e segurança
- Nunca coloque senhas, chaves de acesso ou dados pessoais reais no código, na documentação ou no histórico.
- Não guarde nem envie dados de usuários além do que a spec pede.

## Tecnologia
- Não use tecnologia fora do docs/adr/0001-stack.md. Nunca adicione framework, biblioteca, pacote ou serviço externo por conta própria: proponha a mudança e espere aprovação.
- Não use nada da internet (imagens, fontes, CDN, mapas) se o ADR de stack não permitir.

## Conteúdo
- Não invente dados de negócio: nomes, pratos, preços, horários e textos vêm do docs/briefing.md e das specs.
- Use somente imagens da pasta imagens/. Nunca crie, baixe ou invente caminhos de imagem.

## Arquivos e comandos
- Nunca rode comandos no terminal sem explicar o que fazem e pedir aprovação.
- Nunca apague arquivos sem confirmação.
- Nunca altere uma spec aprovada (ver rules/06-especificacoes.md).
- Não crie arquivos ou pastas fora da estrutura definida no ADR de stack sem perguntar.