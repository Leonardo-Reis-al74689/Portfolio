import * as THREE from 'three';
import { useLayoutEffect, useMemo, useRef } from 'react';
import relevo from './relevo.json';
import { caixa, calmo, cil, junta, lim, mat, mistura, mundo, P, passo, sorte, toro, tubo, useAnima, v, type V3 } from './base';

/* O Leo em boneco. As medidas da cara (olhos, testa, nariz, queixo, bigode) vêm da foto dele;
   o cabelo, a barba, o bigode e as sobrancelhas são fios verdadeiros, desenhados de uma vez só.
   O corpo tem esqueleto: diz-se onde vão as mãos e os pés, e cotovelos e joelhos calculam-se. */

const PELE = '#e6ae8d', CABELO = '#2e2119', CASACO = '#1d1d24', TEE = '#f2b3c1', GANGA = '#3a567f';
const PX = .000598, HW = .0885, HH = .1375; // píxeis da foto → unidades; meia largura e meia altura da cabeça

/* ---------- Cabeça ---------- */
/** Relevo medido: quanto o rosto avança em cada ponto (x, y em unidades, a partir do centro da cabeça). */
function frente(x: number, y: number) {
  const { larg, alt, z } = relevo;
  const fx = lim((x / PX + 150) / 300 * (larg - 1), 0, larg - 1.001), fy = lim((244 - y / PX - 20) / 460 * (alt - 1), 0, alt - 1.001);
  const i = Math.floor(fx), j = Math.floor(fy), a = fx - i, b = fy - j, q = (m: number, n: number) => z[n * larg + m];
  return mistura(mistura(q(i, j), q(i + 1, j), a), mistura(q(i, j + 1), q(i + 1, j + 1), a), b) * PX;
}
const linha = (p: [number, number][]) => (a: number) => {
  let i = 0; while (i < p.length - 2 && a > p[i + 1][0]) i++;
  return mistura(p[i][1], p[i + 1][1], passo(p[i][0], p[i + 1][0], a));
};
const linhaCabelo = linha([[0, .74], [.35, .755], [.72, .74], [1, .6], [1.22, .3], [1.38, -.02], [1.56, .1], [1.85, -.2], [2.3, -.58], [Math.PI, -.7]]);
const linhaBarba = linha([[0, -.76], [.2, -.72], [.42, -.62], [.75, -.55], [1.05, -.42], [1.3, -.14], [1.42, .02], [1.52, -.5], [1.9, -1.2], [Math.PI, -1.2]]);
const angulo = (d: THREE.Vector3) => Math.abs(Math.atan2(d.x, d.z));
const temCabelo = (d: THREE.Vector3) => passo(linhaCabelo(angulo(d)) - .02, linhaCabelo(angulo(d)) + .05, d.y);
const temBarba = (d: THREE.Vector3) => passo(linhaBarba(angulo(d)) + .06, linhaBarba(angulo(d)) - .07, d.y) * passo(-.995, -.93, d.y);

const OLHO = { x: .0398, y: .006 };
function sup(d: THREE.Vector3) {
  const baixo = passo(-.1, -1, d.y), x = d.x * HW * (1 - .06 * baixo) * (1 + .05 * passo(.2, .9, d.y)), y = d.y * HH;
  let z = d.z * (d.z > 0 ? .108 : .128);
  const w = passo(.12, .5, d.z) * passo(.93, .7, d.y);
  if (w > 0) {
    let f = frente(x, y);
    f -= .0085 * Math.exp(-(((Math.abs(x) - OLHO.x) / .019) ** 2) - (((y - OLHO.y) / .013) ** 2)); // órbitas
    f -= .004 * Math.exp(-((x / .035) ** 2) - (((y + .083) / .009) ** 2)); // boca, para os lábios assentarem
    z = mistura(z, f, w);
  }
  return v(x, y, z);
}
const naCara = (x: number, y: number, fora = 0): V3 => [x, y, frente(x, y) + fora];

