// Golpes em dupla (corpo a corpo). Uma linha do tempo só move os dois corpos: primeiro o jogador é encaixado
// na distância e no ângulo certos, e a reação do zumbi começa no mesmo quadro do contato.
// Se existir o par de clipes Golpe_<Nome>_Player / _Zumbi (ex.: em recursos/local/), ele substitui a pose calculada.
import { temClipe } from './gestos.js'; import { def } from './itens.js'; import { angDiff, moveAng, lerp, smooth, sat, hyp, rnd, PI } from './util.js';

// dur e contato em segundos; dist = distância entre os dois no encaixe; folego = custo
export const GOLPES = {
  Empurrao: { dur: 0.7, contato: 0.28, dist: 0.74, folego: 8 },
  Chute: { dur: 1.15, contato: 0.46, dist: 1.15, folego: 14 },
  Coronhada: { dur: 0.65, contato: 0.24, dist: 0.85, folego: 8 },
  Pisao: { dur: 1.05, contato: 0.55, dist: 0.42, folego: 10 },
  Abate: { dur: 1.5, contato: 0.85, dist: 0.46, folego: 6 },
};
const ENCAIXE = 0.18, DE_PE = /^(parado|vaga|investiga|segue|marcha|percebe|persegue|ergue|bote|cambaleia)$/, DISTRAIDO = /^(parado|vaga|investiga|segue|marcha)$/;

