// Utilidades: matemática, sorteio com semente e ruído. Nada aqui conhece o jogo.
export const PI = Math.PI, TAU = Math.PI * 2;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const hyp = (x, z) => Math.sqrt(x * x + z * z);
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
export const dampAng = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export const moveAng = (a, b, max) => { const d = angDiff(a, b); return a + clamp(d, -max, max); };

export class RNG {
  constructor(seed = 1) { this.s = seed >>> 0; }
  f() { this.s = (this.s + 0x6D2B79F5) | 0; let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  r(a, b) { return a + (b - a) * this.f(); }
  i(a, b) { return Math.floor(this.r(a, b + 1)); }
  pick(arr) { return arr[Math.floor(this.f() * arr.length)]; }
  chance(p) { return this.f() < p; }
  weighted(list) { let t = 0; for (const x of list) t += x[1]; let r = this.f() * t; for (const x of list) { r -= x[1]; if (r <= 0) return x[0]; } return list[0][0]; }
}
export const rnd = new RNG((Date.now() ^ 0x5bd1e995) >>> 0);

const ihash = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x1b873593); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let u = x - xi, v = y - yi, w = z - zi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w);
  const a = lerp(ihash(xi, yi, zi), ihash(xi + 1, yi, zi), u), b = lerp(ihash(xi, yi + 1, zi), ihash(xi + 1, yi + 1, zi), u);
  const c = lerp(ihash(xi, yi, zi + 1), ihash(xi + 1, yi, zi + 1), u), d = lerp(ihash(xi, yi + 1, zi + 1), ihash(xi + 1, yi + 1, zi + 1), u);
  return lerp(lerp(a, b, v), lerp(c, d, v), w);
}
export const noise2 = (x, y) => noise3(x, y, 7.5);
export const fbm2 = (x, y, o = 4) => { let s = 0, a = 0.5, n = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y); n += a; a *= 0.5; x = x * 2.03 + 11.7; y = y * 2.03 - 5.1; } return s / n; };

// Cor sRGB (0xRRGGBB) para [r,g,b] linear
export const lin = hex => [16, 8, 0].map(s => { const c = ((hex >> s) & 255) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
export const mulc = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// retângulo girado {x,z,hx,hz,c,s}: está dentro? a que distância?
export const noRet = (R, x, z, m = 0) => { const dx = x - R.x, dz = z - R.z; return Math.abs(dx * R.c - dz * R.s) <= R.hx + m && Math.abs(dx * R.s + dz * R.c) <= R.hz + m; };
export const distRet = (R, x, z) => { const dx = x - R.x, dz = z - R.z; return Math.hypot(Math.max(0, Math.abs(dx * R.c - dz * R.s) - R.hx), Math.max(0, Math.abs(dx * R.s + dz * R.c) - R.hz)); };