function fazCabeca() {
  const g = new THREE.SphereGeometry(1, 132, 100), p = g.attributes.position, cor = new Float32Array(p.count * 3);
  const pele = new THREE.Color(PELE), cab = new THREE.Color(CABELO), bar = new THREE.Color('#6b4b3a'), rosa = new THREE.Color('#d9806c'), c = new THREE.Color(), d = v();
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i).normalize();
    const h = temCabelo(d), b = temBarba(d), s = sup(d), topo = passo(.2, .95, d.y);
    s.addScaledVector(d, h * (.002 + .009 * topo));
    p.setXYZ(i, s.x, s.y, s.z);
    const m = (x: number, y: number, r: number) => Math.exp(-(((Math.abs(s.x) - x) / r) ** 2) - (((s.y - y) / (r * .8)) ** 2)) * (s.z > .03 ? 1 : 0);
    c.copy(pele).lerp(rosa, m(.052, -.032, .022) * .42 + m(0, -.04, .014) * .4 + m(.04, .006, .02) * .14).lerp(bar, b * .55).lerp(cab, h * .92);
    c.toArray(cor, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(cor, 3)); g.computeVertexNormals();
  return g;
}

/* ---------- Fios ---------- */
interface Fio { p: THREE.Vector3; d: THREE.Vector3; l: number; r: number; c: number }
const BIGODE = (s: number) => [[s * -.006, -.0665], [s * .012, -.0655], [s * .027, -.071], [s * .041, -.08], [s * .05, -.0835]].map(([x, y]) => naCara(x, y, .003)) as V3[];
const SOBR = (s: number) => [[s * .0185, .031], [s * .032, .0395], [s * .05, .0415], [s * .064, .0325]].map(([x, y]) => naCara(x, y, .0008)) as V3[];
/* em ecrãs pequenos chegam menos fios, um pouco mais grossos */
const FARTO = Math.min(innerWidth, innerHeight) < 600 ? .6 : 1;
function fazFios() {
  const r = sorte(77), cab: Fio[] = [], pelo: Fio[] = [], d = v(), e = 1e-3;
  const normal = (q: THREE.Vector3) => {
    const a = sup(q), t = Math.abs(q.y) < .95 ? v(0, 1, 0) : v(1, 0, 0), u = v().crossVectors(t, q).normalize(), w = v().crossVectors(q, u);
    const b = sup(q.clone().addScaledVector(u, e).normalize()).sub(a), c = sup(q.clone().addScaledVector(w, e).normalize()).sub(a);
    return b.cross(c).normalize();
  };
  for (let i = 0; i < 26000 && cab.length < 8200 * FARTO; i++) {
    const y = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - y * y);
    d.set(Math.sin(a) * q, y, Math.cos(a) * q);
    if (temCabelo(d) < .3 + r() * .5) continue;
    const topo = passo(.35, .85, d.y), n = normal(d);
    /* em cima penteado para a frente e para o lado; dos lados, curto e para baixo */
    const jeito = v(.35 + (r() - .5) * .5, .1, .75).multiplyScalar(topo * 1.15).add(v(0, -.75, -.2).multiplyScalar(1 - topo));
    cab.push({ p: sup(d).addScaledVector(d, .001 + .008 * topo), d: n.multiplyScalar(.42 + .16 * topo).add(jeito).add(v(r() - .5, r() - .5, r() - .5).multiplyScalar(.42)).normalize(), l: mistura(.0075, .0225, topo) * (.7 + r() * .6), r: mistura(.0011, .00165, topo), c: r() });
  }
  for (let i = 0, n = 0; i < 60000 && n < 3600 * FARTO; i++) {
    const y = -r(), a = (r() - .5) * 3.2, q = Math.sqrt(1 - y * y);
    d.set(Math.sin(a) * q, y, Math.cos(a) * q);
    if (temBarba(d) < .25 + r() * .75) continue;
    n++;
    pelo.push({ p: sup(d), d: normal(d).multiplyScalar(.6).add(v((r() - .5) * .4, -.7, .1)).normalize(), l: .0058 * (.6 + r() * .8), r: .0007, c: .35 + r() * .5 });
  }
  const aoLongo = (pts: V3[], n: number, grosso: (u: number) => number, l: number, queda: number, s: number) => {
    const c = new THREE.CatmullRomCurve3(pts.map(p => v(...p)));
    for (let i = 0; i < n; i++) {
      const u = r() * .96, t = c.getTangentAt(u), a = (r() - .5) * Math.PI * 1.25, g = grosso(u);
      const fora = v(0, Math.sin(a), Math.cos(a) * .75);
      pelo.push({ p: c.getPointAt(u).addScaledVector(fora, g * (.5 + r() * .5)), d: t.multiplyScalar(1).addScaledVector(fora, .3).add(v((r() - .5) * .25 * s, queda + (r() - .5) * .3, .12)).normalize(), l: l * (.7 + r() * .6) * (1 - u * .25), r: .0011, c: r() * .4 });
    }
  };
  for (const s of [-1, 1]) {
    aoLongo(BIGODE(s), 900, u => .0104 * (1 - passo(.5, 1.05, u) * .85), .0145, -.45, s);
    aoLongo(SOBR(s), 330, u => .0062 * Math.sin(Math.PI * (.12 + u * .8)) + .001, .0115, .12, s);
  }
  return { cab, pelo };
}
function Fios({ fios, claro, escuro }: { fios: Fio[]; claro: string; escuro: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), cima = v(0, 1, 0), a = new THREE.Color(escuro), b = new THREE.Color(claro), c = new THREE.Color(), e = v();
    fios.forEach((f, i) => { ref.current!.setMatrixAt(i, m.compose(f.p, q.setFromUnitVectors(cima, f.d), e.set(f.r / FARTO ** .5, f.l, f.r / FARTO ** .5))); ref.current!.setColorAt(i, c.lerpColors(a, b, f.c)); });
    ref.current!.instanceMatrix.needsUpdate = true; ref.current!.instanceColor!.needsUpdate = true;
  }, [fios, claro, escuro]);
  return <instancedMesh ref={ref} args={[FIO, M.fio, fios.length]} receiveShadow frustumCulled={false} raycast={() => null} />;
}
const FIO = new THREE.ConeGeometry(1, 1, 4, 1, true).translate(0, .5, 0);

