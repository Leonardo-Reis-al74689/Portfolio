export const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const passo = (a: number, b: number, x: number) => { const k = lim((x - a) / (b - a)); return k * k * (3 - 2 * k); };

/** O que as peças da cena e a página partilham sem passar pelo React. */
export const mundo = { t: 0, x: 0, y: 0, f: 0, alvo: 0, ceu: 0, ceuAlvo: 0, largo: true, cambalhota: false, corre: 0 };
