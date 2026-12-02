# Fábrica de Conteúdo

Repositório que funciona como uma "fábrica" com 3 mini empresas, cada uma produzindo conteúdo para redes sociais e marketplaces. O Claude atua como a equipe de criação: recebe um pedido, consulta a ficha da marca e entrega o conteúdo pronto para publicar.

## As 3 empresas

| Empresa | Pasta | Skill | Foco |
|---|---|---|---|
| Masson Energia Solar | `empresas/masson-energia-solar/` | `masson-conteudo` | Instagram: vídeos animados, vídeos com clone (HeyGen), carrosséis |
| Novvi | `empresas/novvi/` | `novvi-conteudo` | Fotos, títulos, legendas e anúncios: Shopee, TikTok Shop, Shein, Mercado Livre, Instagram |
| Monetz | `empresas/monetz/` | `monetz-conteudo` | Instagram: crédito/empréstimo em Jaú e região, vídeos com clone (HeyGen) |

Cada pasta de empresa tem:

- `marca.md`: quem é a empresa, tom de voz, público, o que pode e o que não pode dizer. **Ler sempre antes de criar.**
- `entregas/`: tudo o que foi produzido, um arquivo por peça ou lote, nomeado `AAAA-MM-DD-tema.md`.

Modelos compartilhados ficam em `modelos/`.

## Funcionários (subagentes)

Cada empresa tem um subagente em `.claude/agents/`: `masson`, `novvi` e `monetz`. Pedido de conteúdo de uma empresa vai para o subagente dela. Pedido para mais de uma empresa: dispare os subagentes em paralelo, um por empresa.

## Como trabalhar

1. Identifique a empresa do pedido. Se não estiver claro, pergunte.
2. Leia `empresas/<empresa>/marca.md` e o modelo de `modelos/` que corresponde ao formato.
3. Campos marcados `PREENCHER` em `marca.md` ainda não foram informados. Não invente dados (telefone, preço, taxa, endereço, número de clientes): deixe `[PREENCHER: ...]` no texto e avise.
4. Salve a entrega em `empresas/<empresa>/entregas/` e mostre um resumo no chat.
5. Escreva sempre em português do Brasil.

## Regras que valem para as três

- Vídeos com clone (HeyGen): só do avatar de uma pessoa real que autorizou o próprio clone. Nunca crie roteiro que imite outra pessoa ou celebridade.
- Conteúdo realista feito com IA deve ser sinalizado como IA na publicação (rótulo "Informações de IA" da Meta / "conteúdo gerado por IA" no TikTok).
- Nada de promessas que a empresa não pode provar (economia exata, aprovação garantida, "melhor do Brasil").

## Navegador (agent-browser)

A skill `agent-browser` (em `.claude/skills/`) permite abrir sites, tirar prints e pesquisar concorrentes e anúncios. Instalação: `npm i -g agent-browser`. Em ambientes que já têm Chromium (ex.: sessão na nuvem), aponte para ele em vez de baixar outro:

```bash
export AGENT_BROWSER_EXECUTABLE_PATH=/opt/pw-browsers/chromium
```

Na sessão na nuvem, cada site precisa estar liberado na rede do ambiente.

## Ver a fábrica trabalhando (Pixel Agents)

O [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) mostra cada sessão do Claude Code e cada subagente como um bonequinho num escritório em pixel art. Ele lê as sessões do computador onde roda, então precisa estar no mesmo computador do Claude Code:

- VS Code: instalar a extensão "Pixel Agents" e abrir o painel ao lado do terminal.
- Navegador: `npx pixel-agents` e abrir o endereço que ele imprimir.

No editor de Layout, crie 3 Áreas (Masson, Novvi, Monetz) para cada equipe ter sua mesa.
