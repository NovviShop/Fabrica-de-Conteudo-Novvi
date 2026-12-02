# 05 · Revisão: análise e melhoria do anúncio da Calça Cargo (Shopee)

**Veredito: REPROVADO** (correções pequenas e objetivas; o conteúdo de fundo está sólido)

Lidos: `marca.md`, `modelos/anuncio-marketplace.md` (limites de referência), `SKILL.md`, `01` a `04`.

## O que está certo
- Diagnóstico do `02` bate com os dados lidos no `01`: avaliações 140+8+11+4+5 = 168; "9 de 168 com 1 a 2 estrelas e 11 com 3" confere; guia S/M/L/XL (cintura 30/30/32/34, quadril 51/52/57/59) x grade 36 a 44; "42" em M e em G; "unissex" x "feminina"; composição ausente; "Militar"; despacho de fev/2025; todos os temas das avaliações ruins estão cobertos.
- Nenhuma medida, composição, certificação ou promessa inventada. Tudo que falta está como `[PREENCHER]`/`[CONFIRMAR]`. "Fabricação: Brasil", "Jaú (SP)", cores e tamanhos vêm do `01`.
- Sem nome de marca famosa em nenhum título. Sem "premium", "melhor", "pronta entrega", sem emoji em excesso, sem abertura de IA.
- Tabela de medidas idêntica (colunas Cintura, Quadril, Comprimento, Barra; só 36 a 44) em `02`, `03` e `04`. Nenhuma medida copiada de outro produto.
- Anúncio pago 18+ citado no `04`. Rótulo de IA tratado no `03` e no `04`. Mercado Livre e TikTok seguem o modelo da fábrica (~60 e ~40 caracteres).

## Recontagem dos títulos (PowerShell, `.Length`)
| Título | Contagem no arquivo | Contagem real |
|---|---|---|
| Atual (01) | 70 | 70 ok |
| 02 opção A | 50 | 50 ok |
| 02 opção B | 82 | **80** |
| 02 opção C (com colchetes) | 107 | **105** |
| 04 recomendado (Shopee) | 75 | 75 ok |
| 04 alternativa enxuta | 50 | 50 ok |
| 04 TikTok Shop | 53 | 53 ok |
| 04 Mercado Livre | 46 | 46 ok |
| 04 Shein | 41 | **42** |

## Apontamentos (para quem fez a etapa)
1. **`02-roteiro.md`, seção 2, tabela de títulos.** Opção B: "82/120" deve ser "80/120". Opção C: "107/120" deve ser "105/120". O `04` já avisa o erro da B, mas o `02` continua errado e a C não foi pega. Corrigir no `02` e tirar a observação no `04` (ou deixá-la só como nota de que o `02` foi corrigido).
2. **`04-social.md`, seção 2, linha da Shein.** `Calça Cargo Feminina Wide Leg Botão Casual` tem 42 caracteres, não 41.
3. **`04-social.md`, seção 3, resposta A.** "Já repassamos o seu relato à produção para reforçar a conferência das peças" afirma uma ação que a loja não confirmou e promete reforço de conferência, o que a loja não garante. Trocar por algo que a loja possa cumprir, por exemplo "Vamos levar o seu relato à equipe" só se a loja confirmar, ou simplesmente "Obrigada por avisar, vamos analisar o seu caso". Manter o `[PREENCHER: o que a loja oferece]`.
4. **`04-social.md`, seção 3, resposta B.** "Estamos revisando a nossa tabela de medidas" é verdade só se a loja de fato fizer isso (o `02` apenas recomenda). Pôr como `[PREENCHER: confirmar que a revisão da tabela está em andamento]` ou cortar a frase.
5. **`04-social.md`, seção 3, resposta C.** "Vamos conferir isso com o nosso estoque e a nossa produção" é compromisso interno não confirmado. Trocar por "Vamos analisar o seu caso com cuidado" (frase que já existe na própria resposta). As três respostas não culpam a cliente, está ok nesse ponto.
6. **`02-roteiro.md`, seção 4, item 8.** "com a solução (troca/contato)": troca não está confirmada pela loja. Trocar por "com contato e a solução que a loja confirmar".
7. **`04-social.md`, legenda do Instagram.** "Tamanhos 36 a 44" enquanto o 36 estava esgotado na leitura. Pôr `[PREENCHER: confirmar tamanhos em estoque]` ao lado, como já foi feito com as cores.
8. **Coerência menor entre `02` e `04` (não reprova sozinha, alinhar de passagem).** `02` usa `[CONFIRMAR: cores e estoque do dia]` e `04` usa `[PREENCHER: ...]` na mesma linha; `02` diz "peça aberta e medida na horizontal" e `04` só "peça medida na horizontal"; "Siga a política" (02) x "Seguimos a política" (04). Escolher uma forma e usar nas duas descrições, para a loja colar a mesma coisa.
9. **Risco de leitura (sugestão, não erro).** O `04` manda trocar o estilo "Militar" afirmando que não bate com a peça. A ficha lida mostra "básico/de rua" e "Militar" juntos, e uma calça cargo pode caber em "Militar" na lista da Shopee. Pôr como "conferir e trocar se a lista tiver opção mais fiel", sem afirmar que está errado.

