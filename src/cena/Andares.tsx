import * as THREE from 'three';
import { useMemo, useRef, type ReactNode } from 'react';
import { AREAS, SPRINT, TAREFA, useEstado, type Nota } from '../estado';
import lista from '../img/fpt-lista.webp';
import { caixa, cil, esf, junta, luz, mat, mundo, P, Parado, passo, pintura, plano, sorte, TEXTO, TITULO, toro, useAnima, type V3 } from './base';

const foto = (url: string) => { const t = new THREE.TextureLoader().load(url); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return new THREE.MeshBasicMaterial({ map: t, toneMapped: false }); };
/** Halo de luz: um degradê redondo que se soma ao fundo. */
const HALO = pintura(128, 128, (g, w) => { const k = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(.35, 'rgba(255,255,255,.35)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, w, w); });
const halos = new Map<string, THREE.Material>();
export function Halo({ cor, pos, w, h = w, forca = .5 }: { cor: string; pos: V3; w: number; h?: number; forca?: number }) {
  const k = cor + forca; if (!halos.has(k)) halos.set(k, new THREE.MeshBasicMaterial({ map: HALO, color: cor, transparent: true, opacity: forca, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  return <mesh geometry={plano(1, 1)} material={halos.get(k)} position={pos} scale={[w, h, 1]} raycast={() => null} />;
}
function Sala({ parede, chao, fundo = -3.4, teto, children }: { parede: string; chao: string; fundo?: number; teto: string; children?: ReactNode }) {
  return (
    <>
      <Parado>
      <P g={caixa(34, 7, .2, .01)} c={parede} position={[0, 3.2, fundo - .1]} castShadow={false} />
      <P g={caixa(34, .2, 7, .01)} c={chao} position={[0, -.1, fundo + 3.5]} castShadow={false} />
      <P g={caixa(34, .3, 7, .01)} c={teto} position={[0, 6, fundo + 3.5]} castShadow={false} />
      </Parado>
      {children}
    </>
  );
}
/** No telemóvel o cenário chega-se ao centro, para o que interessa ficar à vista. */
function Chega({ dx, esc = 1, children }: { dx: number; esc?: number; children: ReactNode }) {
  const r = useRef<THREE.Group>(null); useAnima(() => { r.current!.position.x = mundo.largo ? 0 : dx; r.current!.scale.setScalar(mundo.largo ? 1 : esc); }); return <group ref={r}>{children}</group>;
}

/** Posição e tamanho diferentes no computador e no telemóvel; sem `alto`, só aparece no computador. */
function Muda({ largo, alto, children }: { largo: number[]; alto?: number[]; children: ReactNode }) {
  const r = useRef<THREE.Group>(null);
  useAnima(() => { const q = mundo.largo ? largo : alto; r.current!.visible = !!q; if (q) { r.current!.position.set(q[0], q[1], q[2]); r.current!.scale.setScalar(q[3]); } });
  return <group ref={r}>{children}</group>;
}

/* ---------- FormatPT: ginásio à noite ---------- */
const DISCO = junta([cil(.225, .225, .055, 40).clone(), toro(.17, .02).clone().rotateX(Math.PI / 2).translate(0, .028, 0), cil(.05, .05, .075, 20).clone()]);
const HALTERE = junta([cil(.022, .022, .16, 10).clone().rotateZ(Math.PI / 2), ...[-1, 1].map(s => cil(.062, .062, .09, 6).clone().rotateZ(Math.PI / 2).translate(s * .105, 0, 0))]);
export function Ginasio() {
  const L = '#b7ef4a', m = useMemo(() => ({ a: foto(lista) }), []);
  const F = '#1c2529';
  return (
    <Sala parede="#16302b" chao="#1b2624" teto="#0c1716"><Parado>
      {Array.from({ length: 56 }, (_, i) => <P key={i} g={caixa(.1, 6.4, .09, .01)} c={i % 2 ? '#1b3a33' : '#18332d'} position={[-8.4 + i * .3, 3.1, -3.36]} castShadow={false} />)}
      {/* linhas de luz */}
      {[[0, 3.02, 5.6, .05, 0], [2.8, 1.7, .05, 2.65, 0], [-2.8, 1.7, .05, 2.65, 0]].map(([x, y, w, h], i) => <group key={i}><mesh geometry={plano(w, h)} material={luz(L, 1.15)} position={[x + .55, y, -3.24]} /><Halo cor={L} pos={[x + .55, y, -3.2]} w={w > 1 ? w * 1.2 : 1.1} h={h > 1 ? h * 1.25 : 1.1} forca={.32} /><mesh geometry={plano(w, .5)} material={luz('#5f8a2a', .5)} position={[x + .55, .006, -2.95]} rotation-x={-Math.PI / 2} visible={w > 1} /></group>)}
      <P g={caixa(3.1, .06, 2.3, .02)} c="#101617" position={[.1, .03, .1]} />
      {[[-1.42, 0], [1.62, 0], [.1, -1.02], [.1, 1.22]].map(([x, z], i) => <mesh key={i} geometry={plano(i < 2 ? .035 : 3.07, i < 2 ? 2.26 : .035)} material={luz(L, .85)} position={[x, .064, z + .1]} rotation-x={-Math.PI / 2} />)}
      {/* discos e halteres */}
      {[['#b7ef4a', -1.95, 0], ['#e8463a', -1.9, .09], ['#2f6df0', -1.84, .18]].map(([c, x, d]) => <P key={c as string} g={DISCO} c={c as string} position={[x as number, .225, -1.5 + (d as number)]} rotation={[Math.PI / 2 - .16, 0, 0]} />)}
      <group position={[3, 0, -1.7]} rotation-y={-.5}>{[0, 1, 2].map(j => <group key={j}><P g={caixa(1.7, .05, .34, .012)} c={F} position={[0, .32 + j * .38, -j * .14]} rotation-x={.25} />{[-.6, -.2, .2, .6].map(x => <P key={x} g={HALTERE} c={['#b7ef4a', '#39454b', '#e8463a'][(j + Math.round(x * 5) + 9) % 3]} position={[x, .42 + j * .38, -j * .14]} rotation-y={Math.PI / 2} />)}</group>)}{[-.86, .86].map(x => <P key={x} g={caixa(.05, 1.3, .5, .012)} c={F} position={[x, .62, -.14]} />)}</group>
      {[[-1.25, .35, '#e8463a'], [-1.55, .1, '#2f6df0']].map(([x, z, c]) => <group key={c as string} position={[x as number, 0, z as number]}><P g={esf(.125)} c={c as string} position-y={.12} /><P g={toro(.075, .02)} c="#39454b" position-y={.26} /></group>)}
      </Parado>
      <Muda largo={[0, 0, 0, 1]}><Parado>
      {/* suporte da barra */}
      <group position-x={-.36}>{[-.72, .72].map(x => <group key={x}><P g={caixa(.08, 2.45, .08, .012)} c={F} position={[x, 1.22, -.95]} />{Array.from({ length: 9 }, (_, i) => <P key={i} g={cil(.012, .012, .09, 8)} c="#59646a" position={[x, .5 + i * .2, -.95]} rotation-x={Math.PI / 2} />)}<P g={caixa(.08, .06, 1.1, .012)} c={F} position={[x, .06, -.8]} /></group>)}
      <P g={caixa(1.52, .08, .08, .012)} c={F} position={[0, 2.42, -.95]} /></group>
      </Parado></Muda>
      {/* a página da lista de espera, em grande e quase de frente, para se ler */}
      <Muda largo={[1.36, 1.6, -1.55, 1]} alto={[.66, 1.76, -1.3, .7]}><Parado><group rotation-y={-.13}>
        <Halo cor={L} pos={[0, 0, -.2]} w={3.4} h={4.6} forca={.3} /><P g={caixa(1.53, 2.95, .1, .049)} c="#2b3135" /><mesh geometry={plano(1.44, 1.44 * 2184 / 1100)} material={m.a} position-z={.053} />
        <P g={caixa(1, .06, .7, .02)} c={F} position={[0, -1.55, 0]} />
      </group></Parado></Muda>
    </Sala>
  );
}

/** No telemóvel há pouco espaço: o cenário desliza até a porta escolhida ficar ao lado do boneco e acima do texto. */
function Desliza({ children }: { children: ReactNode }) {
  const r = useRef<THREE.Group>(null);
  useAnima((_, dt) => {
    const a = useEstado.getState().area, q = r.current!.position, k = 1 - Math.exp(-dt * 4), x = mundo.largo ? 0 : [0, .62, 0][a % 3], y = mundo.largo || a < 3 ? 0 : .62;
    q.x += (x - q.x) * k; q.y += (y - q.y) * k;
  });
  return <group ref={r}>{children}</group>;
}

/* ---------- 4ALL Care: uma porta por área; a escolhida abre e mostra o que lá está ---------- */
const TINTA = '#5a1730', VERDE = '#2a9d8f', OCRE = '#f0b04a', VERM = '#e8463a', AZUL = '#3f86d8', CLARO = '#f1dcc6';
type G = CanvasRenderingContext2D;
const rr = (g: G, c: string, x: number, y: number, w: number, h: number, r = 14) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const bola = (g: G, c: string, x: number, y: number, r: number) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const diz = (g: G, t: string, x: number, y: number, c = TINTA, px = 36, al: CanvasTextAlign = 'left') => { g.fillStyle = c; g.font = `700 ${px}px ${TEXTO}`; g.textAlign = al; g.fillText(t, x, y); };
const traco = (g: G, c: string, l: number, ps: number[][]) => { g.strokeStyle = c; g.lineWidth = l; g.lineCap = g.lineJoin = 'round'; g.beginPath(); ps.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
/** O que se vê por trás de cada porta (370 × 650). São esquemas, não ecrãs da aplicação. */
const DENTRO: ((g: G) => void)[] = [
  g => { // saúde: tensão a subir acima do limite, e os alertas
    rr(g, '#fff', 26, 40, 318, 262, 22); rr(g, '#ffd9d2', 26, 40, 318, 92, 22); traco(g, VERM, 4, [[30, 132], [340, 132]]);
    const l = [[54, 246], [104, 214], [154, 232], [204, 176], [254, 190], [312, 88]]; traco(g, VERDE, 11, l); l.forEach(([x, y], i) => bola(g, i === 5 ? VERM : VERDE, x, y, i === 5 ? 19 : 11));
    [['Tensão alta', VERM], ['Queda', OCRE], ['Sintomas', AZUL]].forEach(([t, c], i) => { rr(g, '#fff', 26, 330 + i * 96, 318, 78, 20); rr(g, c, 26, 330 + i * 96, 20, 78, 10); diz(g, t, 68, 382 + i * 96); });
  },
  g => ['Pacientes', 'Cuidadores', 'Médicos', 'Hospitais'].forEach((t, i) => { // pessoas
    const y = 44 + i * 144, c = [VERDE, OCRE, AZUL, VERM][i]; rr(g, '#fff', 26, y, 318, 122, 24); g.save(); g.beginPath(); g.arc(84, y + 61, 40, 0, 7); g.clip(); g.fillStyle = c; g.fillRect(30, y, 110, 130);
    if (i < 3) { bola(g, '#fff', 84, y + 50, 16); bola(g, '#fff', 84, y + 100, 30); } else { rr(g, '#fff', 76, y + 36, 16, 50, 3); rr(g, '#fff', 59, y + 53, 50, 16, 3); } g.restore(); diz(g, t, 136, y + 73, TINTA, 35);
  }),
  g => { // clínica: ficha e medicação
    rr(g, OCRE, 40, 70, 290, 380, 26); rr(g, '#fff', 62, 104, 246, 324, 12); rr(g, TINTA, 128, 46, 114, 52, 16); rr(g, VERM, 165, 134, 40, 116, 8); rr(g, VERM, 127, 172, 116, 40, 8);
    [290, 330, 370].forEach((y, i) => rr(g, CLARO, 88, y, [194, 194, 120][i], 18, 9));
    g.save(); g.translate(120, 542); g.rotate(-.45); rr(g, VERDE, -78, -34, 156, 68, 34); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, -34, 78, 68, [0, 34, 34, 0]); g.fill(); g.restore(); bola(g, AZUL, 268, 548, 46); traco(g, '#fff', 8, [[240, 548], [296, 548]]);
  },
  g => [['9', VERM, 0], ['7', OCRE, 0], ['5', OCRE, 1], ['3', VERDE, 1], ['1', VERDE, 0]].forEach(([n, c, ok], i) => { // tarefas, por prioridade
    const y = 40 + i * 118; rr(g, '#fff', 26, y, 318, 98, 22); rr(g, ok ? VERDE : CLARO, 48, y + 24, 50, 50, 12); if (ok) traco(g, '#fff', 9, [[60, y + 50], [70, y + 61], [87, y + 38]]);
    rr(g, ok ? CLARO : '#d9b9a6', 118, y + 40, [120, 96, 124, 84, 110][i], 18, 9); bola(g, c as string, 300, y + 49, 29); diz(g, n as string, 300, y + 62, '#fff', 36, 'center');
  }),
  g => { // mensagens
    ([[26, 60, 236, 104, '#fff', 0], [108, 190, 236, 78, VERDE, 1], [26, 294, 200, 78, '#fff', 0], [84, 398, 260, 104, VERDE, 1]] as [number, number, number, number, string, number][]).forEach(([x, y, w, h, c, eu]) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, eu ? [30, 30, 6, 30] : [30, 30, 30, 6]); g.fill(); for (let k = 0; k < (h > 90 ? 2 : 1); k++) rr(g, eu ? '#ffffffcc' : CLARO, x + 28, y + 30 + k * 32, (w - 56) * (k ? .6 : 1), 15, 8); });
    [VERM, OCRE, AZUL].forEach((c, i) => { bola(g, '#ffd27a', 74 + i * 52, 574, 42); bola(g, c, 74 + i * 52, 574, 36); }); diz(g, 'Grupo', 232, 587);
  },
  g => { // relatórios
    rr(g, '#fff', 26, 40, 318, 290, 22); [.42, .66, .5, .9, .74].forEach((h, i) => rr(g, [VERDE, VERDE, VERDE, OCRE, VERDE][i], 52 + i * 55, 304 - 232 * h, 40, 232 * h, 8));
    let a = -1.57; ([[.5, VERDE], [.3, OCRE], [.2, VERM]] as [number, string][]).forEach(([q, c]) => { g.strokeStyle = c; g.lineWidth = 44; g.lineCap = 'butt'; g.beginPath(); g.arc(120, 470, 66, a, a + q * 6.283); g.stroke(); a += q * 6.283; });
    [0, 1, 2].forEach(i => { bola(g, [VERDE, OCRE, VERM][i], 246, 424 + i * 46, 13); rr(g, '#d9a94e', 270, 416 + i * 46, [70, 54, 62][i], 16, 8); }); 
  },
];
function Porta({ i, pos }: { i: number; pos: V3 }) {
  const folha = useRef<THREE.Group>(null), brilho = useRef<THREE.Group>(null), k = useRef(0), setArea = useEstado(s => s.setArea);
  const mm = useMemo(() => ({
    nome: new THREE.MeshBasicMaterial({ map: pintura(384, 84, (g, w) => { rr(g, '#fff3e4', 0, 0, w, 84, 20); diz(g, AREAS[i][0], w / 2, 58, TINTA, 48, 'center'); }), transparent: true }),
    dentro: new THREE.MeshBasicMaterial({ map: pintura(370, 650, (g, w, h) => { g.fillStyle = '#ffd27a'; g.fillRect(0, 0, w, h); DENTRO[i](g); }), toneMapped: false }),
  }), [i]);
  useAnima((_, dt) => {
    const alvo = useEstado.getState().area === i ? 1 : 0;
    k.current += (alvo - k.current) * (1 - Math.exp(-dt * 5));
    folha.current!.rotation.y = -k.current * 1.85; brilho.current!.visible = k.current > .04; brilho.current!.scale.setScalar(Math.max(k.current, .01));
  });
  const W = .74, H = 1.3;
  return (
    <group position={pos} onClick={() => setArea(i)} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
      <P g={caixa(W + .16, H + .1, .14, .02)} c={OCRE} position={[0, H / 2 + .02, -.02]} /><mesh geometry={plano(W, H)} material={mm.dentro} position={[0, H / 2, .056]} />
      <group ref={brilho} position={[0, H / 2, .03]}><Halo cor="#ffcf7a" pos={[0, 0, 0]} w={2} h={2.5} forca={.55} /></group>
      <group ref={folha} position={[-W / 2, 0, .07]}>
        <P g={caixa(W, H, .05, .015)} c={VERDE} position={[W / 2, H / 2, 0]} />{[.36, .94].map(y => <P key={y} g={caixa(W * .7, .42, .02, .01)} c="#238578" position={[W / 2, y, .026]} />)}
        <P g={esf(.034)} c="#ffd27a" position={[W - .09, H * .48, .055]} />
      </group>
      <mesh geometry={plano(.82, .18)} material={mm.nome} position={[0, H + .17, .08]} />
    </group>
  );
}
export function Portas() {
  return (
    <Sala parede="#7d2242" chao="#4a1229" teto="#3a0d20" fundo={-2.7}>
      <Parado>{Array.from({ length: 30 }, (_, i) => <mesh key={i} geometry={plano(.32, 6)} material={mat('#8a294b')} position={[-9.3 + i * .64, 3, -2.695]} receiveShadow />)}
      <P g={caixa(34, .5, .05, .01)} c="#5a1730" position={[0, .25, -2.66]} /></Parado>
      <Chega dx={-.82} esc={.8}><Desliza>
        {AREAS.map((_, i) => <Porta key={i} i={i} pos={[.05 + (i % 3) * 1.02, i < 3 ? 1.74 : 0, -2.6]} />)}
        <Parado><P g={caixa(4.2, .12, .62, .02)} c="#f0b04a" position={[1.1, 1.67, -2.35]} />{[-.93, -.5, .51, .61, 1.53, 1.63, 2.6, 3.12].map(x => <P key={x} g={cil(.014, .014, .42, 8)} c="#ffd9a0" position={[x, 1.94, -2.08]} />)}<P g={caixa(4.2, .035, .05, .01)} c="#ffd9a0" position={[1.1, 2.16, -2.08]} />
        
        {[[3.1, -1.9]].map(([x, z]) => <group key={x} position={[x, 0, z]}><P g={cil(.2, .15, .4, 20)} c="#fff3e4" position-y={.2} />{Array.from({ length: 9 }, (_, i) => <P key={i} g={FOLHA} c={i % 2 ? '#2a9d8f' : '#1f7d70'} position-y={.36} rotation={[.2 + (i % 3) * .26, i * 2.4, 0, 'YXZ']} scale={.8 + (i % 3) * .12} />)}</group>)}
        {[-.6, 1.1, 2.8].map(x => <group key={x} position={[x, 3.25, -1.7]}><P g={cil(.008, .008, 2, 6)} c="#fff3e4" position-y={1.05} /><P g={cil(.05, .22, .2, 24)} c="#f0b04a" /><mesh geometry={esf(.08)} material={luz('#ffe9bd')} position-y={-.09} /><Halo cor="#ffcf7a" pos={[0, -.1, .1]} w={1.5} forca={.35} /></group>)}</Parado>
      </Desliza><Parado><P g={caixa(1.5, .03, 5, .012)} c="#d9663f" position={[-.55, .015, 0]} /><P g={caixa(1.3, .032, 5, .012)} c="#e88a5a" position={[-.55, .016, 0]} /></Parado></Chega>
    </Sala>
  );
}
const FOLHA = new THREE.SphereGeometry(1, 14, 10).scale(.09, .42, .02).translate(0, .42, 0);

/* ---------- Sprint Manager: uma pista de sprint, com os estados como metas ---------- */
export const PASSO = 3.3;
export function Pista() {
  const anda = useRef<THREE.Group>(null), pub = useRef<THREE.InstancedMesh>(null), x = useRef(-PASSO);
  const gente = useMemo(() => { const r = sorte(21), c = ['#ffd23f', '#ff6b4a', '#f7f3ea', '#37c9a0', '#6fa8ff', '#ff9fb6']; return Array.from({ length: 420 }, (_, i) => ({ x: -9 + (i % 84) * .34 + r() * .1, f: Math.floor(i / 84), c: c[Math.floor(r() * 6)], o: r() * 6 })); }, []);
  const placas = useMemo(() => SPRINT.map(([n], i) => new THREE.MeshBasicMaterial({ toneMapped: false, map: pintura(768, 240, (g, w, h) => { g.fillStyle = ['#2f6df0', '#37a98a', '#ff5a36', '#8a55d6', '#ffb81f'][i]; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = `${n.length > 9 ? 112 : 130}px ${TITULO}`; g.textAlign = 'center'; g.fillText(n, w / 2, 160); }) })), []);
  const aux = useMemo(() => ({ m: new THREE.Matrix4(), cor: new THREE.Color() }), []);
  useAnima((t, dt) => {
    const alvo = -useEstado.getState().sprint * PASSO, d = alvo - x.current, v = Math.sign(d) * Math.min(Math.abs(d), dt * 3.4 * Math.min(1, .25 + Math.abs(d)));
    x.current += v; mundo.corre = Math.abs(d) > .04 ? -Math.sign(d) : 0; anda.current!.position.x = x.current;
    const festa = useEstado.getState().sprint === 4 && !mundo.corre ? 1 : .3;
    gente.forEach((g, i) => { aux.m.makeScale(1, 1, 1).setPosition(g.x, 1.02 + g.f * .34 + Math.abs(Math.sin(t * (2 + festa * 4) + g.o)) * .1 * festa, -3.2 - g.f * .42); pub.current!.setMatrixAt(i, aux.m); if (t < 1 || i === 0) pub.current!.setColorAt(i, aux.cor.set(g.c)); });
    if (!pub.current!.userData.ok) { gente.forEach((g, i) => pub.current!.setColorAt(i, aux.cor.set(g.c))); pub.current!.instanceColor!.needsUpdate = true; pub.current!.userData.ok = 1; }
    pub.current!.instanceMatrix.needsUpdate = true;
  });
  return (
    <Sala parede="#10275c" chao="#c2452c" teto="#0a1a40" fundo={-5.6}>
      <group ref={anda}><Parado>
        {[-1.55, -.75, .05, .85, 1.65].map(z => <mesh key={z} geometry={plano(44, .045)} material={mat('#fff3e4')} position={[8, .004, z]} rotation-x={-Math.PI / 2} receiveShadow />)}
        <P g={caixa(44, .3, .5, .02)} c="#2f8f5b" position={[8, -.1, -2.05]} castShadow={false} />
        {[0, 1, 2, 3, 4].map(f => <P key={f} g={caixa(44, .34, .44, .01)} c={f % 2 ? '#1c3f8a' : '#234c9f'} position={[8, .68 + f * .34, -3.2 - f * .42]} castShadow={false} />)}
        <P g={caixa(44, .95, .08, .01)} c="#f7f3ea" position={[8, .42, -2.95]} castShadow={false} />
        </Parado><instancedMesh ref={pub} args={[PESSOA, PUBLICO, 420]} frustumCulled={false} />
        <Parado>{SPRINT.map((_, i) => (
          <group key={i} position={[i * PASSO + .95, 0, 0]}>
            <P g={caixa(2.1, .72, .07, .03)} c="#f7f3ea" position={[0, 1.95, -1.98]} /><mesh geometry={plano(2.02, .63)} material={placas[i]} position={[0, 1.95, -1.94]} />{[-.85, .85].map(k => <P key={k} g={cil(.03, .03, 1.7, 10)} c="#f7f3ea" position={[k, .85, -2]} />)}
            <mesh geometry={plano(.13, 3.25)} material={mat('#fff3e4')} position={[-.45, .006, .05]} rotation-x={-Math.PI / 2} />
          </group>
        ))}
        {[-4.5, 1.2, 6.9, 12.6, 18.3].map(k => <group key={k} position={[k, 0, -4.9]}><P g={cil(.05, .07, 5.2, 10)} c="#cfd8ee" position-y={2.6} /><P g={caixa(1.1, .5, .1, .03)} c="#cfd8ee" position-y={3.55} />{[-.36, 0, .36].map(q => <mesh key={q} geometry={esf(.11)} material={luz('#fffbe8', 1.2)} position={[q, 3.55, .07]} />)}<Halo cor="#cfe0ff" pos={[0, 3.55, .2]} w={3.4} h={2.4} forca={.55} /></group>)}</Parado>
      </group>
    </Sala>
  );
}
const PESSOA = junta([new THREE.CapsuleGeometry(.105, .16, 4, 10), new THREE.SphereGeometry(.075, 10, 8).translate(0, .25, 0)]), PUBLICO = new THREE.MeshStandardMaterial({ roughness: .9 });

/* ---------- Task Manager: a parede das notas ---------- */
const NOTA = (() => { const g = new THREE.PlaneGeometry(.62, .62, 10, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, .012 + Math.max(0, -y) ** 2 * .7); } g.computeVertexNormals(); return g; })();
const COLUNA = [-.05, .87, 1.79];
function NotaNaParede({ n, lin }: { n: Nota; lin: number }) {
  const ref = useRef<THREE.Mesh>(null), vai = useRef<{ x: number; y: number; k: number } | null>(null);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide, map: pintura(300, 300, g => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, 300, 300); g.fillStyle = '#1d2b2a'; g.font = `700 41px ${TEXTO}`; const l: string[] = ['']; n.nome.split(' ').forEach(w => { const a = (l[l.length - 1] + ' ' + w).trim(); if (g.measureText(a).width > 256 && l[l.length - 1]) l.push(w); else l[l.length - 1] = a; }); l.slice(0, 4).forEach((s, i) => g.fillText(s, 24, 74 + i * 50, 256));
  }) }), [n.nome]);
  const cor = useMemo(() => ['#ff9fb6', '#ffd84d', '#7fe0b4'].map(c => new THREE.Color(c)), []);
  useAnima((_, dt) => {
    const o = ref.current!, x = COLUNA[n.estado], y = 2.1 - lin * .72; vai.current ??= { x: x - 1.4, y: 3.6, k: 1 };
    const q = vai.current, d = Math.hypot(x - q.x, y - q.y), k = 1 - Math.exp(-dt * 5); q.x += (x - q.x) * k; q.y += (y - q.y) * k;
    o.position.set(q.x, q.y, -2.18 + Math.min(.55, d * .5)); o.rotation.z = Math.sin(n.id * 7) * .055 - d * .25; m.color.lerp(cor[n.estado], k);
  });
  return <mesh ref={ref} geometry={NOTA} material={m} castShadow receiveShadow />;
}
export function Parede() {
  const notas = useEstado(s => s.notas);
  const tit = useMemo(() => TAREFA.map(t => new THREE.MeshBasicMaterial({ transparent: true, map: pintura(512, 110, (g, w) => { g.fillStyle = '#fff8ea'; g.font = `78px ${TITULO}`; g.textAlign = 'center'; g.fillText(t, w / 2, 80, 500); }) })), []);
  const feixe = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff0c2', transparent: true, opacity: .06, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), []);
  return (
    <Sala parede="#1f7a78" chao="#c98d57" teto="#145553" fundo={-2.3}>
      <Parado>{Array.from({ length: 34 }, (_, i) => <P key={i} g={caixa(.98, .02, 7, .004)} c={['#c98d57', '#c08450', '#d1965f'][i % 3]} position={[-16.5 + i, .008, .9]} castShadow={false} />)}
      <P g={caixa(34, .22, .06, .01)} c="#fff8ea" position={[0, .13, -2.27]} />
      {/* janela à esquerda, com o sol a entrar */}
      <group position={[-3.2, 2.1, -2.26]}><mesh geometry={plano(1.9, 2.3)} material={luz('#ffe7ae')} /><Halo cor="#ffd98a" pos={[0, 0, .1]} w={5} h={5} forca={.38} />{[-.95, 0, .95].map(x => <P key={x} g={caixa(.08, 2.4, .09, .01)} c="#fff8ea" position-x={x} />)}{[-1.15, 0, 1.15].map(y => <P key={y} g={caixa(1.98, .08, .09, .01)} c="#fff8ea" position-y={y} />)}</group>
      {[0, 1].map(i => <mesh key={i} geometry={plano(1.1, 6)} material={feixe} position={[-1.7 + i * .95, 1.1, -1.1 + i * .1]} rotation={[-.3, .3, .85]} />)}</Parado>
      <Chega dx={-1.05}>
        {[0, 1, 2].map(i => <group key={i}><P g={caixa(.84, 2.6, .05, .02)} c={['#1a6866', '#196361', '#1a6866'][i]} position={[COLUNA[i], 1.58, -2.27]} /><mesh geometry={plano(.84, .18)} material={tit[i]} position={[COLUNA[i], 2.68, -2.2]} /></group>)}
        {[0, 1, 2].flatMap(c => notas.filter(n => n.estado === c).map((n, i) => <NotaNaParede key={n.id} n={n} lin={i} />))}
      </Chega>
      <Parado><group position={[-2.7, 0, -1.6]}><P g={cil(.3, .22, .5, 24)} c="#ff7a4d" position-y={.25} />{Array.from({ length: 12 }, (_, i) => <P key={i} g={FOLHA} c={i % 2 ? '#2f9e6b' : '#4dbd80'} position-y={.45} rotation={[.12 + (i % 4) * .2, i * 2.4, 0, 'YXZ']} scale={1.15 + (i % 3) * .18} />)}</group>
      <group position={[1.75, 0, -1.2]} rotation-y={.3}>{[0, 1, 2].map(i => <P key={i} g={caixa(.5, .09, .36, .015)} c={['#ffd84d', '#ff7a4d', '#fff8ea'][i]} position={[i * .02, .05 + i * .092, 0]} rotation-y={i * .22} />)}<P g={cil(.07, .06, .14, 20)} c="#ff9fb6" position={[0, .35, 0]} /></group></Parado>
    </Sala>
  );
}

