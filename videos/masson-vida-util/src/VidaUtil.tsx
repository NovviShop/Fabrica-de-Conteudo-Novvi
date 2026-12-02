import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';

const {fontFamily} = loadFont('normal', {weights: ['600', '800', '900']});

const GOLD = '#F2C200';
const GOLD2 = '#D4AB00';
const BLACK = '#0C0C0A';
const OFF = '#F4F0ED';
const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);

export const DURATION = s(37);

// Tempos reais da narração (edge-tts), em segundos.
const T = {hookEnd: 4.65, placasEnd: 12.862, inversorEnd: 20.112, confiraEnd: 26.1, end: 37};

// ---------- legendas: blocos do 03-edicao.md, tempo proporcional ao tamanho dentro de cada frase ----------
type Sentence = {from: number; to: number; blocks: string[]};
const SENTENCES: Sentence[] = [
  {from: 2.625, to: 4.65, blocks: ['Depende da peça.']},
  {
    from: 4.65,
    to: 12.862,
    blocks: ['As placas costumam ter garantia', 'de desempenho de vinte e cinco anos,', 'e não param de vez:', 'perdem um pouco de rendimento a cada ano.'],
  },
  {
    from: 12.862,
    to: 20.112,
    blocks: ['Já o inversor, aparelho que transforma', 'a energia das placas na que a casa usa,', 'costuma ter garantia menor.'],
  },
  {from: 20.112, to: 23.125, blocks: ['Os prazos mudam de marca pra marca.']},
  {from: 23.125, to: 26.1, blocks: ['Confira a garantia do seu equipamento.']},
];
const CAPTIONS = SENTENCES.flatMap((sen) => {
  const total = sen.blocks.reduce((a, b) => a + b.length, 0);
  let t = sen.from;
  return sen.blocks.map((text) => {
    const d = ((sen.to - sen.from) * text.length) / total;
    const c = {text, from: t, to: t + d};
    t += d;
    return c;
  });
});
const norm = (w: string) => w.toLowerCase().replace(/[^a-zà-ú]/g, '');
const KEYWORDS = new Set(['energia', 'solar', 'placas', 'inversor', 'garantia', 'gratuita']);

// ---------- helpers ----------
const useSpring = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness: 120}});
};

const Scene: React.FC<{from: number; to: number; bg?: string; children: React.ReactNode}> = ({from, to, bg, children}) => {
  const dur = to - from;
  return (
    <Sequence from={from} durationInFrames={dur}>
      <SceneInner dur={dur} bg={bg}>{children}</SceneInner>
    </Sequence>
  );
};
const SceneInner: React.FC<{dur: number; bg?: string; children: React.ReactNode}> = ({dur, bg, children}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 6, dur - 6, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity, background: bg}}>{children}</AbsoluteFill>;
};

