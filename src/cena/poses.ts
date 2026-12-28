import { RITMO } from './Andares';
import type { Pose } from './Leo';
import { calmo, lim, mundo, passo } from './base';

/** Onde ele fica (x) em cada andar. */
export const ONDE = [0, -.36, -.5, -.1, -.52, -.4, 0];

function corre(p: Pose, t: number, v: number) {
  const f = t * 2.05 * v;
  for (const i of [0, 1]) {
    const q = (((f + i * .5) % 1) + 1) % 1, a = q * Math.PI * 2;
    /* no ar o pé vai de trás para a frente; no chão empurra da frente para trás */
    p.p[i].z = -Math.cos(a) * .2 + .01; p.p[i].y = .05 + Math.max(0, Math.sin(a + .5)) * .19; p.p[i].x *= .7; p.pe[i] = Math.max(0, Math.sin(a + 1)) * .95 - Math.max(0, -Math.cos(a)) * .32;
    const b = 1 - i; p.m[b].set((b ? 1 : -1) * .15, .13 - Math.cos(a) * .07, .06 - Math.cos(a) * .19); p.mao[b] = 2;
  }
  p.anca.y -= .012 - Math.abs(Math.sin(f * Math.PI * 2)) * .03; p.inc.x = .2; p.inc.y = -Math.cos(f * Math.PI * 2) * .16; p.rapido = 30; p.sorri = .6;
}
const acena = (p: Pose, t: number) => { p.m[1].set(.235 + Math.sin(t * 9) * .035, .47, .06); p.mao[1] = 0; p.gira[1] = 1.55; p.inc.z = -.05; p.cab.z = .07; p.sorri = 1; };

export function posa(p: Pose, t: number) {
  const f = mundo.f, k = f - Math.floor(f);
  /* a cair de um andar para o outro */
  if (k > .1 && k < .9) {
    const e = passo(.1, .3, k) * passo(.9, .72, k), s = Math.sin(t * 13) * .02;
    for (const i of [0, 1]) { const l = i ? 1 : -1; p.m[i].set(l * (.24 + s), .4, .04); p.p[i].set(l * .075, .05 + .17 * e, .11 * e * (i ? 1 : .4)); p.pe[i] = .5 * e; p.mao[i] = 0; }
    p.inc.x = .2 * e; p.sorri = 1; p.rapido = 16; return;
  }
  switch (Math.round(f)) {
    case 0: case 6: { /* Amarante: acena, e depois fica à vontade */
      const c = calmo ? 1 : t % 14;
      p.yaw = -.12 + Math.sin(t * .35) * .1; p.inc.z = Math.sin(t * .8) * .02; p.anca.x = Math.sin(t * .8) * .012;
      p.m[0].set(-.152, .005, .062); p.mao[0] = 1;
      if (c < 4.4) acena(p, t); else if (c < 9) p.m[1].set(.152, .005, .062); else { p.m[1].set(.15, .025, .055); p.m[0].set(-.178, .02, .03); p.cab.z = Math.sin(t) * .04; }
      break;
    }
    case 1: { /* agachamentos */
      const d = calmo ? 0 : (1 - Math.cos(t * 2.7)) / 2;
      p.tem = 'barra'; p.yaw = -.22; p.p[0].x = -.105; p.p[1].x = .105;
      p.anca.set(0, p.anca.y - .2 * d, -.1 * d); p.inc.x = .5 * d + .06; p.cab.x = -.32 * d; p.olha = .6;
      p.m[0].set(-.215, .295, -.072); p.m[1].set(.215, .295, -.072); p.mao = [2, 2]; p.rapido = 26; p.sorri = .1 + d * -.1; break;
    }
    case 2: { /* o porteiro, com as chaves */
      const c = t % 7; p.tem = 'comando'; p.yaw = .42; p.mao = [1, 2];
      if (c < 4.2) { p.m[1].set(.235, .2 + Math.sin(t * 5) * .012, .15); p.m[0].set(-.152, .005, .062); } else { p.m[1].set(.29, .36, -.03); p.cab.y = .5; p.sorri = .8; } break;
    }
    case 3: { /* corre até ao estado escolhido; parado, aquece no sítio */
      p.yaw = mundo.corre < 0 ? -1.15 : 1.15; p.olha = .55;
      if (mundo.corre) corre(p, t, 1); else { const s = Math.abs(Math.sin(t * 5)); p.y = calmo ? 0 : s * .035; p.yaw = .6; p.m[0].set(-.17, .12, .14); p.m[1].set(.17, .12, .14); p.mao = [2, 2]; p.p[0].z = -.05; p.p[1].z = .07; p.sorri = .7; }
      break;
    }
    case 4: { /* cola notas na parede */
      const c = t % 6; p.yaw = 1.15; p.olha = .75;
      if (c < 3.4) { p.m[1].set(.1, .37 + Math.sin(t * 6) * .012, .22); p.m[0].set(-.12, .12, .15); p.mao = [1, 0]; p.gira[1] = -1.4; } else { p.m[0].set(-.152, .005, .062); p.m[1].set(.06, .285, .13); p.mao[1] = 2; p.cab.x = .06; p.sorri = .5; } break;
    }
    case 5: { /* lê cada etiqueta com o leitor */
      const c = (t / RITMO) % 1; p.tem = 'leitor'; p.yaw = 1.05; p.mao = [1, 2]; p.olha = .5; p.m[0].set(-.152, .005, .062);
      const a = calmo ? 1 : lim(passo(.42, .58, c) - passo(.84, .96, c)); p.m[1].set(.17 + .01 * a, .1 + .15 * a, .15 + .1 * a); p.cab.x = .1 * a; p.sorri = c > .74 ? .9 : .3; p.inc.x = .06 * a; break;
    }
  }
}
