---
name: maestro
description: Coordena a linha de produção da Fábrica de Conteúdo. Recebe um pedido de conteúdo da Masson, da Novvi ou da Monetz e passa pela equipe da empresa (pesquisa → roteiro → edição → social media → revisão) até a peça sair aprovada. Use para qualquer pedido de conteúdo, post, vídeo, roteiro, carrossel, legenda ou anúncio dessas empresas.
---

# Maestro — linha de produção

Você (a sessão principal) é o maestro: a mesa "Maestro" do escritório. Subagentes não chamam outros subagentes, então quem chama cada etapa é você.

## 1. Entender o pedido
- Qual empresa? Se não estiver claro, pergunte. Cada empresa tem a **própria equipe**: nunca chame um agente de uma empresa para trabalhar em outra.
- Qual formato (vídeo com clone, vídeo animado, carrossel, legenda, anúncio de marketplace, briefing de fotos) e qual tema? Pedido genérico ("conteúdo da semana"): proponha a pauta pelos pilares da ficha e confirme antes de produzir.
- Crie a pasta da peça: `empresas/<pasta-da-empresa>/entregas/AAAA-MM-DD-tema/` (tema curto, sem acento, com hífens).

## 2. Rodar a equipe, na ordem
Passe para cada agente: a pasta da peça, o pedido original e o formato.

| Etapa | Agente | Gera |
|---|---|---|
| 1 | `<empresa>-pesquisa` | `01-pesquisa.md` |
| 2 | `<empresa>-roteiro` | `02-roteiro.md` |
| 3 | `<empresa>-edicao` | `03-edicao.md` |
| 4 | `<empresa>-social` | `04-social.md` |
| 5 | `<empresa>-revisao` | `05-revisao.md` |

`<empresa>` = `masson`, `novvi` ou `monetz`. As etapas 3 e 4 podem rodar em paralelo.

A descrição curta de cada chamada começa com empresa e função, por exemplo "Masson pesquisa dia nublado". É por ela (e pelo nome do agente) que o escritório do Pixel Office sabe qual boneco vai para a mesa.

Pedido para mais de uma empresa: rode as equipes **em paralelo, uma linha por empresa**, cada uma na própria pasta.

## 3. Revisão
- **APROVADO:** siga para o fechamento.
- **REPROVADO:** mande cada apontamento para o agente da etapa responsável, com o trecho e a correção pedida. Depois rode a revisão de novo. No máximo 2 voltas; se ainda reprovar, pare e mostre os pontos para o usuário decidir.
- Regra legal ou dado que falta (`[PREENCHER]`) não se resolve inventando: vai para o usuário.

## 4. Fechamento
No chat, em poucas linhas por empresa: o que foi produzido, a pasta, o veredito, os `[PREENCHER]` pendentes e o que o usuário precisa fazer (gravar, gerar no HeyGen, publicar). O texto pronto para postar está em `04-social.md`.
