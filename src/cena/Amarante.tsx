import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { caixa, cil, esf, luz, mat, mundo, P, Parado, pintura, plano, sorte, TITULO, useAnima, type V3 } from './base';

/* Amarante: a serra, o Tâmega, a ponte e a igreja de São Gonçalo. De tarde no topo, de noite no fim. */
const COR = {
  dia: { ceu: ['#0f3f63', '#2f7f9c', '#f08f6c', '#ffc977'], serras: [['#5f8f98', '#f0b78c'], ['#3f7480', '#d99f80'], ['#2a5a63', '#9f8a78'], ['#1f4a49', '#4f6e62']], agua: '#3c7f8a', pedra: '#d3bda3', pedraE: '#b0977c', parede: '#f3dcc0', telha: '#c4532f', janela: '#5b4636', arvore: ['#2c6b4a', '#3a7f4f', '#235a45'] },
  noite: { ceu: ['#050b1c', '#0a1a38', '#163a66', '#3a6a8e'], serras: [['#1a3a5c', '#2b5578'], ['#132d49', '#21466a'], ['#0d2238', '#173450'], ['#091a2b', '#10283e']], agua: '#0f2c47', pedra: '#4f5f78', pedraE: '#3a4860', parede: '#5d6c88', telha: '#3a3346', janela: '#ffc65c', arvore: ['#0e2a30', '#123438', '#0b2329'] },
};
type Paleta = typeof COR.dia;

function serra([topo, fundo]: string[], semente: number, w: number, base: number, alto: number) {
  const r = sorte(semente), f = Array.from({ length: 6 }, (_, i) => [(.09 + i * .13) * (1 + r() * .4), r() * 9, .5 / (i + 1)]), n = 160;
  const pos: number[] = [], cor: number[] = [], idx: number[] = [], a = new THREE.Color(topo), b = new THREE.Color(fundo);
  for (let i = 0; i <= n; i++) {
    const x = (i / n - .5) * w, h = alto * (.62 + f.reduce((s, [q, o, m]) => s + Math.sin(x * q + o) * m, 0) * .34);
    pos.push(x, base + h, 0, x, base, 0); a.toArray(cor, i * 6); b.toArray(cor, i * 6 + 3);
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.setIndex(idx);
  return g;
}
const SERRA = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });

function ponte() {
  const s = new THREE.Shape(), deck = (x: number) => 1.02 + .3 * Math.cos((x - 1) / 7.2 * Math.PI / 2);
  s.moveTo(-7, -1.4); for (let x = -7; x <= 9; x += .4) s.lineTo(x, deck(x)); s.lineTo(9, -1.4); s.closePath();
  [[-3.6, 1.35, -.55], [1, 1.85, -.5], [5.5, 1.35, -.55]].forEach(([x, q, y]) => { const h = new THREE.Path(); h.moveTo(x - q, -1.38); h.lineTo(x - q, y); h.absarc(x, y, q, Math.PI, 0, true); h.lineTo(x + q, -1.38); h.closePath(); s.holes.push(h); });
  return new THREE.ExtrudeGeometry(s, { depth: 1.3, bevelEnabled: false, curveSegments: 28 });
}
const PONTE = ponte(), TELHADO = new THREE.CylinderGeometry(.62, .62, 1, 3, 1).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), CONE = new THREE.ConeGeometry(.5, 1, 4).rotateY(Math.PI / 4), CUPULA = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);