/* ---------- Roupa e corpo ---------- */
const bola = (r: number, x: number, y: number, z: number, e: V3 = [1, 1, 1]) => new THREE.SphereGeometry(r, 24, 18).scale(...e).translate(x, y, z);
type Perfil = [number, number][];
/** Peça de roupa torneada, com pregas: `ini` abre a frente. */
function torno(p: Perfil, ini = 0, prega = 0, freq = 60, nervura = 0) {
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(p.map(q => new THREE.Vector2(...q))).getPoints(40), 72, ini, Math.PI * 2 - ini * 2), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i), y = q.getY(i), z = q.getZ(i), a = Math.atan2(x, z), r = Math.hypot(x, z) || 1;
    const f = prega * Math.sin(y * freq + Math.sin(a * 2 + 1) * 2.2) * (.5 + .5 * Math.sin(a * 3 + y * 20)) + nervura * Math.sin(a * 46);
    q.setXYZ(i, x + x / r * f, y, z + z / r * f);
  }
  g.computeVertexNormals(); return g;
}
/** Membro arredondado, de y=0 até y=-l, com pregas junto à ponta. */
function membro(r1: number, r2: number, l: number, prega = 0, meio = 0) {
  const p: Perfil = [[.0001, r1]];
  for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2; p.push([Math.sin(a) * r1, Math.cos(a) * r1]); }
  p.push([mistura(r1, r2, .5) + meio, -l * .45]);
  for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI / 2; p.push([Math.max(.0001, Math.cos(a) * r2), -l - Math.sin(a) * r2]); }
  p.reverse(); // de baixo para cima: ao contrário, a malha fica do avesso
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(p.map(q => new THREE.Vector2(Math.max(0, q[0]), q[1]))).getPoints(60), 28), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i), y = q.getY(i), z = q.getZ(i), a = Math.atan2(x, z), r = Math.hypot(x, z); if (r < .004) continue;
    const f = prega * passo(-l * .35, -l * .95, y) * Math.sin(y * 210 + Math.sin(a) * 2.4 + Math.sin(a * 2) * 1.3);
    q.setXYZ(i, x + x / r * f, y, z + z / r * f);
  }
  g.computeVertexNormals(); return g;
}
/** Mão: `fecha` 0 aberta, 1 punho. A palma fica virada para dentro. */
function fazMao(s: number, fecha: number) {
  const pecas: THREE.BufferGeometry[] = [bola(.03, 0, -.03, 0, [.92, 1.08, .5]), new THREE.CapsuleGeometry(.018, .02, 6, 14).translate(0, -.004, 0)];
  [[-.0205, .024, .0088], [-.007, .03, .0094], [.0072, .028, .0092], [.0205, .021, .0082]].forEach(([x, l, r], i) => {
    let y = -.056 + Math.abs(i - 1.4) * .003, z = 0, a = .12 + fecha * 1.15;
    for (let j = 0; j < 2; j++) {
      const L = l * (j ? .62 : .72), dy = -Math.cos(a) * L, dz = Math.sin(a) * L;
      pecas.push(new THREE.CapsuleGeometry(r * (j ? .92 : 1), L, 5, 12).rotateX(-a).translate(x, y + dy / 2, z + dz / 2));
      y += dy; z += dz; a += .14 + fecha * 1.45;
    }
  });
  const pol = fecha > .7 ? tubo([[-.026, -.012, .006], [-.03, -.034, .02], [-.014, -.05, .036], [.004, -.05, .04]], () => .0098) : tubo([[-.02, -.01, .004], [-.036, -.03, .01], [-.043, -.048, .014], [-.045, -.06, .016]], u => .0102 - u * .0018);
  pecas.push(pol, bola(.0092, ...(fecha > .7 ? [.004, -.05, .04] : [-.045, -.06, .016]) as V3));
  return junta(pecas).scale(s > 0 ? 1 : -1, 1, 1).rotateY(s * -Math.PI / 2);
}
const virada = (g: THREE.BufferGeometry) => { /* espelhar troca a ordem dos triângulos */
  const p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i += 3) for (const a of [p, n]) { const x = [a.getX(i), a.getY(i), a.getZ(i)]; a.setXYZ(i, a.getX(i + 1), a.getY(i + 1), a.getZ(i + 1)); a.setXYZ(i + 1, x[0], x[1], x[2]); }
  return g;
};
const TRONCO: Perfil = [[.12, -.036], [.1185, -.022], [.115, .015], [.1125, .06], [.1155, .13], [.125, .2], [.131, .245], [.126, .285], [.093, .32], [.062, .332]];
const naFrente = (p: Perfil, a: number, fora = 0): V3[] => p.map(([r, y]) => [Math.sin(a) * (r + fora), y, Math.cos(a) * (r + fora) * .765]);
const ABRE = .3;
/** Sapatilha: `alto` 1 é a parte de cima, 0 a sola; `desde` corta tudo o que fica atrás (biqueira). */
function tenis(larga: number, alto: number, desde: number) {
  const g = new THREE.SphereGeometry(1, 48, 40).rotateX(Math.PI / 2), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) {
    let u = q.getZ(i); const a = Math.atan2(q.getY(i), q.getX(i));
    if (desde) u = Math.max(u, desde - .08);
    const r = (1 - Math.abs(u) ** 3.2) ** (1 / 2.3), z = .024 + u * (alto ? .083 : .0875);
    const h = alto ? mistura(.074, .034, passo(-.25, .55, u)) * (u < -.25 ? 1 - .1 * passo(-.25, -1, u) : 1) : .014, w = larga * (1 + .08 * passo(0, .5, u) - .1 * passo(.1, -.5, u));
    const sx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** (alto ? .8 : .5), sy = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** (alto ? .9 : .6);
    q.setXYZ(i, sx * r * w, alto ? -.03 + Math.max(0, sy) * r * h * (desde ? .8 : 1) : -.034 + sy * r * h, z);
  }
  g.computeVertexNormals(); return g;
}

