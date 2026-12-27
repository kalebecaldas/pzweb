// Teclado e mouse. Traduz teclas em ordens para o jogador; nenhuma regra do jogo mora aqui.
import * as THREE from 'three';
import { N } from './numeros.js'; import { hyp } from './util.js'; import { ITENS, def } from './itens.js';

const GR = Math.PI / 180, MOVE = { KeyW: [0, 1], KeyS: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] };
const ehArma = i => !!i && ITENS[i.id].t === 'arma';

export class Entrada {
  constructor(J, tela) {
    this.J = J; this.t = new Set(); this.mx = this.mz = 0; this.firme = false; this.px = innerWidth / 2; this.py = innerHeight / 2; this.alvo = { x: 0, y: 0, z: 1 };
    this.tE = -1; this.meio = false; this.raio = new THREE.Raycaster(); this.v2 = new THREE.Vector2();
    addEventListener('keydown', e => this.desceu(e)); addEventListener('keyup', e => this.subiu(e));
    addEventListener('blur', () => { this.t.clear(); this.gatilho = false; this.tE = -1; this.meio = false; });
    addEventListener('pointermove', e => { if (this.meio) J.giro -= e.movementX * N.camera.arrastar * GR; this.px = e.clientX; this.py = e.clientY; });
    addEventListener('pointerup', e => { if (e.button === 1) this.meio = false; if (e.button === 0) this.gatilho = false; });
    tela.addEventListener('pointerdown', e => this.clicou(e)); tela.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
    addEventListener('contextmenu', e => e.preventDefault());
    tela.addEventListener('wheel', e => { e.preventDefault(); J.zoom(Math.sign(e.deltaY)); }, { passive: false });
  }

  desceu(e) {
    const J = this.J, j = J.jog, k = e.code;
    if (/^(Tab|Space|F9|F10|Arrow.*|Alt.*)$/.test(k) || (e.ctrlKey && /^Key[ADSCERQTFGVBXZM]$/.test(k))) e.preventDefault();
    if (e.repeat) return; this.t.add(k);
    if (k === 'F9' || k === 'F10') return J.verDev(k === 'F9' ? 'calorEl' : 'dev');
    if (k === 'Escape') return J.escape();
    if (k === 'Enter' && j.estado === 'morto') return location.reload();
    if (!J.rodando || j.estado === 'morto') return;
    if (k === 'KeyZ') { J.giroAlvo = (J.giroAlvo ?? J.giro) + N.camera.z * GR; return; }
    if (k === 'KeyE') {
      if (J.cena) return J.cena.apertar();
      if (j.segura && j.acao) { j.pararEncher = 1; return; }
      // com mochila, um toque usa e segurar puxa a bolsa; sem mochila, usa na hora
      if (j.mochila && j.estado === 'ok') this.tE = 0; else j.usar(J.alvoE); return;
    }
    if (k === 'KeyM') return J.ui.alternarMapa();
    if (j.estado !== 'ok') return;
    if (k === 'Tab') return J.ui.alternarInv();
    if (/^Shift/.test(k)) return this.trocarRitmo(j);
    if (/^Control/.test(k) || k === 'KeyC') { j.agachado = !j.agachado; if (j.agachado) j.ritmo = 0; return; }
    if (k === 'Space') { j.pular(this.mx, this.mz); return; }
    if (k === 'KeyF') return this.lanterna(j);
    if (k === 'KeyX') { j.umaMao = !j.umaMao; return; }
    if (j.salto || j.acao) return;
    if (k === 'KeyH') return j.golpear(); if (k === 'KeyJ') return j.golpear('chute');
    ({ KeyQ: () => j.guardarMao(), KeyG: () => j.largar(), KeyB: () => j.tirarMochila(), KeyV: () => j.vestirColdre(), Digit1: () => j.sacar(1), Digit2: () => j.sacar(2), Digit3: () => j.trocarLonga(), KeyR: () => j.recarregar(), KeyT: () => j.conferir() })[k]?.();
  }
  subiu(e) { this.t.delete(e.code); if (e.code === 'KeyE') { const t = this.tE; this.tE = -1; if (t >= 0 && this.J.rodando && !this.J.cena) this.J.jog.usar(this.J.alvoE); } }

