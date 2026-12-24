// A passada do jogador: pernas e bacia vêm das animações do pacote, misturadas por velocidade, direção e postura.
// Todas entram no mesmo compasso (0 = pé esquerdo mais à frente) e o ritmo sai da velocidade real, para o pé não escorregar.
import { NB, REST } from './esqueleto.js'; import { clipe, amostrar } from './gestos.js';
import { TAU, clamp, damp, sat, smooth } from './util.js';

const DIR = ['Frente', 'Frente_Esq', 'Esq', 'Tras_Esq', 'Tras', 'Tras_Dir', 'Dir', 'Frente_Dir']; // de 45 em 45 graus
export const OSSOS_P = [0, 15, 16, 17, 18, 19, 20, 21, 22], OSSOS_C = [1, 23, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]; const Q = new Float64Array(NB * 4), PR = [0, 0, 0], CL = new Map();
const roda = (q, k, x, y, z) => { const a = q[k], b = q[k + 1], c = q[k + 2], w = q[k + 3], tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x); return [x + w * tx + b * tz - c * ty, y + w * ty + c * tx - a * tz, z + w * tz + a * ty - b * tx]; };
// posição do tornozelo e da ponta do pé em relação ao quadril
const pe = (q, i) => { let p = [0, 0, 0], a = 0; const r = []; for (const b of i ? [19, 20, 21, 22] : [15, 16, 17, 18]) { const v = roda(q, a * 4, REST[b][0] - REST[a][0], REST[b][1] - REST[a][1], REST[b][2] - REST[a][2]); p = [p[0] + v[0], p[1] + v[1], p[2] + v[2]]; r.push(p); a = b; } return [r[2], r[3]]; };
// lê um clipe uma vez: em que ponto o pé esquerdo está mais à frente (na direção do andar) e o centro da bacia
function preparar(nome, vel, ang) {
  let k = CL.get(nome); if (k) return k; const c = clipe(nome), n = 48, s = Math.sin(ang), co = Math.cos(ang); let a = 0, b = 0, mx = 0, mz = 0;
  for (let i = 0; i < n; i++) { amostrar(c, i / n * c.d, Q, PR); const d = pe(Q, 0)[0], e = pe(Q, 1)[0], v = (d[0] - e[0]) * s + (d[2] - e[2]) * co; a += v * Math.cos(i / n * TAU); b += v * Math.sin(i / n * TAU); mx += PR[0] / n; mz += PR[2] / n; }
  k = { c, vel, passo: vel * c.d, fora: Math.atan2(b, a) / TAU, mx, mz }; CL.set(nome, k); return k;
}
export class Passada {
  constructor() { this.w = 0; this.mira = 0; this.aga = 0; this.q = new Float64Array(NB * 4); this.p = [0, 1, 0]; this.u = new Float64Array(NB * 4); this.livre = 1; this.cs = 0; this.t = Math.random() * 8; }
  // v: velocidade; fr/la: quanto dela é para a frente e para a esquerda do corpo. Devolve o compasso novo.
  atualizar(dt, fase, v, fr, la, mirando, agachado, manco, livre = 0) {
    // corpo de cima gravado, só de mãos vazias: parado respira pelo clipe, andando balança junto com a passada
    this.livre = damp(this.livre, livre, 8, dt); this.t += dt; const U = this.u; U.fill(0); const soma = (k, t, w) => { if (w < 0.002) return; amostrar(k, t, Q, PR); for (const b of OSSOS_C) { const i = b * 4, s = U[i] * Q[i] + U[i + 1] * Q[i + 1] + U[i + 2] * Q[i + 2] + U[i + 3] * Q[i + 3] < 0 ? -w : w; for (let c = 0; c < 4; c++) U[i + c] += s * Q[i + c]; } }, fecha = () => { for (const b of OSSOS_C) { const i = b * 4, l = Math.hypot(U[i], U[i + 1], U[i + 2], U[i + 3]) || 1; for (let c = 0; c < 4; c++) U[i + c] /= l; } };
    const pa = clipe('L_Parado'); soma(pa, this.t % pa.d, 1 - this.w); this.cs = this.livre * (1 - this.aga);
    this.w = damp(this.w, v > 0.12 ? 1 : 0, v > 0.12 ? 11 : 9, dt); this.mira = damp(this.mira, mirando ? 1 : 0, 8, dt); this.aga = damp(this.aga, agachado ? 1 : 0, 7, dt); if (this.w < 0.01) { fecha(); return fase; }
    if (v > 0.12) { this.fr = damp(this.fr ?? fr, fr, 12, dt); this.la = damp(this.la ?? la, la, 12, dt); this.v = v; } const V = this.v || 1, an = Math.atan2(this.la, this.fr), L = [];
    // de um lado, o andar solto (só para a frente); do outro, o andar de 8 direções de quem mira
    const solto = (1 - this.mira) * smooth(1.3, 0.7, Math.abs(an)) * (1 - this.aga), oito = (1 - this.aga) * (1 - (this.aga < 1 ? solto / (1 - this.aga) : 0));
    const escala = (peso, nos, ang) => { if (peso < 0.01) return; let i = 0; while (i < nos.length - 1 && V > nos[i + 1][1]) i++; const j = Math.min(i + 1, nos.length - 1), t = i === j ? 0 : sat((V - (nos[i][2] ?? nos[i][1])) / (nos[j][1] - (nos[i][2] ?? nos[i][1]))); L.push([peso * (1 - t), preparar(nos[i][0], nos[i][1], ang)]); if (t > 0) L.push([peso * t, preparar(nos[j][0], nos[j][1], ang)]); };
    const M = this.livre; escala(solto * M, [['L_Andar', 1.67, 2.3], ['L_Correr', 4.39, 5.2], ['Rifle_Corre_Frente', 7.37]], 0); escala(solto * (1 - M), [['Pistola_Anda_Frente', 2.78], ['Pistola_Trota_Frente', 5.06], ['Rifle_Corre_Frente', 7.37]], 0); this.cs *= 1 - this.w * (1 - sat(solto));
    const g = ((an / TAU * 8) % 8 + 8) % 8, d0 = Math.floor(g) % 8, d1 = (d0 + 1) % 8, u = g - Math.floor(g); for (const [d, p] of [[d0, 1 - u], [d1, u]]) { const n = DIR[d], A = d * TAU / 8, C = [['Rifle_Anda_' + n, 1.97], ['Rifle_Trota_' + n, 4.91]]; if (d === 0) C.push(['Rifle_Corre_Frente', 7.37]); escala(oito * p, C, A); escala(this.aga * p, [['Rifle_AndaAgachado_' + n, 2.09]], A); }
    let passo = 0, vm = 0, S = 0; for (const [p, k] of L) { passo += p * k.passo; vm += p * k.vel; S += p; } passo /= S; vm /= S;
    // mais devagar que o clipe: passo mais curto, e não o mesmo passo em câmera lenta
    const amp = clamp(Math.sqrt(V / vm), 0.4, 1); if (v > 0.12) fase = (fase + dt * V / (passo * amp)) % 1; const f = fase + manco * 0.06 * Math.sin(fase * TAU);
    { const A = preparar('L_Andar', 1.67, 0), C = preparar('L_Correr', 4.39, 0), t = sat((V - 2.3) / 2.09), em = k => (((f + k.fora) % 1 + 1) % 1) * k.c.d; soma(A.c, em(A), this.w * (1 - t)); soma(C.c, em(C), this.w * t); fecha(); }
    const o = this.q; o.fill(0); let hx = 0, hy = 0, hz = 0; for (const [p, k] of L) { const w = p / S; amostrar(k.c, (((f + k.fora) % 1 + 1) % 1) * k.c.d, Q, PR); hx += w * (PR[0] - k.mx); hy += w * PR[1]; hz += w * (PR[2] - k.mz); for (const b of OSSOS_P) { const i = b * 4, s = o[i] * Q[i] + o[i + 1] * Q[i + 1] + o[i + 2] * Q[i + 2] + o[i + 3] * Q[i + 3] < 0 ? -w : w; for (let c = 0; c < 4; c++) o[i + c] += s * Q[i + c]; } }
    for (const b of OSSOS_P) { const i = b * 4; if (o[i + 3] < 0) for (let c = 0; c < 4; c++) o[i + c] *= -1; const r = (b > 18 ? 1 - manco * 0.35 : 1) * amp; for (let c = 0; c < 3; c++) o[i + c] *= r; o[i + 3] = 1 - (1 - o[i + 3]) * r; const l = Math.hypot(o[i], o[i + 1], o[i + 2], o[i + 3]); for (let c = 0; c < 4; c++) o[i + c] /= l; }
    // andando sempre há um pé no chão; no trote e na corrida vale a altura do clipe, com o voo entre os passos
    let baixo = 9; for (const i of [0, 1]) { const [t, e] = pe(o, i); baixo = Math.min(baixo, t[1] - 0.112, e[1] - 0.014); } const chao = -baixo, voo = smooth(2.6, 4.2, V); this.p = [hx, chao + Math.max(0, hy - chao) * voo, hz]; return fase;
  }
  // virar parado com a gravação: o corpo gira junto com o quadril do clipe, então o pé de apoio fica no lugar
  girar(d) { const g = Math.abs(d) > 2.2 ? 180 : 90, c = clipe(`L_Vira${g}_${d > 0 ? 'Esq' : 'Dir'}`); let a = 0, u = 0; const n = 40; for (let i = 0; i <= n; i++) { amostrar(c, i / n * c.d, Q, PR); const v = roda(Q, 0, 0, 0, 1), y = Math.atan2(v[0], v[2]); if (i) a += Math.atan2(Math.sin(y - u), Math.cos(y - u)); u = y; } this.giro = { c, t: 0, vel: g === 180 ? 1.55 : 1.35, k: d / a, y: null, feito: 0, total: d }; }
  // avança o giro; devolve quanto o corpo virou neste quadro
  avancar(dt) { const G = this.giro; G.t = Math.min(G.c.d, G.t + dt * G.vel); amostrar(G.c, G.t, Q, PR); const v = roda(Q, 0, 0, 0, 1), y = Math.atan2(v[0], v[2]); let d = 0; if (G.y !== null) d = Math.atan2(Math.sin(y - G.y), Math.cos(y - G.y)) * G.k; G.y = y; (this.vq ||= new Float64Array(NB * 4)).set(Q); this.vy = y; this.vh = PR[1]; if (G.t >= G.c.d) this.giro = null; return d; }
  matriz(b, yaw, M, o = this.q) { const i = b * 4, x = o[i], y = o[i + 1], z = o[i + 2], w = o[i + 3], c = Math.cos(yaw), s = Math.sin(yaw); const m = [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]; for (let k = 0; k < 3; k++) { M[k] = c * m[k] + s * m[6 + k]; M[3 + k] = m[3 + k]; M[6 + k] = -s * m[k] + c * m[6 + k]; } }
}