const G = {
  cabeca: fazCabeca(), fios: fazFios(),
  orelha: junta([-1, 1].flatMap(s => [
    bola(.0235, s * .0895, -.02, -.006, [.42, 1.28, .82]).rotateY(s * .1),
    new THREE.TorusGeometry(.0195, .0052, 10, 28, 4.6).rotateZ(-.7).scale(.82, 1.32, 1).rotateY(s * 1.2).translate(s * .0965, -.018, -.001),
    bola(.0075, s * .0885, -.041, .0005, [.7, 1.1, 1]),
  ])),
  labioC: tubo([[-.0315, -.0855], [-.012, -.081], [0, -.0825], [.012, -.081], [.0315, -.0855]].map(([x, y]) => naCara(x, y, -.0025)) as V3[], u => .0046 * Math.sin(Math.PI * lim(u, .03, .97)) ** .5, .8, 40),
  labioB: tubo([[-.029, -.0868], [-.012, -.0925], [0, -.0938], [.012, -.0925], [.029, -.0868]].map(([x, y]) => naCara(x, y, -.0022)) as V3[], u => .0066 * Math.sin(Math.PI * lim(u, .03, .97)) ** .6, .8, 40),
  narinas: junta([-1, 1].map(s => bola(.0042, s * .0085, -.0535, frente(s * .0085, -.0535) - .0008, [1.2, .7, .8]))),
  bigode: junta([-1, 1].map(s => tubo(BIGODE(s), u => .0092 * (1 - passo(.45, 1, u) * .92), .7))),
  sobr: junta([-1, 1].map(s => tubo(SOBR(s), u => Math.max(.0006, .0052 * Math.sin(Math.PI * u) ** .6), .4))),
  palpC: new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), pestana: new THREE.TorusGeometry(1, .06, 8, 28, Math.PI).rotateX(Math.PI / 2),
  camisola: torno(TRONCO.map(([r, y]) => [Math.max(.001, r - (y < 0 ? .017 : .012)), y] as [number, number]).concat([[.05, .345]]), 0, .0016, 46).scale(1, 1, .7),
  decote: new THREE.TorusGeometry(.0515, .006, 10, 40).rotateX(Math.PI / 2 + .16).scale(1, 1, .82).translate(0, .343, .004),
  casaco: torno(TRONCO, ABRE, .0036, 52).scale(1, 1, .76),
  bainha: torno([[.114, -.067], [.119, -.062], [.121, -.044], [.12, -.03]], ABRE, 0, 0, .0013).scale(1, 1, .77),
  fecho: junta([-1, 1].map(s => tubo(naFrente([[.1185, -.065], [.121, -.044], ...TRONCO.slice(1)], s * ABRE, .001), () => .0042, 1, 60))),
  golaC: torno([[.081, .3], [.082, .33], [.077, .366], [.072, .372], [.069, .36], [.07, .325]], .55, .0012, 90).scale(1, 1, .92).translate(0, 0, -.006),
  capuz: junta([bola(.1, 0, .312, -.082, [.98, .52, .5]), tubo([[-.092, .33, -.02], [-.07, .345, -.085], [0, .352, -.118], [.07, .345, -.085], [.092, .33, -.02]], u => .012 + .012 * Math.sin(Math.PI * u))]),
  cordoes: junta([-1, 1].map(s => junta([tubo([[s * .046, .322, .064], [s * .05, .27, .096], [s * .047, .2, .1]], () => .0032), bola(.005, s * .047, .197, .1, [1, 1.8, 1])]))),
  bolsos: junta([-1, 1].map(s => tubo([[s * .083, .035, .0555], [s * .073, .075, .0655], [s * .064, .105, .072]], () => .0036))),
  bacia: torno([[.001, -.105], [.055, -.108], [.08, -.076], [.078, -.03], [.074, .01], [.001, .012]], 0, .0012, 90).scale(1, 1, .74),
  braco: membro(.0465, .0385, .142, .0024), ante: membro(.0355, .0325, .118, .0026, .003), punho: torno([[.027, -.128], [.0305, -.126], [.0315, -.108], [.03, -.1]], 0, 0, 0, .001),
  coxa: membro(.0555, .0465, .232, .0016, .003), perna: membro(.0452, .043, .158, .0024, .001), dobraC: torno([[.04, -.204], [.0475, -.203], [.0495, -.19], [.0482, -.175], [.0435, -.172]]),
  mao: [-1, 1].map(s => [0, .45, 1].map(f => { const g = fazMao(s, f); return s < 0 ? virada(g) : g; })),
  meiaP: new THREE.CylinderGeometry(.03, .027, .06, 20).translate(0, .034, -.008),
  sapato: tenis(.0415, 1, 0), biqueira: tenis(.0422, .62, .55), sola: tenis(.0455, 0, 0),
  atacas: junta([0, 1, 2, 3].map(i => tubo([[-.021, .021 - i * .0065, .028 + i * .0115], [0, .0345 - i * .0083, .031 + i * .0115], [.021, .021 - i * .0065, .028 + i * .0115]], () => .0033))),
  calcanhar: bola(.02, 0, .012, -.052, [.95, 1.25, .5]), lingua: bola(.022, 0, .044, .016, [.85, 1, .4]).rotateX(-.2),
};
const M = {
  cara: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .52, sheen: .5, sheenRoughness: .5, sheenColor: new THREE.Color('#ff9a7a') }),
  pele: new THREE.MeshPhysicalMaterial({ color: PELE, roughness: .52, sheen: .5, sheenRoughness: .5, sheenColor: new THREE.Color('#ff9a7a') }),
  fio: new THREE.MeshStandardMaterial({ color: '#fff', roughness: .55 }),
  casaco: new THREE.MeshPhysicalMaterial({ color: CASACO, roughness: .82, sheen: .7, sheenRoughness: .55, sheenColor: new THREE.Color('#4a4e66'), side: THREE.DoubleSide }),
  tee: mat(TEE, { roughness: .9 }), ganga: new THREE.MeshPhysicalMaterial({ color: GANGA, roughness: .85, sheen: .6, sheenColor: new THREE.Color('#8fb0e0') }),
  olho: mat('#fdfbf7', { roughness: .12 }), iris: mat('#5b3419', { roughness: .12 }), pupila: mat('#0b0706', { roughness: .05 }), brilho: new THREE.MeshBasicMaterial({ color: '#fff' }),
};