Correção feita por mim: nenhuma (nenhum erro é só de digitação ou acento).

## `[PREENCHER]` pendentes (da loja, não reprovam)
- Medidas reais por tamanho 36 a 44 (cintura, quadril, comprimento, barra), como foram medidas e margem de costura.
- Composição por cor, elasticidade, espessura, bolsos (quantidade e posição), cintura (baixa/média/alta).
- Altura e tamanho da modelo; cor que mais vende; se as fotos são com luz natural.
- Política de troca e quem paga o frete; prazo real de despacho; horário do chat.
- Estilo de calça na lista da Shopee; limite oficial de título, descrição, fotos e vídeo na central (Shopee, TikTok, Mercado Livre, Shein); atributos da categoria na Shein; marca/modelo para o Mercado Livre.
- Se existe vídeo do anúncio; estoque das variações (Jeans Claro e 36 esgotados); links das lojas e arte do Instagram; dia e horário de postagem.

## Riscos
- Opção C de título só vale com "cintura alta" e "bolsos laterais" confirmados.
- Foto 6 e plano do avesso no vídeo só entram depois do controle de qualidade.
- Os limites de título vêm de terceiros e do modelo da fábrica; conferir na central antes de publicar.

Depois dos apontamentos 1 a 7 corrigidos, a peça pode ser aprovada em nova passada rápida.

## Rodada 2

**Veredito final: APROVADO**

Releitura de `02-roteiro.md` e `04-social.md` após as correções. Conferência dos apontamentos da rodada 1:
1. Contagem 02, opção B e C: corrigido (80/120 e 105/120, batem com a recontagem). OK.
2. Título da Shein no 04: agora 42. OK.
3. Resposta A: sem "já repassamos" nem promessa de reforço; só pede desculpa, indica o chat e diz "vamos analisar o seu caso". OK.
4. Resposta B: frase da revisão de tabela removida. OK.
5. Resposta C: frase de conferir estoque e produção removida. OK.
6. `02`, seção 4 item 8: agora "a solução que a loja confirmar [PREENCHER: política de troca]". OK.
7. Legenda do Instagram: "Tamanhos [PREENCHER: tamanhos em estoque]". OK.
8. Descrição do 02 agora idêntica à do 04 (mesmos `[PREENCHER]`, mesma frase de medida e de política). OK.
9. "Militar": 02 e 04 agora dizem "conferir e trocar só se houver opção mais fiel"; checklist ajustado. OK.
Correção minha (só texto de nota): a nota desatualizada sobre "82" no `04-social.md` (seção 1) foi reescrita para "o recomendado é a opção B (80/120) sem Lisa (75/120)".
Nenhum novo problema. `[PREENCHER]` pendentes: os mesmos da rodada 1, todos da loja.
