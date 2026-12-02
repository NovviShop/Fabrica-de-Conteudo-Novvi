# 06 · Vídeo animado (motion graphics, sem avatar)

Arquivo: `video-animado.mp4` (1080x1920, 30 fps, 43,05 s, H.264 + áudio). Frames de conferência em `frames/` (inicio, meio, uso, cta).

## Como foi feito
- Projeto Remotion em `videos/monetz-capital-giro/` (`src/Reel.tsx`, cenas em React/SVG, fonte Montserrat, cores da marca).
- Narração: voz sintética pt-BR `pt-BR-AntonioNeural` (edge-tts, gratuito), `--rate=+4%`, 42,4 s. Texto em `videos/monetz-capital-giro/narracao.txt`.
- Única mudança no texto falado: "Sou o Ricardo, da Monetz, aqui em Jaú." virou "Aqui na Monetz, em Jaú." (sem apresentação pessoal, a voz sintética não se passa pelo Ricardo). Nenhum corte foi necessário ("Sem boleto." mantido).
- Legendas queimadas geradas dos tempos da narração (`scripts/gen-captions.mjs` lê `public/narracao.vtt` e escreve `src/captions.ts`; também gera `narracao.srt`).
- Cenas: gancho "Antecipação ≠ capital de giro"; diferença (antecipação x Crédito Monetz, garantia nas vendas futuras); mecânica (maquininha, calendário de dias úteis com parcela diária, "Sem boleto" riscado, barra "até 20%" da venda diária no cartão como teto); reposição de estoque (prateleira em SVG) + "Sujeito a análise"; CTA.
- Área segura do Reels: conteúdo entre 250 px e 1570 px de altura. Logo sempre no canto superior direito (alinhar a capa do 04 também à direita, como apontou a revisão). Selo "Conteúdo gerado por IA" no canto superior esquerdo.
- Aviso legal fixo do início ao fim, 34 px, 2 linhas: `Crédito sujeito a análise. Monetz [PREENCHER: razão social e CNPJ]. Consulte condições.`
- Sem número de taxa, parcela, TSR, valor em R$ ou prazo. "20%" só como teto ("até 20%" / "vinte por cento da venda diária no cartão").
- CTA final: "Simulação sem compromisso", WhatsApp (11) 94280-2424, @monetz.jau.

## Música
"Corporate company introduction video", Bertsz, CC0 1.0. https://freesound.org/people/Bertsz/sounds/524308 (achada pelo Openverse). Volume 0.12 com fade. Arquivo em `videos/monetz-capital-giro/public/musica/`; créditos em `videos/monetz-capital-giro/CREDITOS.md`.

## Renderizar de novo
```
cd videos/monetz-capital-giro
npm install
npm run render
```
Gera `empresas/monetz/entregas/2026-12-02-capital-giro-fim-de-ano/video-animado.mp4`. Pré-visualizar: `npm run studio`.

## Pendências
- **[PREENCHER: razão social e CNPJ]** continua visível no aviso legal (constante `LEGAL` em `src/Reel.tsx`). Quando o dado chegar: editar `LEGAL` e rodar `npm run render`. Sem isso, não publicar.
- **Marcar como conteúdo com IA** na publicação ("Informações de IA" da Meta): a voz é sintética (a tela já traz o selo "Conteúdo gerado por IA").
- Confirmar com a Monetz que o teto de 20% está vigente (item já listado em `05-revisao.md`).
- Não publicado.
