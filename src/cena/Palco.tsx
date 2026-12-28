import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Amarante, letreiro } from './Amarante';
import { Fabrica, Ginasio, Laje, Parede, Pista, Portas } from './Andares';
import { calmo, mistura, mundo, passo } from './base';
import { Leo } from './Leo';
import { ONDE, posa } from './poses';

export const DESCE = 8; // altura de cada andar
const FOV = 26;

/* A luz de cada andar: céu, chão, luz principal (cor, posição, força), contraluz e dois pontos de cor. */
type Luz = { ceu: string; chao: string; h: number; k: string; kp: number[]; ki: number; r: string; ri: number; a: string; ap: number[]; ai: number; b: string; bp: number[]; bi: number; amb: number };
const LUZES: Luz[] = [
  { ceu: '#a9cfe0', chao: '#d98a5c', h: 1.1, k: '#fff0dc', kp: [-3.4, 5, 5.2], ki: 2.5, r: '#ffab61', ri: 5, a: '#ffb56b', ap: [2.4, 1.7, -1.6], ai: 9, b: '#ff8a5c', bp: [-3, .6, -1], bi: 4, amb: .34 },
  { ceu: '#8fc7b8', chao: '#1d3b2e', h: 1.25, k: '#fff6e2', kp: [-2.4, 5.4, 4.6], ki: 3.6, r: '#c9ff5e', ri: 4, a: '#b7ef4a', ap: [2.6, 2.2, -1.6], ai: 13, b: '#4ad0b0', bp: [-3.2, 1.6, -1.4], bi: 12, amb: .42 },
  { ceu: '#ffc4a8', chao: '#6a1c3a', h: .85, k: '#ffeeda', kp: [-3, 5, 4.4], ki: 2.3, r: '#ff9d7a', ri: 3.2, a: '#ffc36b', ap: [1.1, 2.7, -.9], ai: 15, b: '#ff6a8e', bp: [-3.4, 2, -1], bi: 9, amb: .3 },
  { ceu: '#a8c0ff', chao: '#b0452f', h: .9, k: '#f3f6ff', kp: [-3.2, 5.6, 4], ki: 2.8, r: '#a9c8ff', ri: 5, a: '#ffd9a0', ap: [2.6, 2.6, .6], ai: 8, b: '#5f8cff', bp: [-3.4, 2.4, -2], bi: 14, amb: .32 },
  { ceu: '#dff4ec', chao: '#c98d57', h: 1, k: '#ffe9bd', kp: [-4.6, 4.4, 3.4], ki: 3, r: '#ffe0a0', ri: 2.6, a: '#ffd98a', ap: [-2.6, 2, -.8], ai: 10, b: '#7fe0c8', bp: [2.8, 2, .4], bi: 6, amb: .36 },
  { ceu: '#ffeccb', chao: '#a8542f', h: 1, k: '#fff1d6', kp: [-3, 5.2, 4.2], ki: 2.6, r: '#ffc98a', ri: 3, a: '#ffd27a', ap: [1.2, 3, -.6], ai: 12, b: '#ff7a4d', bp: [-3, 1.5, -.8], bi: 7, amb: .34 },
  { ceu: '#4a6f9f', chao: '#1a2a44', h: .75, k: '#b9cfff', kp: [-3.6, 5, 4.6], ki: 1.5, r: '#8fb8ff', ri: 4, a: '#ffc66b', ap: [1.5, 2.5, -.4], ai: 15, b: '#ffb35c', bp: [.9, 1.9, 1.5], bi: 4, amb: .16 },
];

function enquadra(W: number, H: number) {
  const largo = W / H > 1.05 && W > 760, a = W / H, h = largo ? Math.max(3.05, 4.9 / a) : Math.max(4.3, 2.15 / a);
  const d = h / 2 / Math.tan(FOV * Math.PI / 360);
  return { largo, a, h, d, ox: largo ? .17 : 0, y: h * (largo ? .405 : .055) };
}
const LONGE = new THREE.Vector3();

