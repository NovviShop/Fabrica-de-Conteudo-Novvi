// Gera src/captions.ts a partir de public/narracao.vtt (tempos por frase, divididos por tamanho do trecho)
import fs from 'node:fs';
const vtt = fs.readFileSync('public/narracao.vtt', 'utf8').split(/\r?\n\r?\n/).filter((b) => b.includes('-->'));
const t = (s) => { const [h, m, r] = s.split(':'); return +h * 3600 + +m * 60 + +r.replace(',', '.'); };
const sents = vtt.map((b) => { const l = b.trim().split(/\r?\n/); const [a, z] = l[1].split(' --> '); return { start: t(a), end: t(z), text: l.slice(2).join(' ') }; });
const chunks = [
  ['Antecipar cartão e *capital de giro*', 'não são a mesma coisa.'],
  ['Aqui na Monetz, em Jaú.'],
  ['A *antecipação* adianta venda já feita.'],
  ['O *Crédito Monetz* é dinheiro novo,', 'com garantia nas vendas futuras no cartão.'],
  ['A parcela é fixa e sai *todo dia útil*,', 'direto da venda no cartão.'],
  ['*Sem boleto.*'],
  ['Limitada a *vinte por cento* da venda', 'diária no cartão.'],
  ['Serve pra repor estoque', 'no fim de ano.'],
  ['Tudo passa por *análise*, e os custos', 'vêm explicados antes de assinar.'],
  ['Faz sentido pro seu comércio?'],
  ['Peça uma *simulação sem compromisso*', 'no WhatsApp, o número está na tela.'],
  ['Crédito sujeito a análise.'],
];
const out = [];
sents.forEach((s, i) => {
  const parts = chunks[i];
  const strip = (x) => x.replace(/\*/g, '');
  if (strip(parts.join(' ')) !== s.text) throw new Error('texto difere na frase ' + i + ': ' + s.text);
  const total = parts.reduce((a, p) => a + strip(p).length, 0);
  let cur = s.start;
  parts.forEach((p) => { const d = ((s.end - s.start) * strip(p).length) / total; out.push({ from: +cur.toFixed(3), to: +(cur + d).toFixed(3), text: p }); cur += d; });
});
fs.writeFileSync('src/captions.ts', `export const SENTENCES = ${JSON.stringify(sents.map((s) => ({ start: s.start, end: s.end })))};\nexport const CAPTIONS: {from: number; to: number; text: string}[] = ${JSON.stringify(out, null, 1)};\n`);
fs.writeFileSync('narracao.srt', out.map((c, i) => { const f = (x) => new Date(x * 1000).toISOString().substr(11, 12).replace('.', ','); return `${i + 1}\n${f(c.from)} --> ${f(c.to)}\n${c.text.replace(/\*/g, '')}\n`; }).join('\n'));
