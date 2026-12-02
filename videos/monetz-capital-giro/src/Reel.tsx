import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {CAPTIONS, SENTENCES} from './captions';

const {fontFamily} = loadFont('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin', 'latin-ext']});

export const FPS = 30;
export const DURATION = 1290; // 43 s
const NAVY = '#012B41';
const YEL = '#FFC904';
const GOLD = '#B59F65';
const WHITE = '#FFFFFF';
const LEGAL = 'Crédito sujeito a análise. Monetz [PREENCHER: razão social e CNPJ]. Consulte condições.';
const s = (sec: number) => Math.round(sec * FPS);
void SENTENCES;
// cenas (segundos), alinhadas às frases da narração
const SC = {hook: [0, 4.1], dif: [4.1, 14.9], mec: [14.9, 25.0], uso: [25.0, 35.2], cta: [35.2, 43]} as const;

// entrada com spring; "start" em segundos absolutos do vídeo. Funciona dentro de Sequence porque
// usamos o frame global passado por contexto abaixo.
const GlobalFrame = React.createContext(0);
const useG = () => React.useContext(GlobalFrame);
const useIn = (start: number, cfg = {damping: 14, stiffness: 120}) => {
  const g = useG();
  return spring({frame: g - s(start), fps: FPS, config: cfg});
};
const fadeOut = (frame: number, end: number, d = 6) =>
  interpolate(frame, [end - d, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Scene: React.FC<{range: readonly [number, number]; children: React.ReactNode}> = ({range, children}) => {
  const [a, b] = range;
  return (
    <Sequence from={s(a)} durationInFrames={s(b - a)} layout="none">
      <SceneInner dur={s(b - a)}>{children}</SceneInner>
    </Sequence>
  );
};
const SceneInner: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const frame = useCurrentFrame();
  const o = Math.min(interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'}), fadeOut(frame, dur));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/* ---------- ícones SVG ---------- */
const Maquininha: React.FC<{scale?: number}> = ({scale = 1}) => {
  const p = useIn(15.2);
  const g = useG();
  const swipe = interpolate(g - s(15.6), [0, 20, 40], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <svg width={300 * scale} height={430 * scale} viewBox="0 0 300 430" style={{transform: `scale(${0.6 + 0.4 * p})`, opacity: p}}>
      <rect x="20" y="10" width="260" height="410" rx="34" fill={WHITE} />
      <rect x="45" y="40" width="210" height="100" rx="14" fill={NAVY} />
      <text x="150" y="102" textAnchor="middle" fontSize="38" fontWeight="800" fill={YEL} fontFamily={fontFamily}>cartão</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <rect key={r + '-' + c} x={55 + c * 70} y={170 + r * 62} width="56" height="46" rx="10" fill={r === 2 && c === 1 ? YEL : '#D9E1E5'} />),
      )}
      <rect x="45" y="372" width="210" height="14" rx="7" fill={GOLD} />
      <g transform={`translate(${-40 + swipe * 190} -30)`} opacity={swipe > 0 ? 1 : 0}>
        <rect x="0" y="0" width="110" height="70" rx="10" fill={YEL} stroke={NAVY} strokeWidth="4" />
        <rect x="0" y="16" width="110" height="14" fill={NAVY} />
      </g>
    </svg>
  );
};