function Camara({ muda }: { muda: (baixo: boolean) => void }) {
  const sol = useRef<THREE.DirectionalLight>(null), contra = useRef<THREE.DirectionalLight>(null), ceu = useRef<THREE.HemisphereLight>(null), a = useRef<THREE.PointLight>(null), b = useRef<THREE.PointLight>(null);
  const { gl, scene } = useThree(), alvo = useMemo(() => new THREE.Object3D(), []), conta = useRef({ n: 0, t: 0, lento: 0, inicio: 0, x: 0, y: 0, pronto: false }), cor = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    const p = new THREE.PMREMGenerator(gl), s = new RoomEnvironment(), rt = p.fromScene(s, .04); scene.environment = rt.texture;
    return () => { scene.environment = null; rt.dispose(); s.dispose(); p.dispose(); };
  }, [gl, scene]);
  useEffect(() => { gl.compileAsync(scene, new THREE.PerspectiveCamera()).catch(() => {}); }, [gl, scene]);

  useFrame(({ camera, size }, delta) => {
    const dt = Math.min(delta, .05), c = camera as THREE.PerspectiveCamera, q = enquadra(size.width, size.height), k = calmo ? 1 : 1 - Math.exp(-dt * 7), n = conta.current;
    if (!calmo) mundo.t += dt; else mundo.t = 1.2;
    mundo.f += ((calmo ? Math.round(mundo.alvo) : mundo.alvo) - mundo.f) * k; if (Math.abs(mundo.alvo - mundo.f) < .0008) mundo.f = mundo.alvo;
    mundo.ceu += (mundo.ceuAlvo - mundo.ceu) * (calmo ? 1 : 1 - Math.exp(-dt * 4)); mundo.largo = q.largo;
    n.x += ((calmo ? 0 : mundo.x) - n.x) * (1 - Math.exp(-dt * 4)); n.y += ((calmo ? 0 : mundo.y) - n.y) * (1 - Math.exp(-dt * 4));

    const i = Math.floor(mundo.f), y = -(i + passo(0, 1, mundo.f - i)) * DESCE;
    c.fov = FOV; c.aspect = q.a; c.position.set(n.x * .28, y + q.y + .02 - n.y * .12 + mundo.ceu * 4.6, q.d);
    c.lookAt(LONGE.set(n.x * .05, y + q.y + mundo.ceu * 5.4, 0));
    c.setViewOffset(size.width, size.height, -q.ox * size.width, 0, size.width, size.height);

    const zn = -2.6, e = (q.d - zn) / q.d, w = q.h * q.a * e, l = w * (q.largo ? .945 : .9), alto = l * (q.largo ? 330 : 900) / 2048;
    letreiro.v = [-q.ox * w, q.y + q.h * e / 2 - q.h * e * (q.largo ? .1 : .075) - alto / 2, l];

    /* a luz muda quando se passa a laje */
    const L = LUZES[Math.round(mundo.f)], v = calmo ? 1 : 1 - Math.exp(-dt * 5), yl = -Math.round(mundo.f) * DESCE;
    const poe = (o: THREE.Light, h: string, f: number) => { o.color.lerp(cor.set(h), v); o.intensity += (f - o.intensity) * v; };
    poe(sol.current!, L.k, L.ki); poe(contra.current!, L.r, L.ri); poe(ceu.current!, L.ceu, L.h); ceu.current!.groundColor.lerp(cor.set(L.chao), v); poe(a.current!, L.a, L.ai); poe(b.current!, L.b, L.bi);
    scene.environmentIntensity += (L.amb - scene.environmentIntensity) * v;
    alvo.position.set(0, y + .6, -.4); sol.current!.position.set(L.kp[0], y + L.kp[1], L.kp[2]); contra.current!.position.set(3.4, y + 3.4, -3.2);
    a.current!.position.set(L.ap[0] + (q.largo ? 0 : -.8), yl + L.ap[1], L.ap[2]); b.current!.position.set(L.bp[0], yl + L.bp[1], L.bp[2]);

    /* se o dispositivo não acompanhar, baixa a resolução */
    /* (só conta depois do arranque, e só se for lento várias vezes seguidas) */
    if (n.inicio < 3) n.inicio += dt; else if (delta < .25) { n.n++; n.t += delta; if (n.n === 60) { n.lento = n.t / n.n > .03 ? n.lento + 1 : 0; if (n.lento === 3) { muda(true); n.lento = 0; } n.n = 0; n.t = 0; } }
    if (import.meta.env.VITE_MEDE) Object.assign(window, { info: { d: gl.info.render.calls, t: gl.info.render.triangles } });
    if (!n.pronto) { n.pronto = true; document.documentElement.classList.add('pronto'); }
  }, -1);
  return (
    <>
      <primitive object={alvo} />
      <hemisphereLight ref={ceu} /><directionalLight ref={contra} target={alvo} />
      <directionalLight ref={sol} target={alvo} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-.0003} shadow-normalBias={.018} shadow-radius={4}><orthographicCamera attach="shadow-camera" args={[-5, 5, 4, -3.6, .5, 18]} /></directionalLight>
      <pointLight ref={a} distance={8} decay={1.8} /><pointLight ref={b} distance={9} decay={1.8} />
    </>
  );
}
/** Só se desenham os andares que estão à vista. */
function Andar({ i, children }: { i: number; children: ReactNode }) {
  const r = useRef<THREE.Group>(null);
  useFrame(() => { r.current!.visible = Math.abs(mundo.f - i) < .97; });
  return <group ref={r} position-y={-i * DESCE}>{children}</group>;
}
/** Uma laje deixa de contar quando já se passou por ela: no fim, por cima só há céu. */
function Tecto({ i, children }: { i: number; children: ReactNode }) {
  const r = useRef<THREE.Group>(null);
  useFrame(() => { r.current!.visible = mundo.f > i - .5 && mundo.f < i + .985; });
  return <group ref={r}>{children}</group>;
}
function segue(g: THREE.Group) {
  const i = Math.floor(mundo.f), k = mundo.f - i, c = passo(.08, .92, k), onde = (n: number) => ONDE[n] * (mundo.largo || n === 1 || n === 3 ? 1 : .35);
  g.position.set(mistura(onde(i), onde(Math.min(6, i + 1)), c), -(i + c) * DESCE, Math.sin(c * Math.PI) * 2.1);
  return passo(.2, .82, k) * Math.PI * 2;
}

