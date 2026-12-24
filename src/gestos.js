// Lê as animações do projeto (recursos/gestos.bin): giros por osso em relação à pose em T, 20 quadros por segundo.
import { NB, REST } from './esqueleto.js';
const CLIPES = new Map(); let D = null, FPS = 20; const PASSO = 3 + NB * 3;
const CIMA = /^(BolsaLado_(?!Chao)|Bolso_|Encher_|Curativo_Antebraco|Abrir_)/;
export async function carregarGestos(buf) { const n = new DataView(buf).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); D = new Int16Array(buf.slice(4 + n)); FPS = cab.fps; for (const c of cab.clips) CLIPES.set(c.n, { nome: c.n, q: c.q, d: c.d, o: c.o / 2, cima: CIMA.test(c.n) }); }
export const clipe = n => { const c = CLIPES.get(n); if (!c) console.warn('gesto não existe:', n); return c; };
export const temClipe = n => CLIPES.has(n);
export const nomesClipes = () => [...CLIPES.keys()];
const H = REST[0][1] / 4096;
// escreve os giros (matriz 3x3 por osso, em Q como quaternions) e o quadril em pr
export function amostrar(c, t, Q, pr) {
  const u = Math.max(0, Math.min(c.q - 1.0001, t * FPS)), i = Math.floor(u), f = u - i; let a = c.o + i * PASSO, b = a + PASSO; if (i + 1 >= c.q) b = a; for (let k = 0; k < 3; k++) pr[k] = (D[a + k] + (D[b + k] - D[a + k]) * f) * H; a += 3; b += 3;
  for (let j = 0; j < NB; j++, a += 3, b += 3) { let x = D[a] / 32767, y = D[a + 1] / 32767, z = D[a + 2] / 32767, w = Math.sqrt(Math.max(0, 1 - x * x - y * y - z * z)); let X = D[b] / 32767, Y = D[b + 1] / 32767, Z = D[b + 2] / 32767, W = Math.sqrt(Math.max(0, 1 - X * X - Y * Y - Z * Z)); if (x * X + y * Y + z * Z + w * W < 0) { X = -X; Y = -Y; Z = -Z; W = -W; } x += (X - x) * f; y += (Y - y) * f; z += (Z - z) * f; w += (W - w) * f; const l = 1 / Math.sqrt(x * x + y * y + z * z + w * w), k = j * 4; Q[k] = x * l; Q[k + 1] = y * l; Q[k + 2] = z * l; Q[k + 3] = w * l; }
}