const Calendario: React.FC = () => {
  const g = useG();
  const p = useIn(15.4);
  const days = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const weeks = 3;
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, background: WHITE, borderRadius: 32, padding: '22px 26px 26px', width: 560, boxShadow: '0 10px 0 rgba(0,0,0,.25)'}}>
      <div style={{background: NAVY, color: WHITE, borderRadius: 18, padding: '14px 0', textAlign: 'center', fontSize: 38, fontWeight: 800}}>Todo dia útil</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 10, marginTop: 16}}>
        {days.map((d, i) => (
          <div key={i} style={{textAlign: 'center', fontWeight: 700, color: i > 4 ? '#9AA7AE' : NAVY, fontSize: 28}}>{d}</div>
        ))}
        {Array.from({length: weeks * 7}).map((_, i) => {
          const col = i % 7;
          const util = col < 5;
          const order = Math.floor(i / 7) * 5 + col;
          const at = s(16.2) + order * 8;
          const hit = util && g >= at;
          const pop = util ? spring({frame: g - at, fps: FPS, config: {damping: 10, stiffness: 200}}) : 0;
          return (
            <div key={i} style={{height: 58, borderRadius: 14, background: util ? (hit ? YEL : '#E8EEF1') : '#F3F5F6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {hit && (
                <svg width="34" height="34" viewBox="0 0 34 34" style={{transform: `scale(${pop})`}}>
                  <path d="M6 18 L14 26 L29 8" stroke={NAVY} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SemBoleto: React.FC = () => {
  const p = useIn(19.7, {damping: 12, stiffness: 140});
  const g = useG();
  const line = interpolate(g, [s(20.0), s(20.5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{opacity: p, transform: `scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * -6}deg)`, display: 'flex', alignItems: 'center', gap: 26, background: YEL, borderRadius: 30, padding: '12px 30px'}}>
      <svg width="130" height="110" viewBox="0 0 130 110">
        <rect x="4" y="4" width="122" height="102" rx="10" fill={WHITE} stroke={NAVY} strokeWidth="6" />
        {[16, 26, 34, 46, 54, 62, 74, 84, 92, 104].map((x, i) => (
          <rect key={i} x={x} y="20" width={i % 3 === 0 ? 5 : 3} height="40" fill={NAVY} />
        ))}
        <rect x="16" y="72" width="70" height="8" rx="4" fill={NAVY} opacity=".5" />
        <line x1="6" y1="104" x2={6 + 118 * line} y2={104 - 98 * line} stroke="#D7263D" strokeWidth="12" strokeLinecap="round" />
      </svg>
      <div style={{fontSize: 64, fontWeight: 900, color: NAVY, letterSpacing: -1}}>Sem boleto</div>
    </div>
  );
};

const BarraTeto: React.FC = () => {
  const p = useIn(21.4);
  const g = useG();
  const fill = interpolate(g, [s(21.9), s(23.4)], [0, 0.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const W = 900;
  return (
    <div style={{opacity: p, transform: `translateY(${(1 - p) * 40}px)`, width: W}}>
      <div style={{fontSize: 46, fontWeight: 800, color: WHITE, textAlign: 'center', marginBottom: 10}}>Venda diária no cartão</div>
      <div style={{position: 'relative', height: 74, borderRadius: 37, background: 'rgba(255,255,255,.16)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: YEL, borderRadius: 37}} />
      </div>
      <div style={{position: 'relative', height: 70}}>
        <div style={{position: 'absolute', left: '20%', top: 4, transform: 'translateX(-50%)', textAlign: 'center'}}>
          <div style={{width: 6, height: 20, background: YEL, margin: '0 auto'}} />
          <div style={{fontSize: 52, fontWeight: 900, color: YEL, whiteSpace: 'nowrap'}}>até 20%</div>
        </div>
      </div>
    </div>
  );
};

/* ---------- cenas ---------- */
const Hook: React.FC = () => {
  const a = useIn(0.1, {damping: 12, stiffness: 140});
  const b = useIn(1.0, {damping: 12, stiffness: 140});
  const c = useIn(1.9, {damping: 14, stiffness: 120});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 200}}>
      <div style={{background: YEL, borderRadius: 36, padding: '34px 50px', transform: `scale(${0.8 + 0.2 * a}) rotate(${(1 - a) * -3}deg)`, opacity: a, boxShadow: '0 14px 0 rgba(0,0,0,.28)'}}>
        <div style={{fontSize: 118, fontWeight: 900, color: NAVY, lineHeight: 1.05, letterSpacing: -2}}>Antecipação</div>
      </div>
      <div style={{fontSize: 150, fontWeight: 900, color: WHITE, margin: '10px 0', opacity: b, transform: `scale(${0.4 + 0.6 * b})`}}>≠</div>
      <div style={{background: WHITE, borderRadius: 36, padding: '34px 50px', opacity: c, transform: `translateY(${(1 - c) * 60}px)`, boxShadow: '0 14px 0 rgba(0,0,0,.28)'}}>
        <div style={{fontSize: 108, fontWeight: 900, color: NAVY, lineHeight: 1.05, letterSpacing: -2}}>capital de giro</div>
      </div>
    </AbsoluteFill>
  );
};

const GarantiaTag: React.FC = () => {
  const p = useIn(12.0);
  return (
    <div style={{position: 'absolute', top: 1200, left: 0, right: 0, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <span style={{background: NAVY, border: `4px solid ${YEL}`, color: YEL, fontSize: 40, fontWeight: 800, padding: '12px 28px', borderRadius: 40}}>garantia nas vendas futuras</span>
    </div>
  );
};

const Dif: React.FC = () => {
  const g = useG();
  const l3 = useIn(4.3);
  const l3o = fadeOut(g, s(9.2), 8);
  const left = useIn(6.7);
  const right = useIn(9.8);
  const coin = (i: number) => interpolate(g - s(10.2) - i * 6, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shield = useIn(12.2, {damping: 10, stiffness: 140});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 50, top: 520, opacity: l3 * l3o, transform: `translateX(${(1 - l3) * -300}px)`}}>
        <div style={{background: YEL, color: NAVY, fontSize: 54, fontWeight: 900, padding: '16px 32px', borderRadius: '16px 16px 0 0'}}>Monetz</div>
        <div style={{background: WHITE, color: NAVY, fontSize: 42, fontWeight: 700, padding: '14px 32px', borderRadius: '0 0 16px 16px'}}>Jaú e região</div>
      </div>
      <div style={{position: 'absolute', top: 700, left: 40, right: 40, display: 'flex', gap: 24}}>
        <div style={{flex: 1, height: 470, borderRadius: 32, background: '#DCE3E7', padding: 28, opacity: left, transform: `translateY(${(1 - left) * 60}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontSize: 46, fontWeight: 900, color: NAVY}}>Antecipação</div>
          <div style={{fontSize: 36, fontWeight: 700, color: '#46606E', marginBottom: 20}}>venda já feita</div>
          <svg width="220" height="230" viewBox="0 0 220 230">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${10 + i * 8} ${i * 52 + 10})`}>
                <rect width="190" height="56" rx="12" fill={WHITE} stroke="#46606E" strokeWidth="4" />
                <rect x="14" y="22" width="90" height="12" rx="6" fill="#B7C3CA" />
                <path d="M150 28 L160 38 L176 18" stroke="#46606E" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </svg>
        </div>
        <div style={{flex: 1, height: 470, borderRadius: 32, background: YEL, padding: 28, opacity: right, transform: `translateY(${(1 - right) * 60}px) scale(${0.94 + 0.06 * right})`, display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 12px 0 rgba(0,0,0,.28)'}}>
          <div style={{fontSize: 46, fontWeight: 900, color: NAVY}}>Crédito Monetz</div>
          <div style={{fontSize: 36, fontWeight: 700, color: NAVY, marginBottom: 20}}>dinheiro novo</div>
          <svg width="240" height="230" viewBox="0 0 240 230">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} opacity={coin(i)} transform={`translate(0 ${(1 - coin(i)) * -40})`}>
                <ellipse cx="100" cy={200 - i * 34} rx="80" ry="26" fill={NAVY} />
                <ellipse cx="100" cy={190 - i * 34} rx="80" ry="26" fill={WHITE} stroke={NAVY} strokeWidth="5" />
                <text x="100" y={200 - i * 34} textAnchor="middle" fontSize="30" fontWeight="900" fill={NAVY} fontFamily={fontFamily}>m</text>
              </g>
            ))}
            <g transform={`translate(150 0) scale(${shield})`}>
              <path d="M44 0 L84 14 V46 C84 70 66 84 44 94 C22 84 4 70 4 46 V14 Z" fill={NAVY} transform="scale(.9)" />
              <path d="M26 42 L40 56 L62 28" stroke={YEL} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        </div>
      </div>
      <GarantiaTag />
    </AbsoluteFill>
  );
};

const Mec: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', top: 470, left: 40, right: 40, display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center'}}>
      <Maquininha scale={0.78} />
      <Calendario />
    </div>
    <div style={{position: 'absolute', top: 858, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <SemBoleto />
    </div>
    <div style={{position: 'absolute', top: 1022, left: 90}}>
      <BarraTeto />
    </div>
  </AbsoluteFill>
);

const Box: React.FC<{x: number; y: number; at: number; c?: string}> = ({x, y, at, c = GOLD}) => {
  const p = useIn(at, {damping: 11, stiffness: 160});
  return (
    <g transform={`translate(${x} ${y + (1 - p) * -80})`} opacity={p}>
      <rect width="110" height="84" rx="8" fill={c} />
      <rect width="110" height="18" rx="8" fill={YEL} />
      <rect x="40" width="30" height="84" fill={NAVY} opacity=".25" />
    </g>
  );
};

const Uso: React.FC = () => {
  const p = useIn(25.2);
  const t1 = useIn(28.3);
  const t2 = useIn(32.9);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 480, left: 90, opacity: p}}>
        <svg width="900" height="520" viewBox="0 0 900 520">
          {Array.from({length: 8}).map((_, i) => (
            <g key={i}>
              <path d={`M${i * 110 + 10} 20 h110 l-10 80 h-90 z`} fill={i % 2 ? WHITE : YEL} />
              <circle cx={i * 110 + 65} cy={104} r="20" fill={i % 2 ? WHITE : YEL} />
            </g>
          ))}
          {[0, 1, 2].map((r) => (
            <rect key={r} x="40" y={236 + r * 100} width="820" height="12" rx="6" fill={WHITE} opacity=".85" />
          ))}
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => <Box key={r + '' + c} x={60 + c * 130} y={152 + r * 100} at={26.0 + r * 0.8 + c * 0.25} c={(r + c) % 2 ? GOLD : '#E9D9A8'} />),
          )}
        </svg>
      </div>
      <div style={{position: 'absolute', top: 1040, left: 0, right: 0, textAlign: 'center', opacity: t1, transform: `translateY(${(1 - t1) * 40}px)`}}>
        <div style={{display: 'inline-block', background: YEL, color: NAVY, fontSize: 60, fontWeight: 900, padding: '16px 34px', borderRadius: 26}}>Repor estoque no fim de ano</div>
      </div>
      <div style={{position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', opacity: t2, transform: `scale(${0.85 + 0.15 * t2})`}}>
        <div style={{display: 'inline-block', border: `5px solid ${WHITE}`, color: WHITE, fontSize: 48, fontWeight: 800, padding: '8px 30px', borderRadius: 50}}>Sujeito a análise</div>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const a = useIn(35.4);
  const b = useIn(36.2);
  const c = useIn(37.2);
  const g = useG();
  const pulse = 1 + 0.015 * Math.sin(g / 6);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 240}}>
      <div style={{width: 940, background: YEL, borderRadius: 48, padding: '56px 40px', textAlign: 'center', transform: `scale(${(0.8 + 0.2 * a) * pulse})`, opacity: a, boxShadow: '0 16px 0 rgba(0,0,0,.3)'}}>
        <div style={{fontSize: 84, fontWeight: 900, color: NAVY, lineHeight: 1.05, letterSpacing: -1}}>Simulação sem compromisso</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 40, opacity: b, transform: `translateY(${(1 - b) * 40}px)`}}>
          <svg width="84" height="84" viewBox="0 0 84 84">
            <circle cx="42" cy="42" r="42" fill={NAVY} />
            <path d="M42 18a24 24 0 0 0-20.6 36L18 66l12.4-3.2A24 24 0 1 0 42 18Z" fill="none" stroke={YEL} strokeWidth="5" strokeLinejoin="round" />
            <path d="M34 32c-1 4 2 11 9 15 4 2 7 2 8-1l-4-3-3 1c-3-1-6-4-7-7l1-3-3-3Z" fill={YEL} />
          </svg>
          <div style={{fontSize: 52, fontWeight: 900, color: NAVY}}>WhatsApp (11) 94280-2424</div>
        </div>
        <div style={{marginTop: 30, fontSize: 52, fontWeight: 800, color: NAVY, opacity: c}}>@monetz.jau</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- camadas fixas ---------- */
