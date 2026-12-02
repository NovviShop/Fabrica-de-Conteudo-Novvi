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
- `entregas/`: tudo o que foi produzido, uma pasta por peça ou lote, nomeada `AAAA-MM-DD-tema/`, com um arquivo por etapa (`01-pesquisa.md` … `05-revisao.md`).

Modelos compartilhados ficam em `modelos/`.

## Equipes (subagentes)

Cada empresa tem a **própria equipe**, com 5 funções, em `.claude/agents/`. As equipes não se misturam.

| Função | Masson | Novvi | Monetz | Gera |
|---|---|---|---|---|
| Pesquisa | `masson-pesquisa` | `novvi-pesquisa` | `monetz-pesquisa` | `01-pesquisa.md` (com fontes) |
| Roteiro | `masson-roteiro` | `novvi-roteiro` | `monetz-roteiro` | `02-roteiro.md` |
| Edição | `masson-edicao` | `novvi-edicao` | `monetz-edicao` | `03-edicao.md` (script HeyGen, cenas, telas, briefing de fotos) |
| Social media | `masson-social` | `novvi-social` | `monetz-social` | `04-social.md` (pronto para postar) |
| Revisão | `masson-revisao` | `novvi-revisao` | `monetz-revisao` | `05-revisao.md` (aprova ou reprova) |

Quem coordena é o **maestro**: a sessão principal, seguindo a skill `maestro`. Ele chama as etapas em ordem e devolve para correção o que a revisão reprovar. Pedido para mais de uma empresa: uma linha de produção por empresa, em paralelo.

Os agentes são gerados por `ferramentas/gerar_agentes.py`. Para mudar uma regra de função ou de empresa, edite o script e rode de novo:

```bash
python ferramentas/gerar_agentes.py .claude/agents
```

## Como trabalhar

1. Pedido de conteúdo: siga a skill `maestro`.
2. Identifique a empresa do pedido. Se não estiver claro, pergunte.
3. Campos marcados `PREENCHER` em `marca.md` ainda não foram informados. Não invente dados (telefone, preço, taxa, endereço, número de clientes): deixe `[PREENCHER: ...]` no texto e avise.
4. Escreva sempre em português do Brasil.

## Regras que valem para as três

- Vídeos com clone (HeyGen): só do avatar de uma pessoa real que autorizou o próprio clone. Nunca crie roteiro que imite outra pessoa ou celebridade.
- Conteúdo realista feito com IA deve ser sinalizado como IA na publicação (rótulo "Informações de IA" da Meta / "conteúdo gerado por IA" no TikTok).
- Nada de promessas que a empresa não pode provar (economia exata, aprovação garantida, "melhor do Brasil").

## Produzir o vídeo (Hypit)

A skill `hypit` (em `.claude/skills/hypit`, de [hypit-ai/hypit](https://github.com/hypit-ai/hypit)) transforma o pacote da etapa de edição (`03-edicao.md`) em vídeo: legendas, B-roll, motion graphics e geração com IA, ou clona a estrutura de um vídeo de referência. Ela precisa do executável `@hypit/hypit` (Node 22.15+), que a própria skill ajuda a instalar no primeiro uso. Geração por modelo é paga no serviço escolhido: combine conta e orçamento com o usuário antes de gastar. Ao clonar a estrutura de uma referência, troque pessoa, texto e marca: nada de copiar conteúdo de terceiros. A licença permite uso comercial próprio e os vídeos gerados são do usuário.

## Navegador (agent-browser)

A skill `agent-browser` (em `.claude/skills/`) permite abrir sites, tirar prints e pesquisar concorrentes e anúncios. Instalação: `npm i -g agent-browser`. Em ambientes que já têm Chromium (ex.: sessão na nuvem), aponte para ele em vez de baixar outro:

```bash
export AGENT_BROWSER_EXECUTABLE_PATH=/opt/pw-browsers/chromium
```

Na sessão na nuvem, cada site precisa estar liberado na rede do ambiente.

## Ver a fábrica trabalhando (Pixel Office, recomendado)

O [Pixel Office](https://github.com/fedevgonzalez/pixel-office) é uma versão mais completa do Pixel Agents: servidor próprio, pets e galeria. Ele lê as sessões em `~/.claude/projects/` sem instalar hooks. O mapa da fábrica usa só móveis embutidos, então não precisa do tileset pago.

```bash
# uma vez: clonar ao lado deste repo e compilar
git clone https://github.com/fedevgonzalez/pixel-office.git ../pixel-office
cd ../pixel-office && pnpm install && cd webview-ui && pnpm install && cd .. && pnpm build

# gerar e instalar o mapa da fábrica (faça backup de ~/.pixel-office/layout.json se já existir)
python ../fabrica-de-conteudo-novvi/ferramentas/pixel-office-layout.py fabrica.source.json
node tools/layout-tool.mjs compile fabrica.source.json ~/.pixel-office/layout.json

# rodar e abrir http://localhost:3300
node standalone-server.js
```

## Ver a fábrica trabalhando (Pixel Agents)

O [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) mostra cada sessão do Claude Code e cada subagente como um bonequinho num escritório em pixel art. Ele lê as sessões do computador onde roda, então precisa estar no mesmo computador do Claude Code:

- VS Code: instalar a extensão "Pixel Agents" e abrir o painel ao lado do terminal.
- Navegador: `npx pixel-agents` e abrir o endereço que ele imprimir.

O escritório (3 salas com 5 estações cada, mais a mesa do Maestro e o lounge) é gerado por `ferramentas/pixel-agents-layout.py`, que grava `~/.pixel-agents/layout.json`. Faça backup desse arquivo antes de rodar e recarregue a página depois:

```bash
python ferramentas/pixel-agents-layout.py ~/.pixel-agents/layout.json
```

Para ver o nome de cada estação, ligue *Show Areas* nas configurações do Pixel Agents. Os subagentes aparecem perto da sessão que os chamou, não na mesa da função.