/* ---------- Esqueleto ---------- */
const BAIXO = v(0, -1, 0), aux = { d: v(), p: v(), e: v() };
function dobra(cima: THREE.Object3D, baixo: THREE.Object3D, ponta: THREE.Object3D, a: THREE.Vector3, t: THREE.Vector3, l1: number, l2: number, polo: THREE.Vector3, roda = true) {
  const { d, p, e } = aux;
  d.subVectors(t, a);
  const c = Math.min(Math.max(d.length(), Math.abs(l1 - l2) + .001), l1 + l2 - .0005); d.normalize();
  const x = (l1 * l1 - l2 * l2 + c * c) / (2 * c), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  p.copy(polo).addScaledVector(d, -polo.dot(d)).normalize();
  e.copy(a).addScaledVector(d, x).addScaledVector(p, h);
  cima.position.copy(a); cima.quaternion.setFromUnitVectors(BAIXO, p.subVectors(e, a).normalize());
  ponta.position.copy(a).addScaledVector(d, c);
  baixo.position.copy(e); baixo.quaternion.setFromUnitVectors(BAIXO, p.subVectors(ponta.position, e).normalize());
  if (roda) ponta.quaternion.copy(baixo.quaternion);
}

/** Uma pose: onde ficam mãos (em relação ao tronco), pés, anca, inclinações e cabeça. */
export interface Pose {
  m: THREE.Vector3[]; p: THREE.Vector3[]; pe: number[]; anca: THREE.Vector3; inc: THREE.Vector3; cab: THREE.Vector3;
  mao: number[]; gira: number[]; yaw: number; y: number; olha: number; rapido: number; sorri: number; tem: string;
}
export const ANCA = .505, ESCALA = 1.52;
const nova = (): Pose => ({
  m: [v(-.178, .02, .03), v(.178, .02, .03)], p: [v(-.062, .047, .01), v(.062, .047, .01)], pe: [0, 0], anca: v(0, ANCA, 0), inc: v(), cab: v(),
  mao: [1, 1], gira: [0, 0], yaw: 0, y: 0, olha: 1, rapido: 10, sorri: .35, tem: '',
});

