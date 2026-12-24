// Construtor de malhas: junta caixas, cilindros, tubos e perfis numa malha só, já com camada de textura, cor e índices de corte.
import * as THREE from 'three';
import { CAMADA, ESCALA } from './texturas.js';

const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _m3 = new THREE.Matrix3();
export class Geo {
  constructor() {
    this.cap = 2048; this.nv = 0; this.p = new Float32Array(this.cap * 3); this.nn = new Int8Array(this.cap * 4); this.uv = new Float32Array(this.cap * 2);
    this.c = new Uint8Array(this.cap * 4); this.inf = new Uint16Array(this.cap * 4); this.ix = []; this.m = new THREE.Matrix4(); this.pilha = []; this.nm = new THREE.Matrix3();
    this.camada = CAMADA.liso; this.esc = 2; this.cr = 255; this.cg = 255; this.cb = 255; this.ce = 0; this.corte = 0; this.telhado = 0; this.uo = 0; this.vo = 0; this.rotUv = false;
  }
  _cresce() { this.cap *= 2; const g = (a, k, T) => { const b = new T(this.cap * k); b.set(a); return b; }; this.p = g(this.p, 3, Float32Array); this.nn = g(this.nn, 4, Int8Array); this.uv = g(this.uv, 2, Float32Array); this.c = g(this.c, 4, Uint8Array); this.inf = g(this.inf, 4, Uint16Array); }
  // material: nome da camada, cor linear [r,g,b], emissão 0..1
  mat(nome, cor = [1, 1, 1], emis = 0, esc = 0) { this.camada = CAMADA[nome] ?? CAMADA.liso; this.esc = esc || ESCALA[this.camada]; const q = x => Math.max(0, Math.min(255, Math.round(Math.sqrt(x) * 255))); this.cr = q(cor[0]); this.cg = q(cor[1]); this.cb = q(cor[2]); this.ce = Math.round(emis * 255); this.rotUv = false; return this; }
  em(x, y, z, ry, fn, rx = 0, rz = 0, s = 1) {
    this.pilha.push(this.m.clone()); const t = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')); if (s !== 1) t.scale(_v.set(s, s, s)); t.setPosition(x, y, z);
    this.m.multiply(t); this.nm.setFromMatrix4(this.m); fn(this); this.m.copy(this.pilha.pop()); this.nm.setFromMatrix4(this.m); return this;
  }
  v(x, y, z, nx, ny, nz, u, w) {
    if (this.nv >= this.cap) this._cresce(); const i = this.nv++;
    _v.set(x, y, z).applyMatrix4(this.m); this.p[i * 3] = _v.x; this.p[i * 3 + 1] = _v.y; this.p[i * 3 + 2] = _v.z;
    _n.set(nx, ny, nz).applyMatrix3(this.nm).normalize(); this.nn[i * 4] = _n.x * 127; this.nn[i * 4 + 1] = _n.y * 127; this.nn[i * 4 + 2] = _n.z * 127;
    if (this.rotUv) { const t = u; u = w; w = t; }
    this.uv[i * 2] = (u + this.uo) / this.esc; this.uv[i * 2 + 1] = (w + this.vo) / this.esc;
    this.c[i * 4] = this.cr; this.c[i * 4 + 1] = this.cg; this.c[i * 4 + 2] = this.cb; this.c[i * 4 + 3] = this.ce;
    this.inf[i * 4] = this.camada; this.inf[i * 4 + 1] = this.corte; this.inf[i * 4 + 2] = this.telhado; return i;
  }
  tri(a, b, c) { this.ix.push(a, b, c); }
  // quadrilátero a,b,c,d no sentido anti-horário visto de frente; uv em metros
  quad(a, b, c, d, uvs) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const U = p => Math.abs(ny) > 0.7 ? [p[0], -p[2]] : Math.abs(nx) > Math.abs(nz) ? [p[2] * -Math.sign(nx), p[1]] : [p[0] * Math.sign(nz), p[1]];
    const L = [a, b, c, d].map((p, i) => { const t = uvs ? uvs[i] : U(p); return this.v(p[0], p[1], p[2], nx, ny, nz, t[0], t[1]); });
    this.ix.push(L[0], L[1], L[2], L[0], L[2], L[3]); return this;
  }
  // caixa: centro em x,z e base em y; b = chanfro suave
  caixa(x, y, z, w, h, d, b = 0) {
    const X = w / 2, Y = h / 2, Z = d / 2, cy = y + Y; b = Math.min(b, X * 0.95, Y * 0.95, Z * 0.95);
    if (b <= 0) {
      const f = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
      for (const [nx, ny, nz] of f) {
        const t = ny ? [1, 0, 0] : [nz, 0, -nx], s = ny ? [0, 0, -ny] : [0, 1, 0]; const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const px = nx * X + t[0] * i * X + s[0] * j * X, py = ny * Y + s[1] * j * Y, pz = nz * Z + t[2] * i * Z + s[2] * j * Z; return this.v(x + px, cy + py, z + pz, nx, ny, nz, ny ? x + px : (x + px) * nz - (z + pz) * nx, ny ? -(z + pz) : cy + py); });
        this.ix.push(q[0], q[1], q[2], q[0], q[2], q[3]);
      } return this;
    }
    const id = {}; // vértices por canto e por face: 24
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) for (let a = 0; a < 3; a++) {
      const px = x + sx * (a === 0 ? X : X - b), py = cy + sy * (a === 1 ? Y : Y - b), pz = z + sz * (a === 2 ? Z : Z - b);
      id[`${sx}${sy}${sz}${a}`] = this.v(px, py, pz, a === 0 ? sx : 0, a === 1 ? sy : 0, a === 2 ? sz : 0, a === 0 ? -pz * sx : a === 1 ? px : px * sz, a === 1 ? -pz : py);
    }
    const g = (sx, sy, sz, a) => id[`${sx}${sy}${sz}${a}`]; const Q = (a, b2, c, d2, flip) => { if (flip) this.ix.push(a, c, b2, a, d2, c); else this.ix.push(a, b2, c, a, c, d2); };
    for (const s of [-1, 1]) {
      Q(g(s, -1, 1, 0), g(s, -1, -1, 0), g(s, 1, -1, 0), g(s, 1, 1, 0), s < 0); Q(g(-1, s, 1, 1), g(1, s, 1, 1), g(1, s, -1, 1), g(-1, s, -1, 1), s < 0); Q(g(-1, -1, s, 2), g(1, -1, s, 2), g(1, 1, s, 2), g(-1, 1, s, 2), s < 0);
      for (const t of [-1, 1]) { Q(g(s, t, 1, 0), g(s, t, -1, 0), g(s, t, -1, 1), g(s, t, 1, 1), s * t < 0); Q(g(s, -1, t, 0), g(s, 1, t, 0), g(s, 1, t, 2), g(s, -1, t, 2), s * t < 0); Q(g(-1, s, t, 1), g(1, s, t, 1), g(1, s, t, 2), g(-1, s, t, 2), s * t > 0); }
      for (const t of [-1, 1]) for (const r of [-1, 1]) { const a = g(s, t, r, 0), b2 = g(s, t, r, 1), c = g(s, t, r, 2); if (s * t * r > 0) this.ix.push(a, b2, c); else this.ix.push(a, c, b2); }
    }
    return this;
  }
  // cilindro ou cone em pé
  cil(x, y, z, r0, r1, h, seg = 12, tampas = 3) {
    const L = []; const sl = (r0 - r1) / h;
    for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), u = i / seg * Math.PI * 2 * Math.max(r0, r1); L.push(this.v(x + c * r0, y, z - s * r0, c, sl, -s, u, y), this.v(x + c * r1, y + h, z - s * r1, c, sl, -s, u, y + h)); }
    for (let i = 0; i < seg; i++) { const a = L[i * 2], b = L[i * 2 + 1], c = L[i * 2 + 2], d = L[i * 2 + 3]; this.ix.push(a, c, d, a, d, b); }
    const cap = (yy, r, up) => { if (r < 1e-4) return; const c0 = this.v(x, yy, z, 0, up, 0, x, -z), A = []; for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; A.push(this.v(x + Math.cos(a) * r, yy, z - Math.sin(a) * r, 0, up, 0, x + Math.cos(a) * r, -z + Math.sin(a) * r)); } for (let i = 0; i < seg; i++) up > 0 ? this.ix.push(c0, A[i], A[i + 1]) : this.ix.push(c0, A[i + 1], A[i]); };
    if (tampas & 1) cap(y + h, r1, 1); if (tampas & 2) cap(y, r0, -1); return this;
  }
  cilX(x, y, z, r, l, seg = 14) { return this.em(x, y, z, 0, g => g.cil(0, -l / 2, 0, r, r, l, seg), 0, Math.PI / 2); }
  cilZ(x, y, z, r, l, seg = 14, r1 = r) { return this.em(x, y, z, 0, g => g.cil(0, -l / 2, 0, r, r1, l, seg), Math.PI / 2, 0); }
  // torno: perfil [[raio, y], ...] de baixo para cima, normais suaves
  torno(x, y, z, perfil, seg = 16) {
    const n = perfil.length, N = []; for (let i = 0; i < n; i++) { const a = perfil[Math.max(0, i - 1)], b = perfil[Math.min(n - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; N.push([dy / l, -dx / l]); }
    const I = []; for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < n; i++) I.push(this.v(x + c * perfil[i][0], y + perfil[i][1], z - s * perfil[i][0], c * N[i][0], N[i][1], -s * N[i][0], a * 0.1, perfil[i][1])); }
    for (let j = 0; j < seg; j++) for (let i = 0; i < n - 1; i++) { const a = I[j * n + i], b = I[j * n + i + 1], c = I[(j + 1) * n + i], d = I[(j + 1) * n + i + 1]; this.ix.push(a, c, d, a, d, b); } return this;
  }
  bola(x, y, z, rx, ry = rx, rz = rx, seg = 12) {
    const n = Math.max(4, seg >> 1), I = []; for (let j = 0; j <= seg; j++) for (let i = 0; i <= n; i++) { const a = j / seg * Math.PI * 2, b = i / n * Math.PI - Math.PI / 2, c = Math.cos(b) * Math.cos(a), s = Math.sin(b), e = -Math.cos(b) * Math.sin(a); I.push(this.v(x + c * rx, y + s * ry, z + e * rz, c / rx, s / ry, e / rz, a * rx, s * ry)); }
    for (let j = 0; j < seg; j++) for (let i = 0; i < n; i++) { const a = I[j * (n + 1) + i], b = I[j * (n + 1) + i + 1], c = I[(j + 1) * (n + 1) + i], d = I[(j + 1) * (n + 1) + i + 1]; this.ix.push(a, c, d, a, d, b); } return this;
  }
  // tubo por uma lista de pontos [x,y,z,r]
  tubo(pts, seg = 7) {
    const n = pts.length; let U = new THREE.Vector3(1, 0, 0); const anel = []; let comp = 0; const T = new THREE.Vector3(), W = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], p = pts[i]; T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); if (Math.abs(T.dot(U)) > 0.95) U.set(0, 0, 1); U.addScaledVector(T, -U.dot(T)).normalize(); W.crossVectors(T, U);
      if (i) comp += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], p[2] - pts[i - 1][2]); const A = [];
      for (let j = 0; j <= seg; j++) { const t = j / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), nx = U.x * c + W.x * s, ny = U.y * c + W.y * s, nz = U.z * c + W.z * s; A.push(this.v(p[0] + nx * p[3], p[1] + ny * p[3], p[2] + nz * p[3], nx, ny, nz, j / seg * Math.max(0.25, Math.round(pts[0][3] * 6.28 / this.esc * 2) / 2 || 0.5) * this.esc, comp)); } anel.push(A);
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = anel[i][j], b = anel[i][j + 1], c = anel[i + 1][j + 1], d = anel[i + 1][j]; this.ix.push(a, b, c, a, c, d); } return this;
  }
  // perfil 2D [[z,y],...] anti-horário extrudado em X com largura w e chanfro b
  perfil(pts, x, w, b = 0.01) {
    const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n; const N = pts.map((p, i) => { const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n]; const dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; });
    const X = w / 2; const faces = []; for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], d = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...d) || 1, ny = -d[0] / l, nz = d[1] / l; const A = [this.v(x - X + b, p[1], p[0], 0, ny, nz, x - X, p[1] + p[0]), this.v(x + X - b, p[1], p[0], 0, ny, nz, x + X, p[1] + p[0]), this.v(x + X - b, q[1], q[0], 0, ny, nz, x + X, q[1] + q[0]), this.v(x - X + b, q[1], q[0], 0, ny, nz, x - X, q[1] + q[0])]; this.ix.push(A[0], A[1], A[2], A[0], A[2], A[3]); faces.push(A); }
    for (const s of [-1, 1]) {
      const inn = pts.map((p, i) => [p[0] - N[i][0] * b, p[1] - N[i][1] * b]); const I = inn.map(p => this.v(x + s * X, p[1], p[0], s, 0, 0, -p[0] * s, p[1]));
      const tris = THREE.ShapeUtils.triangulateShape(inn.map(p => new THREE.Vector2(p[0], p[1])), []); for (const t of tris) s < 0 ? this.ix.push(I[t[0]], I[t[1]], I[t[2]]) : this.ix.push(I[t[0]], I[t[2]], I[t[1]]);
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = faces[i]; const o1 = s > 0 ? A[1] : A[0], o2 = s > 0 ? A[2] : A[3]; s > 0 ? this.ix.push(o1, I[i], I[j], o1, I[j], o2) : this.ix.push(o1, I[j], I[i], o1, o2, I[j]); }
    } return this;
  }
  get vazio() { return this.nv === 0; }
  malha() {
    const g = new THREE.BufferGeometry(), n = this.nv; g.setAttribute('position', new THREE.BufferAttribute(this.p.slice(0, n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.nn.slice(0, n * 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(this.uv.slice(0, n * 2), 2));
    g.setAttribute('aCor', new THREE.BufferAttribute(this.c.slice(0, n * 4), 4, true)); g.setAttribute('aInfo', new THREE.BufferAttribute(this.inf.slice(0, n * 4), 4, false)); g.setIndex(n > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.ix), 1) : new THREE.BufferAttribute(new Uint16Array(this.ix), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
}
