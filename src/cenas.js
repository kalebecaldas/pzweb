// Cenas de dois corpos: o agarrão com mordida e o agarrão na perna. Cada corpo tem o seu ponto de origem (dados_de_encaixe).
import { N } from './numeros.js'; import { angDiff, rnd, hyp } from './util.js';
export class Cena {
  constructor(J, k, perna) {
    this.J = J; this.k = k; this.perna = perna; this.t = 0; this.f = 0; this.forca = 0; const j = J.jog; k.est = 'cena'; k.c ??= k.corpo(); const c0 = k.c; if (c0.solto) { c0.x = c0.solto.p[0]; c0.z = c0.solto.p[2]; c0.solto = null; }
    if (!perna) { this.yaw = Math.atan2(k.x - j.x, k.z - j.z); this.x = j.x; this.z = j.z; this.d = N.zumbi.dist; this.ir('1_Entrada', 0.22); }
    else { this.th = Math.atan2(j.x - k.x, j.z - k.z); this.longe = Math.abs(angDiff(j.yaw, this.th)) < Math.PI / 2; this.pe = Math.random() < 0.5 ? 'E' : 'D'; this.x = j.x; this.z = j.z; this.d = 1.04; this.ir(this.longe ? 'Agarra' : 'Frente_Ciclo', 0.35); this.mord = (this.longe ? this.dur : 0) + N.zumbi.perna1 - 1.3; /* 2 s da mão fechar até o dente, que entra 1,3 s depois de o gesto começar */ }
  }
  // toca o mesmo trecho nos dois
  ir(n, ent = 0.27) { this.fase = n; this.t = 0; const laco = /Ciclo|Luta/.test(n); const [p, z] = this.ancoras(); const pre = this.perna ? `Perna_${n}_${this.pe}` : `Mordida_${n}`; const o = { ent, laco, segura: true }; this.dur = this.J.jog.c.tocar(pre + '_Player', { ...o, ancora: p }); this.k.c.tocar(pre + '_Zumbi', { ...o, ancora: z }); this.ap = p; this.az = z; }
  ancoras() { if (!this.perna) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return [{ x: this.x, z: this.z, yaw: this.yaw }, { x: this.x + s * this.d, z: this.z + c * this.d, yaw: this.yaw + Math.PI }]; } const s = Math.sin(this.th), c = Math.cos(this.th); return [{ x: this.x, z: this.z, yaw: this.longe ? this.th : this.th + Math.PI }, { x: this.x - s * this.d, z: this.z - c * this.d, yaw: this.th }]; }
  get livre() { return this.fase === '3A_Solta_e_Volta' || /Chute/.test(this.fase); }
  get presa() { return this.perna ? !/Chute/.test(this.fase) : /^[12]/.test(this.fase); }
  apertar() { const J = this.J, j = J.jog; if (this.perna) { if (/Chute/.test(this.fase)) return; this.ir(this.longe ? 'Chute_Costas' : 'Chute_Frente', 0.15); this.chutou = 0; J.sons.tocar('jogEsforco', { v: 0.5 }); return; } if (!this.presa) return; const outros = J.zumbis.L.filter(o => o !== this.k && o.d < 1.6 && o.est !== 'caido').length; this.forca += 1 / (7 + outros * 3) * (0.6 + 0.4 * j.folego / 100); j.folego = Math.max(0, j.folego - 1.5); if (rnd.chance(0.3)) J.sons.tocar('jogEsforco', { v: 0.3 }); }
  atualizar(dt, mx, mz) {
    const J = this.J, j = J.jog, k = this.k, antes = this.t; this.t += dt; const cruzou = v => antes < v && this.t >= v;
    if (this.perna) {
      const anda = hyp(mx, mz) > 0.1 && this.presa && !/Mordida|Agarra/.test(this.fase); if (anda) { const q = { x: this.x + mx * N.ritmo.pernaPresa * dt, z: this.z + mz * N.ritmo.pernaPresa * dt }; J.resolver(q, 0.24, j.c.y); this.x = q.x; this.z = q.z; const [p, z] = this.ancoras(); Object.assign(this.ap, p); Object.assign(this.az, z); }
      if (/Agarra/.test(this.fase) && this.t >= this.dur - 0.05) this.ir('Longe_Ciclo', 0.1); const lado = this.longe ? 'Longe' : 'Frente'; if (/Ciclo|Luta/.test(this.fase)) { const q = anda ? lado + '_Ciclo' : 'Luta_' + lado; if (this.fase !== q && this.t > 0.4) this.ir(q, 0.3); }
      if (this.presa) { this.mord -= dt; if (this.mord <= 0 && !/Mordida/.test(this.fase)) { this.mord = N.zumbi.perna; this.ir('Mordida_' + lado, 0.25); } } if (/Mordida/.test(this.fase)) { if (cruzou(1.3)) { this.f++; k.boca = 1; J.sons.tocar('carne', { v: 0.9 }); j.ferir(this.pe === 'E' ? 'pe' : 'pd'); if (j.vida < N.vida.desmaia) return this.desmaiou(); } if (this.t >= Math.min(this.dur - 0.05, N.zumbi.perna - 0.4)) this.ir('Luta_' + lado, 0.2); }
      if (/Chute/.test(this.fase)) { if (cruzou(0.85)) { J.sons.tocar('batida', { v: 0.7 }); J.sacudir(0.03); } if (this.t >= this.dur - 0.1) { this.fim(); k.solta(3.2); } }
    } else {
      if (this.fase === '1_Entrada' && this.t >= this.dur - 0.02) this.ir('2_Luta_Ciclo', 0.05); this.forca = Math.max(0, this.forca - dt * 0.05);
      if (this.fase === '2_Luta_Ciclo') { if (this.forca >= 1) { this.ir('3A_Solta_e_Volta'); J.sons.tocar('jogEsforco', { v: 0.7 }); } else if (this.t >= Math.max(0.3, N.zumbi.morde - 0.9 - (this.sobra || 0))) { this.ir('3B_Mordido'); J.zumbis.gemer(k, 'rosna', 0.8); } }
      else if (this.fase === '3B_Mordido') { if (cruzou(0.9)) { k.boca = 1; J.sons.tocar('carne', { v: 1 }); J.barulho(j.x, j.z, 12); j.ferir(rnd.chance(0.5) ? 'be' : 'bd'); } if (this.t >= this.dur - 0.05) { if (j.vida <= 0) { this.ir('4B_Em_Pe_e_Cai', 0.1); j.estado = 'morto'; } else if (j.vida < N.vida.desmaia) this.desmaiou(); else { this.forca *= 0.5; this.sobra = this.t - 0.9; this.ir('2_Luta_Ciclo'); } } }
      else if (this.fase === '3A_Solta_e_Volta') { if (this.t >= this.dur - 0.15) { this.fim(); k.cambalear(0.8); } }
      else if (this.fase === '4B_Em_Pe_e_Cai') { if (cruzou(1.6)) J.morreu('Eles pegaram você.'); if (this.t >= this.dur - 0.05) this.ir('5B_No_Chao', 0.08); }
      else if (this.fase === '5B_No_Chao' && this.t >= this.dur - 0.05) this.ir('6B_Comendo_Ciclo', 0.08); else if (this.fase === '6B_Comendo_Ciclo') { k.boca = 0.4 + 0.4 * Math.sin(this.t * 9); if (rnd.chance(dt * 0.8)) J.sons.tocar('carne', { v: 0.4 }); }
    }
  }
  fim() { const j = this.J.jog, k = this.k; this.J.cena = null; j.c.parar(0.3); k.c.parar(0.3); j.sincronizar(); k.sincronizar(); if (j.estado === 'cena') j.estado = 'ok'; j.tFolga = 1.1; k.est = 'persegue'; k.memoria = 5; k.mostrou = 1; }
  desmaiou() { this.fim(); this.k.cambalear(1.2); this.J.jog.desmaiar(); }
}