export function Leo({ posa, segue }: { posa: (p: Pose, t: number) => void; segue?: (g: THREE.Group, t: number) => number }) {
  const raiz = useRef<THREE.Group>(null), giro = useRef<THREE.Group>(null), tronco = useRef<THREE.Group>(null), bacia = useRef<THREE.Group>(null), cabeca = useRef<THREE.Group>(null);
  const o = useRef<Record<string, THREE.Object3D | null>>({}), guarda = (n: string) => (x: THREE.Object3D | null) => { o.current[n] = x; };
  const s = useMemo(() => ({
    q: nova(), ombro: [v(-.121, .266, 0), v(.121, .266, 0)], coxa: [v(-.053, -.036, 0), v(.053, -.036, 0)], a: v(), b: v(), flip: -9,
    poloM: [v(-.75, -.35, -.8), v(.75, -.35, -.8)], poloP: [v(-.14, 0, 1), v(.14, 0, 1)],
  }), []);

  useAnima((t, dt) => {
    const q = s.q, p = nova(), O = o.current, r = raiz.current!;
    const resp = Math.sin(t * 1.9) * .004;
    p.m[0].y += resp; p.m[1].y += resp; p.anca.y += resp * .4;
    posa(p, t);
    if (mundo.cambalhota) { mundo.cambalhota = false; s.flip = t; }
    const f = lim((t - s.flip) / .85), pulo = f < 1 ? Math.sin(f * Math.PI) : 0;
    if (pulo) { p.y += pulo * .55; for (const i of [0, 1]) { p.p[i].y += pulo * .16; p.p[i].z += pulo * .08; p.m[i].set((i ? 1 : -1) * .16, .1, .14); } p.rapido = 24; p.tem = ''; }

    const k = calmo ? 1 : 1 - Math.exp(-dt * p.rapido), kc = calmo ? 1 : 1 - Math.exp(-dt * 7);
    for (const i of [0, 1]) { q.m[i].lerp(p.m[i], k); q.p[i].lerp(p.p[i], k); q.pe[i] += (p.pe[i] - q.pe[i]) * k; q.gira[i] += (p.gira[i] - q.gira[i]) * k; }
    q.anca.lerp(p.anca, k); q.inc.lerp(p.inc, k); q.yaw += (p.yaw - q.yaw) * k; q.y += (p.y - q.y) * (calmo ? 1 : 1 - Math.exp(-dt * 26));
    /* a cabeça procura o rato */
    p.cab.y += lim(mundo.x * .75 - p.yaw, -1.05, 1.05) * p.olha; p.cab.x += mundo.y * .3 * p.olha;
    q.cab.lerp(p.cab, kc); q.sorri += (p.sorri - q.sorri) * kc;

    const cai = segue ? segue(r, t) : 0;
    r.rotation.y = q.yaw; giro.current!.position.y = .56 + q.y; giro.current!.rotation.x = cai - (f < 1 ? passo(.08, .92, f) * Math.PI * 2 : 0);
    const tr = tronco.current!, ba = bacia.current!;
    ba.position.set(q.anca.x, q.anca.y - .56, q.anca.z); ba.rotation.set(q.inc.x * .35, -q.inc.y * .8, -q.inc.z * .6);
    tr.position.copy(ba.position); tr.rotation.set(q.inc.x, q.inc.y, q.inc.z);
    cabeca.current!.rotation.set(q.cab.x - q.inc.x * .6, q.cab.y - q.inc.y, q.cab.z - q.inc.z * .5);
    for (const i of [0, 1]) {
      dobra(O['b' + i]!, O['a' + i]!, O['m' + i]!, s.ombro[i], q.m[i], .142, .128, s.poloM[i]);
      O['m' + i]!.rotateY(q.gira[i]);
      [0, 1, 2].forEach(j => { O[`m${i}${j}`]!.visible = p.mao[i] === j; });
      s.a.copy(s.coxa[i]).add(ba.position); s.b.copy(q.p[i]); s.b.y -= .56;
      dobra(O['c' + i]!, O['p' + i]!, O['s' + i]!, s.a, s.b, .232, .215, s.poloP[i], false);
      O['s' + i]!.rotation.set(q.pe[i], i ? .17 : -.17, 0);
      O['o' + i]!.rotation.set(lim(mundo.y * .22, -.25, .25), lim((p.cab.y - q.cab.y) * .7 + mundo.x * .12, -.42, .42), 0);
      const pisca = !calmo && (t % 3.9 < .12 || (t % 11.7 > 11.42 && t % 11.7 < 11.54));
      O['lc' + i]!.rotation.x = pisca ? 1.05 : -.5 + mundo.y * .12 + q.sorri * .14; O['lb' + i]!.rotation.x = pisca ? -.35 : .1 - q.sorri * .2;
    }
    O.boca!.scale.set(1 + q.sorri * .16, 1, 1); O.boca!.position.y = q.sorri * .0015;
    for (const n of ['barra', 'leitor', 'comando']) O[n]!.visible = p.tem === n;
  });

  return (
    <group ref={raiz}>
      <group scale={ESCALA}>
        <mesh visible={false} geometry={caixa(.5, 1.2, .4, .01)} position-y={.6} onClick={e => { if (e.delta < 8) mundo.cambalhota = true; }} />
        <group ref={giro} position-y={.56}>
          <group ref={bacia}><P g={G.bacia} m={M.ganga} /></group>
          {[0, 1].map(i => (
            <group key={i}>
              <group ref={guarda('c' + i)}><P g={G.coxa} m={M.ganga} /></group>
              <group ref={guarda('p' + i)}><P g={G.perna} m={M.ganga} /><P g={G.dobraC} c="#6d8db8" /></group>
              <group ref={guarda('s' + i)}>
                <P g={G.meiaP} c="#ffffff" /><P g={G.sapato} c="#f7f3ea" /><P g={G.biqueira} c="#fffdf8" /><P g={G.sola} c="#f0ebdf" /><P g={G.atacas} c="#ffffff" /><P g={G.lingua} c="#f7f3ea" /><P g={G.calcanhar} c="#2f7d6b" />
              </group>
            </group>
          ))}
          <group ref={tronco}>
            <P g={G.camisola} m={M.tee} /><P g={G.decote} c="#e59dae" /><P g={G.casaco} m={M.casaco} /><P g={G.bainha} m={M.casaco} /><P g={G.fecho} c="#8a8d99" /><P g={G.golaC} m={M.casaco} /><P g={G.capuz} m={M.casaco} />
            <P g={G.bolsos} c="#5b5e6b" /><P g={G.cordoes} c="#e9e6df" />
            <P g={cil(.045, .05, .09)} m={M.pele} position={[0, .362, .002]} />
            {[0, 1].map(i => (
              <group key={i}>
                <group ref={guarda('b' + i)}><P g={G.braco} m={M.casaco} /></group>
                <group ref={guarda('a' + i)}><P g={G.ante} m={M.casaco} /><P g={G.punho} m={M.casaco} /></group>
                <group ref={guarda('m' + i)}>
                  {[0, 1, 2].map(j => <group key={j} ref={guarda(`m${i}${j}`)}><P g={G.mao[i][j]} m={M.pele} /></group>)}
                  {i === 1 && <group ref={guarda('leitor')} visible={false} position={[0, -.05, .01]} rotation={[-1.35, 0, 0]}>
                    <P g={caixa(.034, .1, .04, .012)} c="#f2b632" position={[0, -.005, .02]} /><P g={caixa(.05, .05, .115, .016)} c="#26262e" position={[0, .062, .045]} /><P g={caixa(.04, .03, .01, .004)} m={new THREE.MeshBasicMaterial({ color: '#ff3b30', toneMapped: false })} position={[0, .062, .104]} />
                  </group>}
                  {i === 1 && <group ref={guarda('comando')} visible={false} position={[0, -.055, .02]}>
                    <P g={toro(.03, .004)} c="#e8c46a" position={[0, -.02, 0]} />{[-.35, 0, .35].map(a => <group key={a} rotation-z={a} position-y={-.045}><P g={caixa(.012, .06, .006, .003)} c="#e8c46a" position-y={-.03} /><P g={caixa(.024, .012, .006, .003)} c="#e8c46a" position={[.007, -.054, 0]} /></group>)}
                  </group>}
                </group>
              </group>
            ))}
            <group ref={guarda('barra')} position={[0, .318, -.095]} visible={false}>
              <P g={cil(.0095, .0095, .96, 14)} c="#cfd3da" rotation-z={Math.PI / 2} />
              {[-1, 1].flatMap(l => [[.36, .15, '#b7ef4a'], [.392, .15, '#25272c'], [.424, .11, '#b7ef4a']].map(([x, q, c]) => <P key={`${l}${x}`} g={cil(q as number, q as number, .026, 40)} c={c as string} position={[l * (x as number), 0, 0]} rotation-z={Math.PI / 2} />))}
            </group>
            <group position={[0, .372, .006]} ref={cabeca}>
              <group position-y={.128}>
                <P g={G.cabeca} m={M.cara} /><P g={G.orelha} m={M.pele} />
                <P g={G.bigode} c="#2a1c14" castShadow={false} /><P g={G.sobr} c="#2f2018" castShadow={false} /><P g={G.narinas} c="#8d5140" castShadow={false} />
                <group ref={guarda('boca')}><P g={G.labioC} c="#c87f70" castShadow={false} /><P g={G.labioB} c="#d88f80" castShadow={false} /></group>
                <Fios fios={G.fios.cab} claro="#4d392c" escuro="#1f1510" /><Fios fios={G.fios.pelo} claro="#7a5642" escuro="#241710" />
                {[0, 1].map(i => {
                  const l = i ? 1 : -1, R = .0232;
                  return (
                    <group key={i} position={[l * OLHO.x, OLHO.y, frente(OLHO.x, OLHO.y) - .0162]} rotation-y={l * .1}>
                      <group ref={guarda('o' + i)}>
                        <P g={OLHOS.bola} m={M.olho} castShadow={false} /><P g={OLHOS.disco} m={M.iris} position-z={R * .855} castShadow={false} /><P g={OLHOS.disco} m={M.pupila} position-z={R * .945} scale={.52} castShadow={false} />
                        <mesh geometry={OLHOS.disco} material={M.brilho} position={[.004, .0052, R * 1.02]} scale={.2} />
                      </group>
                      <group ref={guarda('lc' + i)} scale={R * 1.075}><P g={G.palpC} m={M.pele} castShadow={false} /><P g={G.pestana} c="#2a1a12" castShadow={false} /></group>
                      <group ref={guarda('lb' + i)} scale={[R * 1.06, R * -1.06, R * 1.06]}><P g={BAIXA} m={M.pele} castShadow={false} /></group>
                    </group>
                  );
                })}
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
const OLHOS = { bola: new THREE.SphereGeometry(.0232, 32, 24), disco: new THREE.SphereGeometry(.0128, 28, 16).scale(1, 1, .3) };
const BAIXA = new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, 1.12);