function Obelisco({ pos, c }: { pos: V3; c: Paleta }) {
  return <group position={pos}><P g={caixa(.34, .5, .34, .02)} c={c.pedra} position-y={.25} /><P g={CONE} c={c.pedra} position-y={1.05} scale={[.26, 1.15, .26]} /><P g={esf(.09)} c={c.pedra} position-y={1.66} /></group>;
}
function Igreja({ c }: { c: Paleta }) {
  const jan = c.janela;
  return (
    <group position={[-1.9, .1, -16.9]} rotation-y={-.12} scale={.6}>
      <P g={caixa(5.4, 2.7, 2.6, .03)} c={c.parede} position={[0, 1.35, 0]} /><P g={caixa(5.7, .16, 2.9, .03)} c={c.pedra} position={[0, 2.72, 0]} />
      <P g={TELHADO} c={c.telha} position={[0, 2.95, 0]} scale={[5.5, .9, 2.5]} />
      <P g={cil(.95, .95, .9)} c={c.pedra} position={[1.4, 3.6, 0]} /><P g={CUPULA} c={c.telha} position={[1.4, 4.02, 0]} scale={[1.05, .9, 1.05]} /><P g={cil(.16, .2, .5)} c={c.pedra} position={[1.4, 5.05, 0]} />
      <P g={caixa(1.15, 4.6, 1.15, .02)} c={c.parede} position={[-2.7, 2.3, .4]} /><P g={caixa(1.35, .14, 1.35, .02)} c={c.pedra} position={[-2.7, 4.6, .4]} /><P g={CONE} c={c.telha} position={[-2.7, 5.15, .4]} scale={[1.7, 1.05, 1.7]} />
      <P g={caixa(.4, .75, .1, .02)} m={mat(jan)} position={[-2.7, 3.7, .96]} />
      {[-1.4, -.5, .4, 1.3, 2.1].map(x => <P key={x} g={caixa(.3, .62, .08, .02)} c={jan} position={[x, 1.75, 1.32]} />)}
      <P g={caixa(1, 1.7, .14, .02)} c={c.pedra} position={[-.9, .85, 1.32]} />
    </group>
  );
}
function Casario({ c, noite }: { c: Paleta; noite: boolean }) {
  const casas = useMemo(() => {
    const r = sorte(41), l: { p: V3; w: number; h: number; t: string; j: boolean[] }[] = [];
    for (const [x0, n, z, y] of [[-17, 9, -17.5, -.6], [-15.5, 7, -20, .5], [13.5, 6, -17, -.5], [9.5, 6, -19, .1], [-6, 6, -22, .8]] as number[][])
      for (let i = 0; i < n; i++) l.push({ p: [x0 + i * 1.32 + r() * .3, y + r() * .25, z + r()], w: 1.1 + r() * .35, h: 1.1 + r() * 1.1, t: ['#f3dcc0', '#f7e8d4', '#eec9a3', '#f2cfc0', '#fbf1e2'][Math.floor(r() * 5)], j: [r() > .4, r() > .4, r() > .5, r() > .3] });
    return l;
  }, []);
  return <>{casas.map((k, i) => (
    <group key={i} position={k.p}>
      <P g={caixa(1, 1, 1, .001)} c={noite ? c.parede : k.t} position-y={k.h / 2} scale={[k.w, k.h, 1]} castShadow={false} />
      <P g={TELHADO} c={c.telha} position-y={k.h + .12} scale={[k.w * 1.08, .55, 1]} castShadow={false} />
      {k.j.map((a, j) => <mesh key={j} geometry={plano(.17, .25)} material={noite && a ? luz(c.janela) : mat(noite ? '#26334d' : c.janela)} position={[(j % 2 - .5) * k.w * .48, k.h * (j < 2 ? .72 : .34), .51]} />)}
    </group>
  ))}</>;
}
function Longe({ c, noite }: { c: Paleta; noite: boolean }) {
  const serras = useMemo(() => c.serras.map((s, i) => serra(s, 7 + i * 13, 96, -1.4, [9, 6.6, 4.7, 3.1][i])), [c]);
  const arv = useMemo(() => { const r = sorte(9); return Array.from({ length: 46 }, (_, i) => { const e = i < 26; return { p: [e ? -18 + r() * 10.5 : 10 + r() * 11, -1 + r() * .7, -15.4 - r() * 1.4] as V3, s: .55 + r() * .75, c: Math.floor(r() * 3) }; }); }, []);
  return (
    <Parado>
      {serras.map((g, i) => <mesh key={i} geometry={g} material={SERRA} position-z={[-38, -33, -28, -23][i]} />)}
      <Casario c={c} noite={noite} /><Igreja c={c} />
      {arv.map((a, i) => <P key={i} g={esf(1)} c={c.arvore[a.c]} position={a.p} scale={[a.s, a.s * 1.15, a.s]} castShadow={false} />)}
      <group position={[-1.6, 0, -13.6]}>
        <P g={PONTE} c={c.pedra} />
        {[-1.3, 3.25].map(x => <P key={x} g={cil(.62, .78, 1.9, 12)} c={c.pedraE} position={[x, -.5, 1.35]} />)}
        {[[-6.6, 1.02], [8.6, .98]].map(([x, y]) => <group key={x}><Obelisco pos={[x, y, 1.1]} c={c} /><Obelisco pos={[x, y, .2]} c={c} /></group>)}
      </group>
    </Parado>
  );
}