/* ---------- Article Code Generator: a linha das meias ---------- */
const MEIA = (() => {
  const s = new THREE.Shape(); s.moveTo(-.16, .5); s.lineTo(.16, .5); s.lineTo(.16, -.05); s.quadraticCurveTo(.17, -.18, .32, -.23); s.lineTo(.5, -.27); s.bezierCurveTo(.72, -.33, .7, -.6, .5, -.6); s.lineTo(.02, -.6); s.quadraticCurveTo(-.2, -.6, -.2, -.36); s.closePath();
  const b = new THREE.Shape(); b.moveTo(.45, -.262); b.lineTo(.5, -.27); b.bezierCurveTo(.72, -.33, .7, -.6, .5, -.6); b.lineTo(.42, -.6); b.closePath();
  const f = (q: THREE.Shape, d: number, r: number) => new THREE.ExtrudeGeometry(q, { depth: d, bevelSize: r, bevelThickness: .03, bevelSegments: 4, curveSegments: 14 });
  return { corpo: f(s, .07, .03), bico: f(b, .072, .036), cano: caixa(.42, .15, .16, .035) };
})();
const PAR = [['#ff9fb6', '#c2263d'], ['#ffd23f', '#1c4fc4'], ['#37c9a0', '#fff3e4'], ['#fff3e4', '#ff5a36'], ['#6fa8ff', '#ffd23f']];
export const RITMO = 2.6; // segundos entre cada par
export function Fabrica() {
  const tapete = useRef<THREE.Group>(null), raio = useRef<THREE.Mesh>(null), rolos = useRef<THREE.Group>(null), sinal = useRef<THREE.MeshBasicMaterial>(null);
  const etiqueta = useMemo(() => new THREE.MeshBasicMaterial({ map: pintura(200, 130, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1420'; let x = 14; for (let i = 0; x < w - 16; i++) { const l = 3 + (i * 7 % 4) * 3; g.fillRect(x, 14, l, 78); x += l + 4 + (i % 3) * 2; } g.font = `700 26px ${TEXTO}`; g.textAlign = 'center'; g.fillText('PK 00418', w / 2, 118); }) }), []);
  useAnima(t => {
    const k = (t / RITMO) % 1, n = Math.floor(t / RITMO), anda = passo(.0, .55, k); // anda e para, ao ritmo do leitor
    tapete.current!.children.forEach((g, i) => { const q = ((i - n - anda) % 5 + 5) % 5; g.position.x = q * 1.12 - 1.45; (g.children[1] as THREE.Object3D).visible = g.position.x < .82 - .02 || (g.position.x < .9 && k > .72); });
    raio.current!.visible = k > .6 && k < .8; raio.current!.position.z = -1.42 + Math.sin((k - .6) / .2 * Math.PI) * .5;
    sinal.current!.color.set(k > .72 ? '#37ff9e' : '#ff4a3d'); rolos.current!.children.forEach(r => { r.rotation.y = -(n + anda) * 7; });
  });
  return (
    <Sala parede="#e9a23b" chao="#6b3a2a" teto="#a3602a" fundo={-3.3}>
      <Parado>{Array.from({ length: 40 }, (_, i) => <P key={i} g={caixa(.5, 6, .06, .02)} c={i % 2 ? '#e39a33' : '#eca944'} position={[-10 + i * .52, 3, -3.27]} castShadow={false} />)}
      <P g={caixa(34, .9, .05, .01)} c="#b5432b" position={[0, .45, -3.2]} /></Parado>
      <Chega dx={-.55}>
        {/* prateleiras com caixas */}
        <Parado>{[1.42, 2.18, 2.94].map((y, j) => <group key={y}><P g={caixa(4.2, .06, .5, .01)} c="#8a3a26" position={[1.35, y, -2.95]} />{Array.from({ length: 7 }, (_, i) => <group key={i} position={[-.5 + i * .61, y + .24, -2.95]} rotation-y={Math.sin(i * 5 + j) * .06}><P g={caixa(.5, .4, .4, .02)} c={PAR[(i * 2 + j) % 5][0]} /><P g={caixa(.51, .09, .41, .012)} c={PAR[(i * 2 + j) % 5][1]} position-y={.1} /><mesh geometry={plano(.2, .13)} material={etiqueta} position={[.08, -.08, .203]} /></group>)}</group>)}</Parado>
        {/* tapete rolante */}
        <group position={[1.1, 0, -1.15]}>
          <P g={caixa(5.6, .13, .96, .05)} c="#2b2833" position-y={.7} /><P g={caixa(5.6, .1, .06, .02)} c="#f2f0ea" position={[0, .7, .5]} /><mesh geometry={plano(5.6, .05)} material={luz('#ff5a36')} position={[0, .7, .532]} />
          {[-2.3, -.4, 1.5].map(x => [-.36, .36].map(z => <P key={`${x}${z}`} g={cil(.035, .045, .66, 12)} c="#8f8a99" position={[x, .33, z]} />))}
          <group ref={rolos}>{Array.from({ length: 2 }, (_, i) => <P key={i} g={cil(.085, .085, .9, 18)} c="#8f8a99" position={[i ? 2.78 : -2.78, .7, 0]} rotation-x={Math.PI / 2} />)}</group>
        </group>
        <group ref={tapete} position={[.25, .775, -1.2]}>{PAR.map(([a, b], i) => (
          <group key={i}>
            <group rotation-x={-Math.PI / 2 + .18} scale={.62}><P g={MEIA.corpo} c={b} position={[.07, .05, 0]} /><P g={MEIA.corpo} c={a} position={[0, 0, .1]} /><P g={MEIA.bico} c={b} position={[0, 0, .1]} /><P g={MEIA.cano} c={b} position={[0, .48, .135]} /></group>
            <mesh geometry={plano(.2, .13)} material={etiqueta} position={[-.005, .155, -.08]} rotation-x={-Math.PI / 2 + .18} />
          </group>
        ))}</group>
        {/* pórtico do leitor */}
        <group position={[1.02, .7, -1.15]}>
          {[-.56].map(z => <P key={z} g={caixa(.3, .95, .1, .03)} c="#f2f0ea" position={[0, .45, z]} />)}<P g={caixa(.36, .2, 1.26, .05)} c="#f2f0ea" position-y={.98} /><P g={caixa(.38, .06, 1.28, .02)} c="#b5432b" position-y={.88} />
          <mesh geometry={esf(.06)} position={[0, 1.13, .45]}><meshBasicMaterial ref={sinal} toneMapped={false} /></mesh>
        </group>
        <mesh ref={raio} geometry={caixa(.5, .008, .03, .003)} material={luz('#37ff9e', 1.3)} position={[1.02, .95, -1.15]} />
        {[[2.7, .1], [2.35, .62]].map(([x, z], i) => <group key={i} position={[x, 0, z - .3]} rotation-y={-.3 + i * .5}><P g={caixa(.56, .42, .46, .02)} c="#c98d57" position-y={.21} /><P g={caixa(.1, .43, .47, .005)} c="#e8c08f" position-y={.21} /></group>)}
      </Chega>
      {[-3.4, -.4, 2.6].map(x => <group key={x} position={[x, 3.75, -1.5]}><P g={cil(.01, .01, 2, 6)} c="#6b3a2a" position-y={1.1} /><P g={cil(.09, .36, .24, 28)} c="#b5432b" /><mesh geometry={esf(.11)} material={luz('#fff3cf')} position-y={-.1} /><Halo cor="#ffe0a0" pos={[0, -.2, .1]} w={2.2} forca={.4} /></group>)}
    </Sala>
  );
}

/** A laje entre dois andares, vista em corte quando se desce. */
export function Laje({ y, terra, tubo }: { y: number; terra: string; tubo: string }) {
  const pedras = useMemo(() => { const r = sorte(Math.round(y * -13) + 5); return Array.from({ length: 34 }, () => [(r() - .5) * 26, (r() - .5) * 1.1, .08 + r() * .2, r() * 3]); }, [y]);
  return (
    <group position={[0, y, 0]}><Parado>
      <P g={caixa(40, 1.75, 7.6, .02)} c={terra} position-z={-2.6} castShadow={false} />
      {pedras.map(([x, h, s, a], i) => <P key={i} g={PEDRA} c={i % 3 ? '#8b7a6a' : '#a8937c'} position={[x, h, 1.2]} scale={[s * 1.5, s, s * .5]} rotation-z={a} castShadow={false} />)}
      <P g={cil(.11, .11, 40, 16)} c={tubo} position={[0, .1, 1.32]} rotation-z={Math.PI / 2} />{Array.from({ length: 14 }, (_, i) => <P key={i} g={cil(.145, .145, .13, 16)} c={tubo} position={[-13 + i * 2, .1, 1.32]} rotation-z={Math.PI / 2} />)}
    </Parado></group>
  );
}
const PEDRA = new THREE.IcosahedronGeometry(1, 1);
