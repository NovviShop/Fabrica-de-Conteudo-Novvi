# 06 · Vídeo animado — "Quanto tempo dura um sistema de energia solar?"

Arquivo: `video-animado.mp4` (1080x1920, 30 fps, H.264 + AAC). Duração final: 37,06 s (narração de 35,6 s). Sem avatar nem pessoa real.

## Como foi feito
- Projeto Remotion em `videos/masson-vida-util/` (`src/VidaUtil.tsx`). Formas e ícones em SVG/código, nas cores da marca (`#F2C200`, `#0C0C0A`, `#F4F0ED`), fonte Montserrat (sans geométrica larga).
- Narração: texto falado do `02-roteiro.md`, sem mudar palavras (`texto.txt`), com voz sintética `pt-BR-AntonioNeural` (edge-tts), ritmo normal. Não imita o Ricardo Masson.
- 5 cenas do `03-edicao.md`: gancho com sol (0–4,7 s), placas com "25 anos" (4,7–12,9 s), placas > inversor > casa (12,9–20,1 s), escudo/garantia (20,1–26,1 s) e CTA (26,1–37 s).
- Legendas queimadas nos blocos do `03-edicao.md`, com palavras-chave em amarelo-ouro. Tempos: limites de frase reais do edge-tts, divididos por tamanho do bloco (sincronia aproximada, não palavra a palavra).
- Área segura: nada importante acima de 250 px nem abaixo de 350 px; legenda entre 1250 e 1500 px.
- Apontamento 3 da revisão resolvido: na cena do CTA a legenda é escondida, então o telefone não disputa espaço. Consequência: a fala final ("Faça a avaliação gratuita: chame no WhatsApp...") fica sem legenda, coberta pelo texto do CTA. O bloco 1 também não tem legenda (repete o texto grande do gancho).
- Números na tela: só "25 anos" e o telefone (14) 99874-5994. CTA: "Avaliação gratuita", WhatsApp, @MassonEnergiaSolar, "Link na bio".

## Música e créditos
"Tropicorp Advertisement", code_box, CC0, via Openverse/Freesound: https://freesound.org/people/code_box/sounds/561190. Volume 0,12, fade in e out. Detalhes em `videos/masson-vida-util/public/musica/CREDITOS.md`.

## Renderizar de novo
```
cd videos/masson-vida-util
npm install
npm run render
```
(saída direto nesta pasta). Prévia: `npm start`. Para refazer a voz: `uv run --no-project --with edge-tts edge-tts --voice pt-BR-AntonioNeural --file texto.txt --write-media public/narracao.mp3`; se a duração mudar, ajustar os tempos em `T` e `SENTENCES` no `VidaUtil.tsx`.

## Frames conferidos
`frames/t1.png` (início), `t8.png`, `t18.png` (meio), `t23.png`, `t33.png` (CTA): texto legível, sem corte e sem sobreposição.

## Antes de publicar
- A voz é sintética (IA): marcar "Informações de IA" na publicação.
- Conferir o telefone na tela. `[PREENCHER: link da bio]` continua pendente (só bio e legenda).