/** O nome, em letras com espessura, de pé atrás dele. */
function Nome({ linhas, cor, lado }: { linhas: string[]; cor: string; lado: string }) {
  const ref = useRef<THREE.Group>(null), alt = linhas.length;
  const { t, w, mats } = useMemo(() => {
    const c = document.createElement('canvas').getContext('2d')!; c.font = `300px ${TITULO}`;
    const w = 2048, h = alt === 1 ? 330 : 900;
    const t = pintura(w, h, g => {
      let px = 300; g.font = `${px}px ${TITULO}`; const m = Math.max(...linhas.map(l => g.measureText(l).width)); px *= (w - 30) / m; g.font = `${px}px ${TITULO}`;
      g.fillStyle = '#fff'; g.textAlign = alt === 1 ? 'center' : 'left'; g.textBaseline = 'alphabetic'; linhas.forEach((l, i) => g.fillText(l, alt === 1 ? w / 2 : 10, (alt === 1 ? h * .8 : px * .8 + i * px * .86)));
    });
    const faz = (k: string) => new THREE.MeshStandardMaterial({ map: t, color: k, alphaTest: .5, roughness: .6, side: THREE.DoubleSide });
    return { t, w: w / h, mats: [faz(cor), faz(lado)] };
  }, [linhas, cor, lado, alt]);
  void t;
  useAnima(() => {
    const g = ref.current!; g.visible = (alt === 1) === mundo.largo; if (!g.visible) return;
    const [x, y, l] = letreiro.v; g.position.set(x, y, -2.6); g.scale.setScalar(l);
  });
  return <group ref={ref}>{Array.from({ length: 9 }, (_, i) => <mesh key={i} geometry={plano(1, 1)} material={mats[i ? 1 : 0]} scale-y={1 / w} position={[0, -i * .0011, -i * .004]} castShadow={i === 0} receiveShadow />)}</group>;
}
export const letreiro = { v: [0, 2.3, 7] };
const UMA = ['Leonardo Reis'], DUAS = ['Leonardo', 'Reis'];

function Gato({ pos }: { pos: V3 }) {
  const cauda = useRef<THREE.Mesh>(null), cab = useRef<THREE.Group>(null), c = '#26222b';
  useAnima(t => { cauda.current!.rotation.z = Math.sin(t * 1.3) * .25; cab.current!.rotation.y = -.5 + Math.sin(t * .5) * .35; });
  return (
    <group position={pos} rotation-y={-.4} scale={1.15}>
      <P g={esf(.13)} c={c} position={[0, .13, 0]} scale={[.85, 1.05, .95]} /><P g={esf(.1)} c={c} position={[0, .26, .03]} scale={[.8, 1.1, .8]} />
      {[-1, 1].map(s => <P key={s} g={cil(.022, .026, .2)} c={c} position={[s * .045, .1, .1]} />)}
      <group ref={cab} position={[0, .4, .07]}><P g={esf(.095)} c={c} scale={[1.05, .92, .95]} />{[-1, 1].map(s => <group key={s}><P g={CONE} c={c} position={[s * .055, .09, 0]} scale={[.07, .09, .05]} /><mesh geometry={esf(.018)} material={luz('#ffd257')} position={[s * .037, .015, .08]} scale={[1, 1.15, .5]} /></group>)}<P g={esf(.012)} c="#e79a9a" position={[0, -.015, .092]} /></group>
      <group position={[.02, .035, -.09]} rotation-x={-1.35}><P ref={cauda} g={CAUDA} c={c} /></group>
    </group>
  );
}
const CAUDA = new THREE.TorusGeometry(.16, .022, 10, 24, 2.6).translate(.12, -.16, 0);