const Brand: React.FC = () => (
  <>
    <div style={{position: 'absolute', right: 50, top: 270, width: 150, height: 150, borderRadius: '50%', overflow: 'hidden', border: `5px solid ${WHITE}`, boxShadow: '0 6px 0 rgba(0,0,0,.25)'}}>
      <Img src={staticFile('logo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
    <div style={{position: 'absolute', left: 50, top: 300, background: 'rgba(255,255,255,.14)', color: WHITE, fontSize: 30, fontWeight: 700, padding: '10px 22px', borderRadius: 30}}>Conteúdo gerado por IA</div>
  </>
);

const Legal: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1478, height: 96, background: NAVY, borderTop: `4px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 40px'}}>
    <div style={{color: WHITE, fontSize: 34, fontWeight: 600, lineHeight: 1.25, textAlign: 'center'}}>{LEGAL}</div>
  </div>
);

const Captions: React.FC = () => {
  const g = useG();
  const t = g / FPS;
  const cur = CAPTIONS.find((c) => t >= c.from && t < c.to + 0.02);
  if (!cur) return null;
  const parts = cur.text.split('*');
  return (
    <div style={{position: 'absolute', left: 50, right: 50, bottom: 1920 - 1452, display: 'flex', justifyContent: 'center'}}>
      <div style={{textAlign: 'center', fontSize: 56, fontWeight: 800, lineHeight: 1.18, color: WHITE, background: 'rgba(1,43,65,.78)', padding: '14px 26px', borderRadius: 22, textShadow: '0 3px 0 rgba(0,0,0,.35)'}}>
        {parts.map((p, i) => (
          <span key={i} style={{color: i % 2 ? YEL : WHITE}}>{p}</span>
        ))}
      </div>
    </div>
  );
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const bgShift = interpolate(frame, [0, DURATION], [0, 200]);
  const musicVol = (f: number) => 0.12 * Math.min(1, f / 20) * interpolate(f, [DURATION - 30, DURATION], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <GlobalFrame.Provider value={frame}>
      <AbsoluteFill style={{background: NAVY, fontFamily}}>
        <AbsoluteFill style={{background: `radial-gradient(circle at 20% ${20 + bgShift / 20}%, #05466a 0%, ${NAVY} 60%)`}} />
        <svg width="1080" height="1920" style={{position: 'absolute', opacity: 0.07}}>
          {[0, 1, 2].map((i) => (
            <polygon key={i} points="80,0 200,0 280,80 280,200 200,280 80,280 0,200 0,80" transform={`translate(${700 - i * 260} ${700 + i * 300 - bgShift}) rotate(${i * 10})`} fill={GOLD} />
          ))}
        </svg>
        <Scene range={SC.hook}><Hook /></Scene>
        <Scene range={SC.dif}><Dif /></Scene>
        <Scene range={SC.mec}><Mec /></Scene>
        <Scene range={SC.uso}><Uso /></Scene>
        <Scene range={SC.cta}><Cta /></Scene>
        <Brand />
        <Captions />
        <Legal />
        <Audio src={staticFile('narracao.mp3')} />
        <Audio src={staticFile('musica/corporate-company-introduction.mp3')} volume={musicVol} />
      </AbsoluteFill>
    </GlobalFrame.Provider>
  );
};
