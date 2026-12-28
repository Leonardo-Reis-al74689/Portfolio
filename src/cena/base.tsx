import * as THREE from 'three';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

import { mundo } from './ligacao';
export { lim, mundo, passo } from './ligacao';

export type V3 = [number, number, number];
export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const mistura = (a: number, b: number, k: number) => a + (b - a) * k;
/** Números ao acaso, mas sempre os mesmos. */
export const sorte = (s: number) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

/* Geometrias e materiais partilhados: cada combinação só vai uma vez para a placa gráfica. */
function guarda<A extends unknown[], T>(faz: (...a: A) => T) {
  const cache = new Map<string, T>();
  return (...a: A): T => { const k = JSON.stringify(a); if (!cache.has(k)) cache.set(k, faz(...a)); return cache.get(k)!; };
}
export const mat = guarda((cor: string, o?: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ color: cor, roughness: .7, ...o }));
export const luz = guarda((cor: string, forca?: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(forca ?? 1), toneMapped: false }));
export const caixa = guarda((w: number, h: number, d: number, r?: number) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r ?? .03, w / 2.01, h / 2.01, d / 2.01)));
export const cil = guarda((a: number, b: number, h: number, n?: number) => new THREE.CylinderGeometry(a, b, h, n ?? 28));
export const esf = guarda((r: number) => new THREE.SphereGeometry(r, 24, 18));
export const plano = guarda((w: number, h: number) => new THREE.PlaneGeometry(w, h));
export const toro = guarda((r: number, t: number, arco?: number) => new THREE.TorusGeometry(r, t, 12, 36, arco));
export const junta = (g: THREE.BufferGeometry[]) => mergeGeometries(g.map(x => (x.index ? x.toNonIndexed() : x)).map(x => { x.deleteAttribute('uv'); return x; }));

/** Peça: uma malha com sombra, por cor (`c`) ou por material (`m`). */
export function P({ g, c, m, ...resto }: { g: THREE.BufferGeometry; c?: string; m?: THREE.Material } & ThreeElements['mesh']) {
  return <mesh geometry={g} material={m ?? mat(c!)} castShadow receiveShadow {...resto} />;
}

/** Tubo com grossura variável. */
export function tubo(pontos: V3[], r: (u: number) => number, achata = 1, seg = 28, lados = 12) {
  const c = new THREE.CatmullRomCurve3(pontos.map(p => v(...p))), f = c.computeFrenetFrames(seg);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const p = c.getPointAt(i / seg), q = r(i / seg);
    for (let j = 0; j < lados; j++) {
      const a = j / lados * Math.PI * 2, o = f.normals[i].clone().multiplyScalar(Math.cos(a) * q).addScaledVector(f.binormals[i], Math.sin(a) * q);
      pos.push(p.x + o.x, p.y + o.y, p.z + o.z * achata); uv.push(0, 0);
      if (i < seg) { const k = i * lados + j, l = i * lados + (j + 1) % lados; idx.push(k, l, k + lados, l, l + lados, k + lados); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** Textura desenhada em canvas; volta a pintar-se quando a letra carrega. */
export const TITULO = '"Bagel Fat One", "Arial Rounded MT Bold", sans-serif', TEXTO = '"Onest Variable", Arial, sans-serif';
const letra = Promise.all([document.fonts.load(`40px ${TITULO}`), document.fonts.load(`600 40px ${TEXTO}`)]).catch(() => {});
export function pintura(w: number, h: number, desenha: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!, t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const pinta = () => { g.clearRect(0, 0, w, h); desenha(g, w, h); t.needsUpdate = true; };
  pinta(); letra.then(pinta);
  return Object.assign(t, { pinta });
}

export const useAnima = (f: (t: number, dt: number) => void) => useFrame((_, dt) => f(mundo.t, Math.min(dt, .05)));

/** O que não mexe junta-se numa só malha por material: menos trabalho para a placa gráfica. */
export function Parado({ children }: { children: ReactNode }) {
  const solto = useRef<THREE.Group>(null), junto = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const s = solto.current!, j = junto.current!, lotes = new Map<string, { m: THREE.Mesh; g: THREE.BufferGeometry[] }>(), inv = new THREE.Matrix4();
    s.visible = true; s.updateWorldMatrix(true, true); inv.copy(s.matrixWorld).invert();
    s.traverse(o => {
      const m = o as THREE.Mesh; if (!m.isMesh || !m.visible) return;
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), n = g.attributes.position.count;
      for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(a)) g.deleteAttribute(a);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
      if (!g.attributes.normal) g.computeVertexNormals();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      const k = `${(m.material as THREE.Material).uuid}${m.castShadow}${m.receiveShadow}${m.renderOrder}${!!g.attributes.color}`;
      if (!lotes.has(k)) lotes.set(k, { m, g: [] }); lotes.get(k)!.g.push(g);
    });
    lotes.forEach(({ m, g }) => { const x = new THREE.Mesh(mergeGeometries(g), m.material); x.castShadow = m.castShadow; x.receiveShadow = m.receiveShadow; x.renderOrder = m.renderOrder; x.raycast = () => {}; j.add(x); g.forEach(y => y.dispose()); });
    s.visible = false;
    return () => { j.children.forEach(c => (c as THREE.Mesh).geometry.dispose()); j.clear(); };
  }, []);
  return <><group ref={solto}>{children}</group><group ref={junto} /></>;
}