const Pop: React.FC<{delay?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, style, children}) => {
  const p = useSpring(delay);
  return (
    <div style={{opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px) scale(${0.9 + 0.1 * p})`, ...style}}>{children}</div>
  );
};

const Pill: React.FC<{text: string; delay?: number; dark?: boolean}> = ({text, delay = 0, dark}) => (
  <Pop delay={delay} style={{position: 'absolute', top: 290, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div
      style={{
        background: dark ? OFF : BLACK,
        color: dark ? BLACK : GOLD,
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: 10,
        textTransform: 'uppercase',
        padding: '16px 44px',
        borderRadius: 60,
      }}
    >
      {text}
    </div>
  </Pop>
);

// ---------- ícones SVG ----------
const Sun: React.FC<{size: number}> = ({size}) => {
  const f = useCurrentFrame();
  const rot = f * 0.6;
  const pulse = 1 + Math.sin(f / 10) * 0.03;
  return (
    <svg width={size} height={size} viewBox="-200 -200 400 400" style={{transform: `scale(${pulse})`}}>
      <g transform={`rotate(${rot})`}>
        {Array.from({length: 12}).map((_, i) => (
          <rect key={i} x={-9} y={-190} width={18} height={i % 2 ? 50 : 80} rx={9} fill={GOLD} transform={`rotate(${i * 30})`} />
        ))}
      </g>
      <circle r={110} fill={GOLD} stroke={BLACK} strokeWidth={10} />
      <circle r={70} fill={GOLD2} opacity={0.35} />
    </svg>
  );
};

const Panel: React.FC<{w: number; sweep?: boolean}> = ({w, sweep}) => {
  const f = useCurrentFrame();
  const h = (w * 380) / 560;
  const sx = ((f * 6) % 900) - 200;
  return (
    <svg width={w} height={h} viewBox="0 0 560 380">
      <defs>
        <clipPath id={`pc${w}`}><rect x={0} y={0} width={560} height={380} rx={22} /></clipPath>
      </defs>
      <rect x={0} y={0} width={560} height={380} rx={22} fill={BLACK} />
      <g clipPath={`url(#pc${w})`}>
        {Array.from({length: 3}).map((_, r) =>
          Array.from({length: 4}).map((_, c) => (
            <g key={`${r}${c}`}>
              <rect x={20 + c * 134} y={20 + r * 114} width={124} height={104} rx={8} fill="#1d1d18" stroke={GOLD} strokeWidth={3} />
              <line x1={20 + c * 134 + 62} y1={20 + r * 114} x2={20 + c * 134 + 62} y2={20 + r * 114 + 104} stroke={GOLD2} strokeWidth={1.5} opacity={0.6} />
              <line x1={20 + c * 134} y1={20 + r * 114 + 52} x2={20 + c * 134 + 124} y2={20 + r * 114 + 52} stroke={GOLD2} strokeWidth={1.5} opacity={0.6} />
            </g>
          ))
        )}
        {sweep && <polygon points={`${sx},0 ${sx + 90},0 ${sx - 50},380 ${sx - 140},380`} fill={OFF} opacity={0.22} />}
      </g>
    </svg>
  );
};

const Inverter: React.FC<{w: number}> = ({w}) => {
  const f = useCurrentFrame();
  const h = (w * 280) / 220;
  const dots = [0, 1, 2].map((i) => (Math.floor(f / 12) % 3 === i ? GOLD : '#555'));
  return (
    <svg width={w} height={h} viewBox="0 0 220 280">
      <rect x={4} y={4} width={212} height={272} rx={26} fill={BLACK} stroke={GOLD} strokeWidth={6} />
      <rect x={26} y={30} width={168} height={110} rx={12} fill="#1d1d18" stroke={GOLD2} strokeWidth={3} />
      <path
        d={`M40 85 C 60 35, 80 35, 100 85 S 140 135, 160 85 S 175 60, 180 85`}
        fill="none"
        stroke={GOLD}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray="400"
        strokeDashoffset={400 - ((f * 5) % 800)}
      />
      {dots.map((c, i) => (
        <circle key={i} cx={60 + i * 50} cy={180} r={12} fill={c} />
      ))}
      <rect x={50} y={220} width={120} height={14} rx={7} fill={GOLD2} opacity={0.6} />
    </svg>
  );
};

const House: React.FC<{w: number}> = ({w}) => {
  const f = useCurrentFrame();
  const glow = 0.75 + Math.sin(f / 6) * 0.25;
  const h = (w * 260) / 300;
  return (
    <svg width={w} height={h} viewBox="0 0 300 260">
      <polygon points="150,10 290,125 10,125" fill={GOLD} stroke={BLACK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={34} y={120} width={232} height={130} rx={6} fill={BLACK} />
      <rect x={70} y={150} width={56} height={56} rx={6} fill={GOLD} opacity={glow} />
      <rect x={170} y={170} width={60} height={80} rx={6} fill={OFF} opacity={0.9} />
    </svg>
  );
};

const Shield: React.FC<{size: number}> = ({size}) => {
  const p = useSpring(4, 10);
  const f = useCurrentFrame();
  const check = interpolate(f, [18, 38], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <svg width={size} height={size * 1.2} viewBox="-190 -200 380 440" style={{transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2)}}>
      <path d="M0,-180 L150,-120 V20 C150,110 80,170 0,210 C-80,170 -150,110 -150,20 V-120 Z" fill={GOLD} stroke={BLACK} strokeWidth={14} strokeLinejoin="round" />
      <path d="M0,-130 L105,-88 V18 C105,84 56,126 0,154 C-56,126 -105,84 -105,18 V-88 Z" fill={GOLD2} opacity={0.4} />
      <polyline
        points="-70,10 -20,65 75,-50"
        fill="none"
        stroke={BLACK}
        strokeWidth={30}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="260"
        strokeDashoffset={260 * (1 - check)}
      />
    </svg>
  );
};

// ---------- cenas ----------
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: OFF}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(f / 90) * 10}% 22%, rgba(242,194,0,0.32) 0%, rgba(242,194,0,0) 55%)`,
        }}
      />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 24, background: GOLD}} />
    </AbsoluteFill>
  );
};

const Txt: React.FC<{size: number; top: number; color?: string; weight?: number; children: React.ReactNode; delay?: number; style?: React.CSSProperties}> = ({
  size,
  top,
  color = BLACK,
  weight = 900,
  children,
  delay = 0,
  style,
}) => (
  <Pop delay={delay} style={{position: 'absolute', left: 70, right: 70, top, textAlign: 'center', fontSize: size, fontWeight: weight, lineHeight: 1.08, color, ...style}}>
    {children}
  </Pop>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const under = interpolate(f, [14, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <div style={{position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Pop delay={20}><Sun size={460} /></Pop>
      </div>
      <Txt size={108} top={300} style={{whiteSpace: 'nowrap'}}>
        Quanto dura a
        <br />
        <span style={{position: 'relative', color: BLACK}}>
          <span style={{background: GOLD, padding: '0 22px', borderRadius: 16, display: 'inline-block'}}>energia solar?</span>
        </span>
      </Txt>
      <div style={{position: 'absolute', top: 640, left: 340, width: 400 * under, height: 0}} />
    </>
  );
};

const Placas: React.FC = () => (
  <>
    <Pill text="Placas" />
    <Pop delay={4} style={{position: 'absolute', top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Panel w={560} sweep />
    </Pop>
    <Txt size={44} top={820} weight={800} delay={14} style={{whiteSpace: 'nowrap'}}>Garantia de desempenho típica de</Txt>
    <Txt size={190} top={890} delay={20} color={BLACK} style={{whiteSpace: 'nowrap'}}>
      <span style={{background: GOLD, padding: '0 36px', borderRadius: 28, display: 'inline-block'}}>25 anos</span>
    </Txt>
  </>
);

const FlowLine: React.FC<{x1: number; x2: number; y: number; delay: number}> = ({x1, x2, y, delay}) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [delay, delay + 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const len = x2 - x1;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={x1} y1={y} x2={x1 + len * draw} y2={y} stroke={BLACK} strokeWidth={8} strokeLinecap="round" />
      {draw >= 1 &&
        [0, 1, 2].map((i) => {
          const t = (((f * 2.2 + i * (len / 3)) % len) + len) % len;
          return <circle key={i} cx={x1 + t} cy={y} r={11} fill={GOLD} stroke={BLACK} strokeWidth={3} />;
        })}
    </svg>
  );
};

const Inversor: React.FC = () => (
  <>
    <Pill text="Inversor" />
    <div style={{position: 'absolute', top: 470, left: 60}}><Pop delay={4}><Panel w={260} /></Pop></div>
    <div style={{position: 'absolute', top: 440, left: 430}}><Pop delay={12}><Inverter w={220} /></Pop></div>
    <div style={{position: 'absolute', top: 480, left: 760}}><Pop delay={20}><House w={260} /></Pop></div>
    <FlowLine x1={330} x2={425} y={600} delay={18} />
    <FlowLine x1={655} x2={755} y={600} delay={26} />
    <Txt size={40} top={830} weight={800} delay={22} style={{left: 40, right: 'auto', width: 300}}>Placas</Txt>
    <Txt size={40} top={830} weight={800} delay={26} style={{left: 390, right: 'auto', width: 300}}>Inversor</Txt>
    <Txt size={40} top={830} weight={800} delay={30} style={{left: 740, right: 'auto', width: 300}}>Casa</Txt>
    <Txt size={96} top={930} delay={32}>
      Garantia costuma
      <br />ser <span style={{background: GOLD, padding: '0 18px', borderRadius: 14}}>menor</span>
    </Txt>
  </>
);

const Confira: React.FC = () => {
  const f = useCurrentFrame();
  const under = interpolate(f, [34, 54], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Shield size={360} />
      </div>
      <Txt size={88} top={780} delay={12}>
        Confira a
        <br />
        <span style={{position: 'relative', display: 'inline-block'}}>
          garantia
          <span style={{position: 'absolute', left: 0, bottom: -4, height: 18, width: `${under * 100}%`, background: GOLD, borderRadius: 9, zIndex: -1}} />
        </span>{' '}
        do seu
        <br />
        equipamento
      </Txt>
      <Txt size={46} top={1125} weight={600} delay={30}>Os prazos mudam de marca pra marca</Txt>
    </>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.6 + Math.sin(f / 8) * 0.4;
  return (
    <>
      <Pop delay={2} style={{position: 'absolute', top: 280, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <Img src={staticFile('logo.jpg')} style={{width: 230, height: 230, borderRadius: 36}} />
      </Pop>
      <Txt size={118} top={560} color={GOLD} delay={8}>
        Avaliação
        <br />
        gratuita
      </Txt>
      <Pop delay={22} style={{position: 'absolute', top: 900, left: 90, right: 90}}>
        <div style={{background: GOLD, borderRadius: 40, padding: '30px 20px 38px', textAlign: 'center', boxShadow: `0 0 ${60 * glow}px rgba(242,194,0,0.55)`}}>
          <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 12, textTransform: 'uppercase', color: BLACK}}>WhatsApp</div>
          <div style={{fontSize: 90, fontWeight: 900, color: BLACK, lineHeight: 1.1}}>(14) 99874-5994</div>
        </div>
      </Pop>
      <Txt size={62} top={1180} color={OFF} weight={800} delay={34}>@MassonEnergiaSolar</Txt>
      <Txt size={46} top={1285} color={GOLD} weight={600} delay={42}>Link na bio</Txt>
    </>
  );
};

// ---------- legenda ----------
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cur = CAPTIONS.find((c) => t >= c.from && t < c.to);
  if (!cur) return null;
  const local = frame - cur.from * FPS;
  const p = interpolate(local, [0, 5], [0, 1], {extrapolateRight: 'clamp'});
  const words = cur.text.split(' ');
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1250, height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          background: BLACK,
          borderRadius: 30,
          padding: '26px 38px',
          textAlign: 'center',
          fontSize: 62,
          lineHeight: 1.2,
          fontWeight: 800,
          color: '#fff',
          opacity: p,
          transform: `translateY(${(1 - p) * 20}px)`,
          maxWidth: 940,
        }}
      >
        {words.map((w, i) => (
          <span key={i} style={{color: KEYWORDS.has(norm(w)) ? GOLD : '#fff'}}>
            {w}{' '}
          </span>
        ))}
      </div>
    </div>
  );
};

export const VidaUtil: React.FC = () => {
  const frame = useCurrentFrame();
  const musicVol = interpolate(frame, [0, 20, DURATION - 45, DURATION], [0, 0.12, 0.12, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily, background: OFF}}>
      <Bg />
      <Audio src={staticFile('musica/tropicorp-advertisement.mp3')} volume={musicVol} loop />
      <Sequence from={s(0.1)}>
        <Audio src={staticFile('narracao.mp3')} volume={1} />
      </Sequence>
      <Scene from={0} to={s(T.hookEnd) + 6}><Hook /></Scene>
      <Scene from={s(T.hookEnd)} to={s(T.placasEnd) + 6}><Placas /></Scene>
      <Scene from={s(T.placasEnd)} to={s(T.inversorEnd) + 6}><Inversor /></Scene>
      <Scene from={s(T.inversorEnd)} to={s(T.confiraEnd) + 6}><Confira /></Scene>
      <Scene from={s(T.confiraEnd)} to={DURATION} bg={BLACK}><Cta /></Scene>
      <Captions />
    </AbsoluteFill>
  );
};