const GL = { antialias: true, toneMapping: THREE.NeutralToneMapping, powerPreference: 'high-performance' as const }, MAX = Math.min(window.devicePixelRatio, 2);
export default function Palco() {
  const [dpr, setDpr] = useState(MAX);
  return (
    <Canvas shadows="percentage" gl={GL} dpr={dpr} camera={{ fov: FOV, near: .2, far: 90 }} aria-hidden="true">
      <color attach="background" args={['#241a22']} />
      <Camara muda={() => setDpr(d => Math.max(Math.min(1, MAX), d * .8))} />
      <Leo posa={posa} segue={segue} />
      <Andar i={0}><Amarante /></Andar>
      <Andar i={1}><Ginasio /></Andar>
      <Andar i={2}><Portas /></Andar>
      <Andar i={3}><Pista /></Andar>
      <Andar i={4}><Parede /></Andar>
      <Andar i={5}><Fabrica /></Andar>
      <Andar i={6}><Amarante noite /></Andar>
      {[['#6b5140', '#c4532f'], ['#22302d', '#b7ef4a'], ['#3f1024', '#f0b04a'], ['#12265a', '#ff5a36'], ['#174d4b', '#ffd84d'], ['#7a3a22', '#37c9a0']].map(([t, c], i) => <Tecto key={i} i={i}><Laje y={-i * DESCE - 1.15} terra={t} tubo={c} /></Tecto>)}
    </Canvas>
  );
}
