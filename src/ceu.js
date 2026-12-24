// Hora do dia, sol, lua, nuvens, chuva e luz ambiente vinda do céu.
import * as THREE from 'three';
import { U, Q } from './grafico.js';
import { lerp, sat, smooth, damp, RNG } from './util.js';

const C = (r, g, b) => new THREE.Vector3(r, g, b);
export class Ceu {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.hora = 8.6; this.dia = 1; this.nuvem = 0.25; this.chuva = 0; this.nevoa = 0.35; this.alvo = { nuvem: 0.25, chuva: 0, nevoa: 0.35 }; this.tClima = 180; this.rng = new RNG(77);
    this.sol = new THREE.DirectionalLight(0xffffff, 3); this.sol.castShadow = true; const s = this.sol.shadow; s.mapSize.set(Q.sombra, Q.sombra); s.camera.near = 1; s.camera.far = 170; s.bias = -0.0004; s.normalBias = 0.035; s.radius = 2.2; scene.add(this.sol, this.sol.target);
    this.pm = new THREE.PMREMGenerator(renderer); this.cenaCeu = new THREE.Scene(); this.dir = C(0, 1, 0); this.solDir = C(0, 1, 0); this.ultimo = -99; this.raio = 0; this.tRaio = 20;
    this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { zen: { value: C(0, 0, 0) }, hor: { value: C(0, 0, 0) }, chao: { value: C(0, 0, 0) }, sd: { value: this.solDir }, sc: { value: C(0, 0, 0) } }, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec3 d; uniform vec3 zen,hor,chao,sd,sc; void main(){ vec3 v=normalize(d); float h=v.y; vec3 c=mix(hor,zen,pow(clamp(h,0.,1.),.55)); float g=max(dot(v,normalize(sd)),0.); c+=sc*(pow(g,6.)*.35+pow(g,60.)*1.6); c=mix(c,chao,smoothstep(.02,-.12,h)); gl_FragColor=vec4(c,1.); }' });
    this.cenaCeu.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), this.mat)); this.exposicao = 1; this.noite = 0; this.corNevoa = C(0.5, 0.5, 0.5);
  }
  atualizar(dt, minDia, foco, dentro) {
    this.hora += dt * 24 / (minDia * 60); if (this.hora >= 24) { this.hora -= 24; this.dia++; }
    this.tClima -= dt; if (this.tClima <= 0) { this.tClima = this.rng.r(150, 420); const t = this.rng.f(); this.alvo = t < 0.42 ? { nuvem: this.rng.r(0.05, 0.4), chuva: 0, nevoa: this.rng.r(0.1, 0.35) } : t < 0.7 ? { nuvem: this.rng.r(0.7, 1), chuva: 0, nevoa: this.rng.r(0.3, 0.9) } : { nuvem: 1, chuva: this.rng.r(0.35, 1), nevoa: this.rng.r(0.3, 0.7) }; }
    this.nuvem = damp(this.nuvem, this.alvo.nuvem, 0.05, dt); this.chuva = damp(this.chuva, this.nuvem > 0.75 ? this.alvo.chuva : 0, 0.08, dt); this.nevoa = damp(this.nevoa, this.alvo.nevoa, 0.04, dt);
    U.uMolhado.value = this.chuva > 0.08 ? damp(U.uMolhado.value, sat(this.chuva * 1.6), 0.045, dt) : damp(U.uMolhado.value, 0, 0.008, dt); U.uVento.value = 0.35 + this.nuvem * 0.35 + this.chuva * 0.6;
    this.raio = Math.max(0, this.raio - dt * 5); if (this.chuva > 0.6) { this.tRaio -= dt; if (this.tRaio <= 0) { this.tRaio = this.rng.r(14, 50); this.raio = 1; this.trovao?.(this.rng.r(0.5, 3)); } }
    const h = this.hora, a = (h - 6.4) / 12 * Math.PI, el = Math.sin(a) * 0.68; this.solDir.set(Math.cos(a) * 0.92, el, 0.52).normalize();
    const dia = smooth(-0.06, 0.18, el), ouro = smooth(0.5, 0.05, el) * smooth(-0.12, 0.03, el), nv = this.nuvem; this.noite = 1 - dia;
    const usaSol = el > -0.02; if (usaSol) this.dir.copy(this.solDir); else this.dir.set(-0.45, 0.72, 0.38).normalize(); if (this.dir.y < 0.13) { this.dir.y = 0.13; this.dir.normalize(); }
    const L = this.sol, forca = usaSol ? smooth(-0.02, 0.12, el) * (1 - nv * 0.93) * 5.2 : smooth(-0.03, -0.12, el) * 0.17 * (1 - nv * 0.75);
    if (usaSol) L.color.setRGB(1, lerp(0.93, 0.6, ouro), lerp(0.82, 0.28, ouro)); else L.color.setRGB(0.55, 0.72, 1); L.intensity = forca + this.raio * 1.5;
    const passo = 84 / Q.sombra; this.meia = 34; const cx = foco.x, cz = foco.z; L.target.position.set(Math.round(cx / passo) * passo, 0, Math.round(cz / passo) * passo); L.position.copy(L.target.position).addScaledVector(this.dir, 85); const sc = L.shadow.camera; if (sc.right !== this.meia) { sc.left = sc.bottom = -this.meia; sc.right = sc.top = this.meia; sc.updateProjectionMatrix(); }
    const u = this.mat.uniforms, k = dia; const zc = [lerp(0.006, 0.23, k), lerp(0.010, 0.36, k), lerp(0.022, 0.6, k)], cin = lerp(0.012, 0.6, k); u.zen.value.set(lerp(zc[0], cin * 0.86, nv), lerp(zc[1], cin * 0.92, nv), lerp(zc[2], cin, nv));
    const hz = [lerp(0.012, 0.62, k), lerp(0.018, 0.72, k), lerp(0.032, 0.82, k)]; u.hor.value.set(lerp(hz[0] + ouro * 0.55, cin * 1.02, nv), lerp(hz[1] + ouro * 0.12, cin * 1.02, nv), lerp(hz[2] - ouro * 0.25, cin * 1.04, nv)); u.chao.value.set(0.1, 0.088, 0.066).multiplyScalar(lerp(0.03, 1.1, k)); u.sc.value.set(1, lerp(0.85, 0.5, ouro), lerp(0.65, 0.2, ouro)).multiplyScalar(usaSol ? k * (1 - nv * 0.9) * 2.2 : 0);
    if (Math.abs(h - this.ultimo) > 0.12 || Math.abs(nv - this.ultNv) > 0.05) { this.ultimo = h; this.ultNv = nv; const n = this.pm.fromScene(this.cenaCeu, 0.03, 0.1, 40); const v = this.env; this.env = n; this.scene.environment = n.texture; v?.dispose(); }
    this.scene.environmentIntensity = lerp(1.25, 0.95, k) + this.raio * 2; this.corNevoa.copy(u.hor.value).multiplyScalar(0.55).lerp(u.zen.value, 0.35);
    const alvoE = lerp(3.4, lerp(1.6, 2.0, nv), k) * (dentro ? lerp(1.05, 1.75, k) : 1); this.exposicao = damp(this.exposicao, alvoE, 1.6, dt);
  }
  get relogio() { const h = Math.floor(this.hora), m = Math.floor((this.hora - h) * 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; }
}
