// O boneco no meio da mochila: filma o próprio jogador, com o que ele leva, num fundo transparente.
import * as THREE from 'three';
import { U } from './grafico.js';
const LARG = 560, ALT = 612, CADA = 0.08;
const LUZ = new Uint8ClampedArray(65536); for (let i = 0; i < 65536; i++) { const v = THREE.DataUtils.fromHalfFloat(i); LUZ[i] = v > 0 ? Math.pow(1 - Math.exp(-Math.min(v, 60) * 2.1), 1 / 2.2) * 255 : 0; }

export class Retrato {
  // J.r = renderizador, J.mul = Multidao, J.jog = Jogador
  constructor(J, canvas) {
    this.J = J; canvas.width = LARG; canvas.height = ALT; this.cx = canvas.getContext('2d'); this.im = this.cx.createImageData(LARG, ALT); this.buf = new Uint16Array(LARG * ALT * 4); this.t = 0; this.ocupado = false;
    this.rt = new THREE.WebGLRenderTarget(LARG, ALT, { type: THREE.HalfFloatType, samples: 4 }); this.cam = new THREE.PerspectiveCamera(20, LARG / ALT, 0.5, 30); const s = this.cena = new THREE.Scene();
    for (const [cor, f, x, y, z] of [[0xfff1dc, 3.4, 0.7, 1.1, 0.9], [0xb9cdf0, 1.5, -1.1, 0.5, 0.6], [0xffffff, 1.9, -0.3, 0.9, -1.2]]) { const l = new THREE.DirectionalLight(cor, f); l.userData.p = [x, y, z]; s.add(l, l.target); }
    const tex = w => { const t = new THREE.DataTexture(new Float32Array(w * 4), w, 1, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; }; this.ossos = tex(72); this.par = tex(6); const mul = J.mul, base = mul.malhas[0][0].ig, g = new THREE.InstancedBufferGeometry(); g.index = base.index; for (const k in base.attributes) if (k !== 'aLin') g.setAttribute(k, base.attributes[k]); g.setAttribute('aLin', new THREE.InstancedBufferAttribute(new Float32Array(1), 1)); g.instanceCount = 1;
    const m = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }); m.onBeforeCompile = sh => { mul.mat.onBeforeCompile(sh); sh.uniforms.uOssos = { value: this.ossos }; sh.uniforms.uParam = { value: this.par }; }; m.customProgramCacheKey = () => 'pessoa'; this.corpo = new THREE.Mesh(g, m); this.corpo.frustumCulled = false; s.add(this.corpo);
  }
  atualizar(dt) {
    this.t -= dt; if (this.t > 0 || this.ocupado) return; this.t = CADA; const J = this.J, j = J.jog, r = J.r; this.ossos.image.data.set(j.buf); this.ossos.needsUpdate = true; this.par.image.data.set(j.par); this.par.image.data[19] = 1; this.par.needsUpdate = true;
    const a = j.yaw + 0.42, y = j.c.y + 0.93, d = 6; this.cam.position.set(j.x + Math.sin(a) * d, y + 0.35, j.z + Math.cos(a) * d); this.cam.lookAt(j.x, y, j.z); this.cam.updateMatrixWorld(); const s = Math.sin(a), c = Math.cos(a);
    for (const l of this.cena.children) if (l.isDirectionalLight) { const [px, py, pz] = l.userData.p; l.target.position.set(j.x, y, j.z); l.position.set(j.x + (px * c + pz * s) * 5, y + py * 5, j.z + (pz * c - px * s) * 5); }
    const nl = U.uNL.value, fu = U.uFuro.value, rt0 = r.getRenderTarget(), cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha(); U.uNL.value = 0; U.uFuro.value = 0; const F = this.cena.children; F.push(j.G); // empresta o que ele leva, sem tirar da cena do jogo
    try { r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); r.render(this.cena, this.cam); } finally { F.pop(); r.setRenderTarget(rt0); r.setClearColor(cc, ca); U.uNL.value = nl; U.uFuro.value = fu; }
    this.ocupado = true; r.readRenderTargetPixelsAsync(this.rt, 0, 0, LARG, ALT, this.buf).then(() => { const o = this.im.data, b = this.buf; for (let l = 0; l < ALT; l++) { let p = (ALT - 1 - l) * LARG * 4, q = l * LARG * 4; for (let i = 0; i < LARG; i++, p += 4, q += 4) { o[q] = LUZ[b[p]]; o[q + 1] = LUZ[b[p + 1]]; o[q + 2] = LUZ[b[p + 2]]; o[q + 3] = b[p + 3] ? Math.min(255, THREE.DataUtils.fromHalfFloat(b[p + 3]) * 255) : 0; } } this.cx.putImageData(this.im, 0, 0); this.ocupado = false; }, () => { this.ocupado = false; });
  }
}