  // andar, trote, corrida. Sem fôlego suficiente, a corrida é pulada
  trocarRitmo(j) {
    if (j.agachado) { j.ritmo = j.ritmo ? 0 : 1; return; }
    if (j.ritmo === 1 && j.folego < N.folego.precisa) { j.ritmo = 0; j.pensar('Preciso de fôlego para correr.'); return; }
    j.ritmo = (j.ritmo + 1) % 3;
  }
  lanterna(j) {
    const l = j.lanterna || [j.esq, j.mao].find(i => i && def(i).t === 'lanterna');
    if (!l) return j.pensar('Não tenho lanterna à mão.');
    if (l.carga <= 0) return j.pensar('A lanterna está sem pilha.');
    j.luz = !j.luz; this.J.sons.tocar('clique', { v: 0.2, t: 1.5 });
  }

  clicou(e) {
    const J = this.J, j = J.jog, ui = J.ui; this.px = e.clientX; this.py = e.clientY;
    if (e.button === 1) { this.meio = true; J.giroAlvo = null; return; }
    if (!J.rodando || j.estado !== 'ok') return;
    if (this.menuAberto && e.button === 0) return; // este clique só fechou o menu
    if (!ui.mapaEl.hidden) return;
    this.mirar();
    if (e.button === 0 && !ui.inv) { const erguida = j.levantada; j.clique(); this.gatilho = erguida; }
    else if (e.button === 2) { if (!ehArma(j.mao)) J.menuMundo(e.clientX, e.clientY); else if (j.levantada) j.baixar(); else j.clique(); }
  }

  // ponto do mundo debaixo do cursor. Com a arma erguida, mira no corpo do zumbi ou na altura do peito
  mirar() {
    const J = this.J, j = J.jog, a = this.alvo; this.v2.set(this.px / innerWidth * 2 - 1, 1 - this.py / innerHeight * 2); this.raio.setFromCamera(this.v2, J.cam);
    const o = this.raio.ray.origin, d = this.raio.ray.direction;
    if (j.levantada) { const r = J.seguro('zumbis', () => J.zumbis.acertar([o.x, o.y, o.z], [d.x, d.y, d.z], 90)); if (r && r.k.alfa > 0.3) { a.x = o.x + d.x * r.t; a.y = o.y + d.y * r.t; a.z = o.z + d.z * r.t; return; } }
    const y = j.c.y + (j.levantada ? 1.3 : 0.05); if (d.y > -0.02) return; const t = (y - o.y) / d.y; a.x = o.x + d.x * t; a.y = y; a.z = o.z + d.z * t;
  }

  atualizar(dt) {
    const J = this.J, T = this.t; let x = 0, z = 0;
    if (J.rodando) {
      const setas = (T.has('ArrowRight') ? 1 : 0) - (T.has('ArrowLeft') ? 1 : 0); if (setas) { J.giro += setas * N.camera.setas * GR * dt; J.giroAlvo = null; }
      for (const k in MOVE) if (T.has(k)) { x += MOVE[k][0]; z += MOVE[k][1]; }
      if (this.tE >= 0) { this.tE += dt; if (this.tE >= N.segurarE) { this.tE = -1; J.jog.segurouE(); } }
    }
    const l = hyp(x, z); if (l) { x /= l; z /= l; if (!J.ui.menuEl.hidden) J.ui.menuEl.hidden = true; }
    const c = Math.cos(J.giro), s = Math.sin(J.giro); this.mx = x * c - z * s; this.mz = -x * s - z * c; this.firme = T.has('Space'); this.menuAberto = !J.ui.menuEl.hidden; this.mirar();
  }
}