export class Golpe {
  // pedido: 'golpe' (empurra, pisa ou abate, conforme a situação) ou 'chute'
  static tentar(J, pedido) {
    const j = J.jog; if (J.golpe || J.cena || j.estado !== 'ok' || j.salto || j.acao) return false;
    const frente = k => Math.abs(angDiff(j.yaw, Math.atan2(k.x - j.x, k.z - j.z)));
    let alvo = null, nome = null, nota = 1e9;
    for (const k of J.zumbis.L) {
      const c = k.c; if (!c || k.est === 'morto') continue; let n = null, d = hyp(k.x - j.x, k.z - j.z);
      if (k.est === 'caido') { if (!c.solto || c.solto.t < 0.3) continue; d = Math.min(hyp(c.J[6] - j.x, c.J[8] - j.z), hyp(c.J[0] - j.x, c.J[2] - j.z)); if (d < 2.4) n = 'Pisao'; }
      else if (DE_PE.test(k.est) && !c.solto && d < 1.75 && frente(k) < 1.75) {
        const porTras = Math.abs(angDiff(k.yaw, Math.atan2(j.x - k.x, j.z - k.z))) > 2.0;
        n = pedido === 'chute' ? 'Chute' : j.agachado && porTras && DISTRAIDO.test(k.est) ? 'Abate' : j.mao && def(j.mao).t === 'arma' ? 'Coronhada' : 'Empurrao';
      }
      const s = d + frente(k) * 0.3; if (n && s < nota) { nota = s; alvo = k; nome = n; }
    }
    J.golpe = new Golpe(J, nome || (pedido === 'chute' ? 'Chute' : 'Empurrao'), alvo); return true;
  }
  constructor(J, nome, k) {
    const j = J.jog, G = GOLPES[nome]; Object.assign(this, { J, nome, k, G, t: 0, feito: false });
    this.cansado = j.folego < G.folego; j.folego = Math.max(0, j.folego - G.folego); this.vel = this.cansado ? 0.7 : 1;
    j.cancelar(); j.aBolsaVolta(); j.estado = 'golpe'; j.v = j.vx = j.vz = 0; j.agachado = false; j.levantada = false;
    this.de = { x: j.x, z: j.z, yaw: j.yaw };
    let ax = j.x, az = j.z, yaw = j.yaw;
    if (k) {
      const c = k.c, chao = nome === 'Pisao', tx = chao ? c.J[6] : k.x, tz = chao ? c.J[8] : k.z;
      yaw = Math.atan2(tx - j.x, tz - j.z); if (nome === 'Abate') yaw = k.yaw;
      ax = tx - Math.sin(yaw) * G.dist; az = tz - Math.cos(yaw) * G.dist;
      const q = { x: ax, z: az }; J.resolver(q, 0.24, j.c.y); ax = q.x; az = q.z;
      if (!chao) { k.est = 'golpe'; for (const h of c.mao) h.a = null; if (c.ges) c.parar(0.15); k.yaw0 = k.yaw; k.yaw1 = nome === 'Abate' ? yaw : yaw + PI; }
    }
    this.para = { x: ax, z: az, yaw };
    if (nome === 'Pisao' && k) k.t = Math.max(k.t, 2.5); // não levanta no meio
    this.chegando = 0; this.v = 0;
    if (hyp(ax - j.x, az - j.z) <= 0.1) this.comecar();
  }
  // vai até o ponto andando, com as pernas de verdade; só então o golpe começa (nada de deslizar)
  chegar(dt) {
    const J = this.J, j = J.jog, c = j.c, p = this.para, dx = p.x - j.x, dz = p.z - j.z, d = hyp(dx, dz); this.chegando += dt;
    const max = this.nome === 'Abate' ? 1.1 : 2.3; this.v = Math.min(max, this.v + 9 * dt, Math.max(0.7, d * 7));
    const passo = Math.min(d, this.v * dt), q = { x: j.x + (dx / (d || 1)) * passo, z: j.z + (dz / (d || 1)) * passo }; J.resolver(q, 0.24, c.y);
    j.vx = (q.x - j.x) / Math.max(dt, 1e-4); j.vz = (q.z - j.z) / Math.max(dt, 1e-4); j.v = hyp(j.vx, j.vz); j.x = q.x; j.z = q.z; j.yaw = moveAng(j.yaw, p.yaw, 10 * dt);
    const A = c.alvo; A.inc = A.incL = A.tor = A.cY = A.cP = 0; A.aga = this.nome === 'Abate' ? 0.42 : 0; for (const h of c.mao) { h.a = null; h.d = null; h.mundo = null; h.cur = 0.35; h.vel = 9; }
    if (this.k && this.k.est === 'golpe') this.k.yaw = moveAng(this.k.yaw, this.k.yaw1, 6 * dt);
    if (d - passo < 0.06 || this.chegando > 1.3) this.comecar();
  }
  comecar() {
    const J = this.J, j = J.jog, k = this.k, nome = this.nome; this.comecou = true; j.v = j.vx = j.vz = 0;
    this.de = { x: j.x, z: j.z, yaw: j.yaw }; if (k && k.est === 'golpe') k.yaw0 = k.yaw;
    this.clipes = !!k && temClipe(`Golpe_${nome}_Player`) && temClipe(`Golpe_${nome}_Zumbi`);
    if (this.clipes) {
      this.dur = j.c.tocar(`Golpe_${nome}_Player`, { ent: ENCAIXE, segura: true, ancora: this.para });
      k.c.tocar(`Golpe_${nome}_Zumbi`, { ent: ENCAIXE, segura: true, ancora: { x: k.x, z: k.z, yaw: k.yaw1 ?? k.yaw } });
    } else {
      this.dur = this.G.dur / this.vel;
      // o chute é captura de verdade (a mesma de arrombar porta), só mais rápida
      if (nome === 'Chute') j.c.tocar('Arrombar_ChuteDeNovo', { raiz: false, ini: 0.25, vel: 1.2 * this.vel, ent: 0.12 });
    }
    J.sons.tocar('jogEsforco', { v: 0.35 });
  }
  get contato() { return this.clipes ? this.dur * this.G.contato / this.G.dur : this.G.contato / this.vel; }
  atualizar(dt) {
    if (!this.comecou) return this.chegar(dt);
    const J = this.J, j = J.jog, c = j.c, k = this.k, nome = this.nome; this.t += dt;
    const e = smooth(0, ENCAIXE, this.t), u = sat(this.t / this.dur), tc = this.contato;
    j.x = lerp(this.de.x, this.para.x, e); j.z = lerp(this.de.z, this.para.z, e); j.yaw = this.de.yaw + angDiff(this.de.yaw, this.para.yaw) * e;
    if (k && k.est === 'golpe') k.yaw = k.yaw0 + angDiff(k.yaw0, k.yaw1) * e;
    if (!this.clipes) this.pose(u, tc);
    if (!this.feito && this.t >= tc) { this.feito = true; if (k && k.est !== 'morto') this.acertar(); }
    if (this.t >= this.dur) this.fim();
  }
  // pose calculada: mãos e pés vão até o ponto real do corpo do zumbi
  pose(u, tc) {
    const c = this.J.jog.c, k = this.k, A = c.alvo, H = c.mao, t = this.t, nome = this.nome, s = Math.sin(this.para.yaw), co = Math.cos(this.para.yaw);
    for (const h of H) { h.a = null; h.d = null; h.mundo = null; h.solta = 0; h.cur = 0.5; h.vel = 18; h.velM = 22; h.polo = [h === H[0] ? 0.4 : -0.4, -0.5, -1]; }
    A.inc = A.incL = A.aga = A.tor = A.cY = A.cP = 0; c.arma = null;
    const ida = smooth(tc - 0.14, tc, t), volta = 1 - smooth(tc + 0.12, this.dur, t);
    // os pés acompanham o encaixe (senão ficam para trás); no empurrão e na coronhada, o esquerdo avança
    if (nome !== 'Chute') { const j = this.J.jog, passo = nome === 'Abate' ? 0.14 : 0.2 * ida * volta; for (const p of c.pes) { const l = p.lado * 0.13, f = p.lado * passo; p.x = j.x + co * l + s * f; p.z = j.z - s * l + co * f; p.y = c.y; p.yaw = this.para.yaw + p.lado * 0.12; p.u = -1; p.solo = 1; p.pit = 0; } }
    // lado: +1 é a esquerda do jogador; frente: quanto adiante dele
    const ponto = (i, lado, frente, alto = 0) => k ? [k.c.J[i] + co * lado - s * frente, k.c.J[i + 1] + alto, k.c.J[i + 2] - s * lado - co * frente] : [c.x + s * 0.65 + co * lado, c.y + 1.3 + alto, c.z + co * 0.65 - s * lado];
    if (nome === 'Empurrao') {
      H[0].a = [0.18, 1.28, 0.16]; H[1].a = [-0.18, 1.28, 0.16];
      if (t > tc - 0.14 && volta > 0.3) { H[0].mundo = ponto(3, 0.15, 0.1 - 0.3 * smooth(tc, tc + 0.12, t)); H[1].mundo = ponto(3, -0.15, 0.1 - 0.3 * smooth(tc, tc + 0.12, t)); }
      A.inc = lerp(-0.12, 0.42, ida) * volta; A.aga = 0.18 * volta;
    } else if (nome === 'Coronhada') {
      A.tor = lerp(-0.6, 0.55, ida) * volta; A.inc = 0.25 * ida * volta; A.aga = 0.15 * volta;
      H[1].a = [-0.3, 1.35, -0.1]; H[0].a = [0.05, 1.25, 0.25];
      if (t > tc - 0.14 && volta > 0.3) H[1].mundo = ponto(6, -0.05, 0.12);
    } else if (nome === 'Pisao') {
      // sobe o pé e desce na cabeça
      const hx = k ? k.c.J[6] : c.x + s * 0.4, hz = k ? k.c.J[8] : c.z + co * 0.4, hy = (k ? k.c.J[7] : c.y) + 0.02;
      const sobe = smooth(0.05, tc - 0.16, t), desce = smooth(tc - 0.13, tc, t), sai = smooth(tc + 0.2, this.dur - 0.05, t), bx = c.x - co * 0.12, bz = c.z + s * 0.12;
      if (sai < 1) c.pisao = [lerp(lerp(bx, hx, sobe * 0.75 + desce * 0.25), bx, sai), lerp(lerp(lerp(c.y, c.y + 0.62, sobe), hy, desce), c.y, sai), lerp(lerp(bz, hz, sobe * 0.75 + desce * 0.25), bz, sai)];
      else c.pisao = null;
      A.inc = lerp(-0.05, 0.42, desce) * volta; A.aga = 0.3 * desce * volta; A.cP = 0.55 * volta;
      H[0].a = [0.42, 1.15, 0.1]; H[1].a = [-0.42, 1.15, 0.1];
    } else if (nome === 'Abate') {
      // uma mão trava o ombro, a outra vai à cabeça; torce, e os dois descem juntos
      const pega = smooth(0.1, 0.4, t), torce = smooth(tc - 0.1, tc, t);
      H[0].a = [0.1, 1.2, 0.25]; H[1].a = [-0.1, 1.4, 0.2];
      if (pega > 0.2 && t < tc + 0.25) { H[0].mundo = ponto(3, 0.12, 0.03, 0.05); H[1].mundo = ponto(6, lerp(-0.12, 0.1, torce), lerp(0.02, -0.08, torce), 0.02); }
      A.aga = (0.22 + 0.55 * smooth(tc, tc + 0.4, t)) * volta; A.inc = 0.3 * pega * volta; A.tor = lerp(0, 0.6, torce) * volta;
      if (k && k.est === 'golpe') { k.c.alvo.inc = -0.25 * pega; k.c.alvo.cY = 0.9 * torce; k.c.alvo.cP = -0.3 * pega; }
    }
  }
  acertar() {
    const J = this.J, k = this.k, c = k.c, nome = this.nome, s = Math.sin(this.para.yaw), co = Math.cos(this.para.yaw), forca = this.cansado ? 0.55 : 1;
    const i = nome === 'Pisao' || nome === 'Abate' ? 6 : 3, x = c.J[i], y = c.J[i + 1], z = c.J[i + 2];
    // paradinha no quadro do impacto e tranco na câmera
    J.paradinha = 0.07; J.sacudir(nome === 'Empurrao' ? 0.03 : 0.06); J.barulho(k.x, k.z, nome === 'Abate' ? 1.5 : 4);
    if (nome === 'Pisao' || nome === 'Abate') {
      J.sons.tocar('carne', { x, z, v: 1 }); J.sons.tocar('batida', { x, z, v: 0.5 });
      J.efeitos.sangue(x, y, z, s, co, nome === 'Pisao' ? 20 : 6, 0.6); if (nome === 'Pisao') J.efeitos.mancha(x, z, rnd.r(0.3, 0.45));
      k.morrer(s, co, nome === 'Abate' ? 0.25 : 0.4); return;
    }
    J.sons.tocar('batida', { x, z, v: 0.8 });
    const cai = rnd.chance(nome === 'Chute' ? 0.9 * forca : nome === 'Coronhada' ? 0.55 * forca : 0.3 * forca), f = (nome === 'Chute' ? 3.6 : nome === 'Coronhada' ? 2.4 : 2.8) * forca;
    if (nome === 'Coronhada') J.efeitos.sangue(c.J[6], c.J[7], c.J[8], s, co, 8, 0.5);
    if (cai) k.derrubar(s * f * 0.6, co * f * 0.6, { j: nome === 'Coronhada' ? 2 : 1, x: s * f, y: 0.5, z: co * f }, rnd.r(2.6, 4.2));
    else { k.cambalear(0.9, s * f, co * f); c.recuo = 1; c.tocar(k.T.leva, { raiz: false, cima: true, ent: 0.06, fim: 0.9, vel: 1.3 }); }
  }
  fim() {
    const J = this.J, j = J.jog, k = this.k;
    J.golpe = null; j.c.pisao = null; for (const h of j.c.mao) { h.mundo = null; h.velM = 0; } if (this.clipes) j.c.parar(0.2);
    if (k && k.c && k.est !== 'morto') { k.c.alvo.cY = k.c.alvo.cP = k.c.alvo.inc = 0; if (this.clipes) k.c.parar(0.2); if (k.est === 'golpe') { k.est = 'persegue'; k.memoria = 5; } }
    if (j.estado === 'golpe') { j.estado = 'ok'; j.tFolga = Math.max(j.tFolga, 0.15); }
  }
}