export function Amarante({ noite = false }: { noite?: boolean }) {
  const c = noite ? COR.noite : COR.dia, brilhos = useRef<THREE.Group>(null);
  const ceu = useMemo(() => pintura(1024, 512, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h); c.ceu.forEach((q, i) => k.addColorStop([.3, .53, .68, .755][i], q)); g.fillStyle = k; g.fillRect(0, 0, w, h);
    const r = sorte(5);
    if (noite) {
      for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,255,255,${.25 + r() * .75})`; const s = r() < .06 ? 1.7 : .8; g.beginPath(); g.arc(r() * w, r() * h * .73, s, 0, 7); g.fill(); }
      const l = g.createRadialGradient(560, 318, 10, 560, 318, 95); l.addColorStop(0, 'rgba(255,246,214,.55)'); l.addColorStop(1, 'rgba(255,246,214,0)'); g.fillStyle = l; g.fillRect(400, 180, 340, 260); g.fillStyle = '#fff4d2'; g.beginPath(); g.arc(560, 318, 13, 0, 7); g.fill();
    } else {
      const l = g.createRadialGradient(470, 384, 8, 470, 384, 210); l.addColorStop(0, 'rgba(255,246,205,1)'); l.addColorStop(.12, 'rgba(255,232,170,.85)'); l.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = l; g.fillRect(200, 100, 600, 412);
      for (let i = 0; i < 9; i++) { const x = r() * w, y = 262 + r() * 92, L = 60 + r() * 110; for (let j = 0; j < 16; j++) { g.fillStyle = `rgba(255,${205 + r() * 30},${180 + r() * 30},.09)`; g.beginPath(); g.ellipse(x + (r() - .5) * L * 1.6, y + (r() - .5) * 8, L * .5 * r() + 14, 3 + r() * 7, 0, 0, 7); g.fill(); } }
    }
  }), [c, noite]);
  const matCeu = useMemo(() => new THREE.MeshBasicMaterial({ map: ceu, toneMapped: false }), [ceu]);
  const agua = useMemo(() => new THREE.MeshBasicMaterial({ color: c.agua, transparent: true, opacity: .52 }), [c]);
  const risco = useMemo(() => new THREE.MeshBasicMaterial({ color: noite ? '#ffd98a' : '#ffe9c4', transparent: true, opacity: noite ? .3 : .5 }), [noite]);
  const pos = useMemo(() => { const r = sorte(3); return Array.from({ length: 34 }, () => [(r() - .5) * 30, -1.09, -8 - r() * 8, .5 + r() * 1.6, r() * 6]); }, []);
  useAnima(t => brilhos.current!.children.forEach((b, i) => { b.scale.x = pos[i][3] * (.7 + .3 * Math.sin(t * .9 + pos[i][4])); b.position.x = pos[i][0] + Math.sin(t * .25 + pos[i][4]) * .3; }));

  return (
    <group>
      <mesh geometry={plano(110, 46)} material={matCeu} position={[4, 12.6, -44]} />
      <Longe c={c} noite={noite} />
      <group scale-y={-1} position-y={-2.24}><Longe c={c} noite={noite} /></group>
      <mesh geometry={plano(110, 46)} material={matCeu} position={[4, -14.8, -44]} rotation-x={Math.PI} scale-x={-1} />
      <mesh geometry={plano(110, 44)} material={agua} position={[0, -1.11, -28]} rotation-x={-Math.PI / 2} renderOrder={2} />
      <group ref={brilhos}>{pos.map((p, i) => <mesh key={i} geometry={plano(1, .035)} material={risco} position={[p[0], p[1], p[2]]} rotation-x={-Math.PI / 2} renderOrder={3} />)}</group>
      {!noite && <><Nome linhas={UMA} cor="#fff6e6" lado="#d9663f" /><Nome linhas={DUAS} cor="#fff6e6" lado="#d9663f" /></>}
      {/* o miradouro onde ele está */}
      <Parado>
      {Array.from({ length: 24 }, (_, i) => { const a = i % 12, b = Math.floor(i / 12); return <P key={i} g={caixa(1.36, .3, 1.36, .035)} c={[c.pedra, c.pedraE, noite ? '#465672' : '#c4ab8f'][(a * 5 + b * 3) % 3]} position={[(a - 6) * 1.4 + b * .7, -.15, .62 - b * 1.4]} />; })}
      <P g={caixa(18, 1.6, 2.6, .03)} c={c.pedraE} position={[0, -1.12, -.06]} />
      {Array.from({ length: 27 }, (_, i) => <P key={i} g={cil(.016, .016, .8, 8)} c={noite ? '#1b2436' : '#23404a'} position={[(i - 13) * .34 * 1.9, .4, -1.3]} />)}
      {[.8, .42].map(y => <P key={y} g={caixa(18, y > .5 ? .055 : .03, .05, .012)} c={noite ? '#1b2436' : '#23404a'} position={[0, y, -1.3]} />)}
      <group position={[1.72, 0, -1]} scale={.7}>
        <P g={cil(.05, .085, 2.5, 14)} c="#1f3b44" position-y={1.25} /><P g={cil(.13, .16, .22, 14)} c="#1f3b44" position-y={.11} />
        <mesh geometry={esf(.15)} material={luz(noite ? '#ffdf9a' : '#ffe7b5', noite ? 1.25 : 1)} position-y={2.62} /><P g={cil(.03, .19, .13, 14)} c="#1f3b44" position-y={2.82} />
      </group>
      </Parado>
      <Gato pos={[-1.02, 0, -.72]} />
      <Parado>
      <group position={[2.35, 0, -.75]}><P g={cil(.24, .17, .36, 20)} c={noite ? '#6e3b33' : '#b9502f'} position-y={.18} />{Array.from({ length: 11 }, (_, i) => <P key={i} g={esf(.15)} c={c.arvore[i % 3]} position={[Math.sin(i * 2.4) * .17, .46 + (i % 4) * .1, Math.cos(i * 2.4) * .17]} />)}{Array.from({ length: 9 }, (_, i) => <P key={i} g={esf(.045)} c={noite ? '#a34d6a' : '#f06a8a'} position={[Math.sin(i * 1.9) * .27, .48 + (i % 4) * .11, Math.cos(i * 1.9) * .27]} />)}</group>
      </Parado>
    </group>
  );
}
