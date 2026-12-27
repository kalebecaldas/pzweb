// O jogo inteiro num objeto (J): junta cidade, jogador, zumbis, telas, sons e efeitos. As regras de cada um ficam no arquivo de cada um.
import * as THREE from 'three';
import { N } from './numeros.js'; import { U, Q, QUALIDADES, lerMapa } from './grafico.js'; import { resolver, raio, cruza, temVisao } from './cidade.js';
import { Portas, Cortes, Luzes, Soltos, Fluxo, nomeCont } from './mundo.js'; import { Jogador } from './jogador.js'; import { Entrada } from './entrada.js';
import { Interface } from './interface.js'; import { Zumbis } from './zumbis.js'; import { Efeitos } from './efeitos.js'; import { Sons } from './sons.js';
import { criarItem, fotografar, definirUid, lerUid } from './itens.js'; import { RNG, clamp, damp, lerp, sat, hyp, rnd } from './util.js';

const SALVO = 'pzweb.jogo', OPCOES = 'pzweb.opcoes', CEL = 4;
const ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

export class Jogo {
  constructor({ r, scene, cam, ceu, pos, vis, M, mul }, tela, raizUi) {
    Object.assign(this, { r, scene, cam, ceu, pos, vis, M, mul }); this.semente = 1; this.rodando = false; this.giro = 0.6; this.giroAlvo = null; this.dist = this.distAlvo = 19; this.tranco = 0; this.cena = null; this.alvoE = null; this.fps = 0; this.rinfo = {}; this.erros = {}; this.foco = new THREE.Vector3();
    const op = ler(OPCOES) || {}; this.minDia = op.minDia ?? N.dia;
    this.sons = new Sons(); if (op.volume !== undefined) this.sons.volume(op.volume); if (QUALIDADES[op.qualidade]) this.qualidade(op.qualidade);
    this.luzes = new Luzes(this); this.efeitos = new Efeitos(this); this.fluxo = new Fluxo(this); this.zumbis = new Zumbis(this); this.portas = new Portas(this); this.cortes = new Cortes(this); this.soltos = new Soltos(this); this.indexarConteineres();
    const [x, z, yaw] = this.lugarInicial(); this.jog = new Jogador(this, x, z, yaw); this.jog.sobra = op.sobra || 'guardar'; this.sons.parede = (x, z) => !temVisao(M, this.jog.x, this.jog.z, x, z); this.ui = new Interface(this, raizUi); this.entrada = new Entrada(this, tela); this.lanterna = { cor: [1, 0.93, 0.78], forca: 16, r: 11, t: 1, d: 1 };
    this.foco.set(x, M.altura(x, z), z); ceu.trovao = a => this.sons.trovao(a);
  }

  // --- o que os outros arquivos chamam ---
  resolver(q, R, y = 0) { return resolver(this.M, q, R, y); }
  barulho(x, z, R) { this.seguro('zumbis', () => this.zumbis.ouvir(x, z, R)); }
  sacudir(q) { this.tranco = Math.min(0.12, this.tranco + q); }
  naGrama(x, z) { return lerMapa(1, x, z) > 0.12; }
  iluminado(x, z) { const noite = this.ceu.noite; return this.M.luzes.some(l => l.on && (!l.rua || noite > 0.45) && Math.abs(l.x - x) < l.r && hyp(l.x - x, l.z - z) < l.r * 0.6); }
  contPerto(x, z) { const L = [], i = Math.floor(x / CEL), j = Math.floor(z / CEL); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) L.push(...(this.gradeCont.get((i + a) * 1000 + j + b) || [])); for (const k of this.zumbis.mortos) if (k.cont && Math.abs(k.x - x) < 2 && Math.abs(k.z - z) < 2) L.push(k.cont); return L; }
  indexarConteineres() { this.gradeCont = new Map(); for (const c of this.M.conteineres) { const k = Math.floor(c.x / CEL) * 1000 + Math.floor(c.z / CEL); if (!this.gradeCont.has(k)) this.gradeCont.set(k, []); this.gradeCont.get(k).push(c); } }
  // a bala para na primeira coisa: parede, porta, chão ou zumbi
  tiro(p, dir, arma) {
    const M = this.M; let max = 90; const r = raio(M, p[0], p[1], p[2], dir[0], dir[1], dir[2], max); max = r.t; let porta = null;
    const x1 = p[0] + dir[0] * max, z1 = p[2] + dir[2] * max; for (const q of M.portasPerto(p[0], p[2], x1, z1)) { if (!cruza(p[0], p[2], x1, z1, q.x, q.z, q.tx, q.tz)) continue; const ex = q.tx - q.x, ez = q.tz - q.z, den = dir[0] * ez - dir[2] * ex; if (Math.abs(den) < 1e-6) continue; const t = ((q.x - p[0]) * ez - (q.z - p[2]) * ex) / den, y = p[1] + dir[1] * t; if (t > 0 && t < max && y < 2.5) { max = t; porta = q; } }
    if (dir[1] < 0) { const t = (M.altura(p[0], p[2]) - p[1]) / dir[1]; if (t < max) { max = t; porta = null; } }
    const z = this.seguro('zumbis', () => this.zumbis.acertar(p, dir, max)); if (z) { const q = [0, 1, 2].map(i => p[i] + dir[i] * z.t); this.seguro('zumbis', () => this.zumbis.impacto(z, dir, arma, q)); return z; }
    if (max < 89) { const q = [0, 1, 2].map(i => p[i] + dir[i] * max); this.seguro('efeitos', () => this.efeitos.poeira(q[0], q[1], q[2], -dir[0], -dir[2])); if (porta) porta.treme = 0.4; } return null;
  }
  morreu(causa) { if (this.acabou) return; this.acabou = 1; try { localStorage.removeItem(SALVO); } catch { /* sem armazenamento */ } const h = Math.round((this.ceu.dia - 1) * 24 + this.ceu.hora - this.horaIni), d = Math.floor(h / 24); setTimeout(() => this.abrirTela('morte', { causa, mortes: this.jog.mortes, dias: d >= 1 ? `${d} dia${d > 1 ? 's' : ''}` : h <= 1 ? 'uma hora' : `${h} horas` }), 3500); }
  // um erro de outra parte aparece uma vez no console e não derruba o quadro
  seguro(parte, f) { try { return f(); } catch (e) { const k = parte + e.message; if (!this.erros[k]) { this.erros[k] = e; console.error(`[${parte}]`, e); } } }

  // --- começo, pausa e gravação ---
  lugarInicial() {
    const M = this.M, r = new RNG(this.semente * 77 + 5), casas = M.predios.filter(p => /^Casa/.test(p.nome) && hyp(p.x, p.z) < 120);
    for (let k = 0; k < 200; k++) { const p = r.pick(casas), s = p.salas.find(q => /sala/.test(q.t)) || p.salas[0]; if (!s) continue; const c = p.W(r.r(s.x0 + 0.6, s.x1 - 0.6), r.r(s.z0 + 0.6, s.z1 - 0.6)), q = { x: c[0], z: c[1] }; resolver(M, q, 0.45, 0.3); if (hyp(q.x - c[0], q.z - c[1]) < 0.01) return [c[0], c[1], p.ang]; } return [0, 0, 0];
  }
  abrirTela(modo, ex) { document.body.classList.toggle('jogando', false); this.ui.abrirTela(modo, ex); }
  comecar() { this.ui.fecharTela(); this.sons.pausar(false); this.rodando = true; this.acabou = 0; document.body.classList.add('jogando'); this.sons.iniciar(); }
  novo() {
    this.semente = (Date.now() % 1e6) + 1; const [x, z, yaw] = this.lugarInicial(), j = this.jog; Object.assign(j, { x, z, yaw }); j.carregar({}); this.foco.set(x, this.M.altura(x, z), z); this.horaIni = this.ceu.hora;
    if (/[?&]teste/.test(location.search)) this.kitDeTeste(); if (!/[?&]semzumbis/.test(location.search)) this.seguro('zumbis', () => this.zumbis.povoar(Q.zumbis, x, z)); this.comecar(); j.pensar('Preciso achar comida, água e uma arma.');
  }
  // ?teste na página: põe no chão, em volta dele, o que serve para experimentar tudo
  kitDeTeste() { const j = this.jog, L = [criarItem('Pistola', { pente: criarItem('Pente_Pistola', { balas: 15 }), camara: true }), criarItem('Coldre'), criarItem('Mochila'), criarItem('Pente_Pistola', { balas: 4 }), criarItem('Caixa_9mm'), criarItem('Rifle', { pente: criarItem('Pente_Rifle', { balas: 30 }), camara: true }), criarItem('Bandagem'), criarItem('Marreta'), criarItem('Lanterna'), criarItem('Mochila_5'), criarItem('Mapa')]; const postos = []; for (let R = 1; R < 5 && postos.length < L.length; R += 0.6) for (let a = 0; a < 6.28; a += 0.7 / R) { const q = { x: j.x + Math.sin(a) * R, z: j.z + Math.cos(a) * R }, x = q.x, z = q.z; this.resolver(q, 0.22, j.c.y); if (hyp(q.x - x, q.z - z) < 0.01 && temVisao(this.M, j.x, j.z, x, z, 0.4) && !this.M.portasPerto(x, z).some(p => hyp(p.cx - x, p.cz - z) < 1.6)) postos.push([x, z]); }
    L.forEach((i, k) => { const q = postos[k]; if (q) this.soltos.por(i, q[0], this.M.altura(...q) + 0.01, q[1], k); }); }
  pausar(on) { if (on) { this.rodando = false; this.ui.fecharInv(); this.abrirTela('pausa'); this.sons.pausar(true); } else this.comecar(); }
  escape() { const u = this.ui; if (this.acabou) return; if (!this.rodando) { if (this.iniciado && !u.tela.hidden) this.pausar(false); return; } if (!u.fecharTopo()) this.pausar(true); }
  verDev(k) { const e = this.ui[k]; if (e) e.hidden = !e.hidden; }
  zoom(s) { this.distAlvo = clamp(this.distAlvo * (s > 0 ? 1.12 : 1 / 1.12), 9, 32); }
  qualidade(v) { Object.assign(Q, QUALIDADES[v]); const s = this.ceu.sol.shadow; if (s.mapSize.x !== Q.sombra) { s.mapSize.set(Q.sombra, Q.sombra); s.map?.dispose(); s.map = null; } }
  gravarOpcoes() { try { localStorage.setItem(OPCOES, JSON.stringify({ qualidade: Q.nome, volume: this.sons.vol, minDia: this.minDia, sobra: this.jog.sobra })); } catch { /* sem armazenamento */ } }
  temSalvo() { return !!ler(SALVO); }
  infoSalvo() { const k = ler(SALVO); if (!k) return null; const h = Math.floor(k.ceu[0]), m = Math.floor((k.ceu[0] - h) * 60); return { dia: k.ceu[1], relogio: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` }; }
  podeSalvar() { return this.jog.estado === 'ok' && !this.cena && !this.jog.salto; }
  salvar() {
    if (!this.podeSalvar()) return false; const M = this.M, c = {}, p = {}; M.conteineres.forEach((q, i) => { if (q.itens) c[i] = q.itens; }); M.portas.forEach((q, i) => { if (q.alvo || q.hp !== q.hp0 || q.solta || q.vista) p[i] = [q.alvo, q.hp, q.solta ? 1 : 0, q.trancada ? 1 : 0, q.vista ? 1 : 0]; });
    const k = { v: 1, semente: this.semente, uid: lerUid(), horaIni: this.horaIni, ceu: [this.ceu.hora, this.ceu.dia, this.ceu.nuvem, this.ceu.chuva], jog: this.jog.salvar(), soltos: this.soltos.L.map(s => [s.item, +s.x.toFixed(2), +(s.cai ? s.alvoY : s.y).toFixed(3), +s.z.toFixed(2), +s.ry.toFixed(2), s.fx, s.fz]), c, p, z: this.seguro('zumbis', () => this.zumbis.salvar()) };
    try { localStorage.setItem(SALVO, JSON.stringify(k)); return true; } catch (e) { console.warn('não salvou', e); return false; }
  }
  continuar() {
    const k = ler(SALVO); if (!k) return this.novo(); const M = this.M; this.semente = k.semente; this.horaIni = k.horaIni; [this.ceu.hora, this.ceu.dia, this.ceu.nuvem, this.ceu.chuva] = k.ceu; for (const i in k.c) M.conteineres[i].itens = k.c[i];
    for (const i in k.p) { const q = M.portas[i], [a, hp, solta, tr, vista] = k.p[i]; q.ab = q.alvo = a; q.hp = hp; q.solta = !!solta; q.trancada = !!tr; q.vista = vista; this.portas.girar(q); }
    for (const s of [...this.soltos.L]) this.soltos.tirar(s); for (const [i, x, y, z, ry, fx, fz] of k.soltos) this.soltos.por(i, x, y, z, ry, fx == null ? {} : { fx, fz }); definirUid(k.uid); this.jog.carregar(k.jog); this.foco.set(this.jog.x, M.altura(this.jog.x, this.jog.z), this.jog.z); if (k.z) this.seguro('zumbis', () => this.zumbis.carregar(k.z)); this.comecar();
  }
  fotografarItens() { this.ui.icones = fotografar(this.r, this.scene.environment); }

  // --- botão direito no mundo: o que está debaixo do cursor ---
  naTela(x, y, z) { const v = this._v ||= new THREE.Vector3(); v.set(x, y, z).project(this.cam); return hyp((v.x + 1) / 2 * innerWidth - this.entrada.px, (1 - v.y) / 2 * innerHeight - this.entrada.py); }
  menuMundo(px, py) {
    const j = this.jog, a = this.entrada.alvo; let b = 46, o = null; const ve = (d, t, q) => { if (d < b) { b = d; o = [t, q]; } };
    for (const s of this.soltos.L) if (s.mesh) ve(this.naTela(s.x, s.y + 0.05, s.z) - 6, 'item', s); for (const p of this.M.portasPerto(a.x - 2, a.z - 2, a.x + 2, a.z + 2)) ve(this.naTela((p.x + p.tx) / 2, j.c.y + 1.1, (p.z + p.tz) / 2), 'porta', p); for (const c of this.contPerto(a.x, a.z)) ve(this.naTela(c.x, c.y, c.z), 'cont', c);
    const A = []; let titulo = null; if (o?.[0] === 'item') return this.ui.menuItem(o[1].item, px, py); if (o?.[0] === 'porta') { const p = o[1]; titulo = 'Porta'; const ir = f => () => j.irE(p.cx + p.nx * (Math.sign((j.x - p.cx) * p.nx + (j.z - p.cz) * p.nz) || 1) * 0.75, p.cz + p.nz * (Math.sign((j.x - p.cx) * p.nx + (j.z - p.cz) * p.nz) || 1) * 0.75, f, 0.35); A.push([p.alvo > 0.5 ? 'Fechar' : 'Abrir', ir(() => j.usar({ t: 'porta', o: p })), p.solta ? 'a fechadura quebrou' : p.vista && p.trancada ? 'trancada' : null]); if (p.alvo < 0.5 && !p.solta) { A.push(['Chutar', () => j.arrombar(p, 'chute'), null]); A.push(['Bater com a marreta', () => j.arrombar(p, 'marreta'), j.mao?.id === 'Marreta' ? null : 'preciso dela na mão']); } } else if (o) { titulo = nomeCont(o[1]); A.push([o[1].tipo === 'corpo' ? 'Revistar' : 'Abrir', () => j.abrir(o[1]), null]); }
    if (!o) { const x = a.x, z = a.z; A.push(['Ir até aqui', () => j.irE(x, z, () => {}), null]); } this.ui.menu(A, px, py, titulo);
  }

  // --- a cada quadro ---
  atualizar(dt) {
    const j = this.jog, E = this.entrada, M = this.M; E.atualizar(dt);
    if (this.paradinha > 0) { this.paradinha -= dt; dt *= 0.12; } // impacto de golpe
    if (this.rodando) {
      this.seguro('zumbis', () => this.zumbis.empurrar(j, dt)); j.atualizar(dt, E); this.portas.atualizar(dt); this.seguro('zumbis', () => this.zumbis.atualizar(dt)); this.soltos.atualizar(dt, j.x, j.z);
      const a = this.alvoE = this.ui.inv || this.cena ? null : j.acharAlvo(E); if (a) a.y = a.t === 'porta' ? j.c.y + 1.3 : a.o.y + 0.22;
      const luz = j.luz && j.lanterna || j.luz && [j.esq, j.mao].find(i => i?.id === 'Lanterna'); const L = this.lanterna; if (luz) { const w = j.yaw + j.c.tor; L.x = j.x + Math.sin(w) * 2.6; L.z = j.z + Math.cos(w) * 2.6; L.y = j.c.y + 1.3; L.t = L.d = 1; if (!this.luzes.extra.includes(L)) this.luzes.extra.push(L); } else L.t = 0;
    } else if (!this.iniciado || !this.acabou) j.posar(dt);
    this.cortes.atualizar(dt, j.x, j.z, this.cam.position.x, this.cam.position.z); const dentro = !!this.cortes.dentro; this.luzes.atualizar(dt, j.x, j.z, this.ceu.noite, true); this.camera(dt, dentro);
    this.ceu.atualizar(this.rodando ? dt : dt * 0.001, this.minDia, this.foco, dentro); const dia = 1 - this.ceu.noite; this.seguro('efeitos', () => this.efeitos.atualizar(dt, lerp(0.1, 0.9, dia) * (dentro ? 0.6 : 1), this.ceu.chuva, this.foco)); M.veg.atualizar(j.x, j.z); M.grama.atualizar(j.x, j.z);
    this.seguro('sons', () => { this.sons.ouvir(j.x, j.z, this.giro); this.sons.ambiente(dt, { vento: U.uVento.value, chuva: this.ceu.chuva, noite: this.ceu.noite, dentro, cansaco: this.rodando ? 1 - j.folego / 100 : 0, vida: j.vida, tensao: this.rodando ? sat((this.zumbis.pressao || 0) / 3) : 0 }); });
    this.seguro('interface', () => this.ui.atualizar(dt, E)); this.desenhar(dt, dentro); this.iniciado ||= this.rodando;
  }
  camera(dt, dentro) {
    if (this.giroAlvo !== null) { this.giro = damp(this.giro, this.giroAlvo, 10, dt); if (Math.abs(this.giro - this.giroAlvo) < 0.002) { this.giro = this.giroAlvo; this.giroAlvo = null; } }
    const j = this.jog, a = this.entrada.alvo, q = this.rodando && j.estado === 'ok' ? (j.levantada ? 0.28 : 0.1) : 0; let ox = (a.x - j.x) * q, oz = (a.z - j.z) * q; const l = hyp(ox, oz), m = j.levantada ? 4 : 1.6; if (l > m) { ox *= m / l; oz *= m / l; } const f = this.foco; f.x = damp(f.x, j.x + ox, 7, dt); f.z = damp(f.z, j.z + oz, 7, dt); f.y = damp(f.y, this.M.altura(j.x, j.z), 6, dt);
    this.dist = damp(this.dist, this.distAlvo * (dentro ? 0.82 : 1), 5, dt); this.tranco = damp(this.tranco, 0, 9, dt); const t = this.tranco, inc = 0.97, c = Math.cos(inc) * this.dist, C = this.cam; C.position.set(f.x + Math.sin(this.giro) * c + rnd.r(-t, t), f.y + 0.9 + Math.sin(inc) * this.dist + rnd.r(-t, t), f.z + Math.cos(this.giro) * c + rnd.r(-t, t)); C.lookAt(f.x, f.y + 0.9, f.z); C.updateMatrixWorld();
  }
  desenhar(dt, dentro) {
    const { r, cam, scene, pos, ceu, mul, vis } = this, j = this.jog, w = innerWidth, h = innerHeight; if (r.domElement.width !== w || r.domElement.height !== h) r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); pos.tamanho(w, h);
    mul.comecar(); const o = mul.pedir(0, 0, j.par); if (o >= 0) mul.dados.set(j.buf, o); const C = cam.position; this.seguro('zumbis', () => this.zumbis.desenhar(mul, C.x, C.y, C.z)); mul.terminar();
    const p = pos.u, y = this.M.altura(j.x, j.z), a = j.c.yaw + j.c.tor + j.c.cY; U.uJog.value.set(j.x, y, j.z); U.uFuro.value = damp(U.uFuro.value, dentro ? 0 : 1, 6, dt); p.jog.value.set(j.x, y, j.z); p.olhar.value.set(Math.sin(a), Math.cos(a)); p.vC.value.set(j.x, j.z); p.exp.value = ceu.exposicao; p.nevC.value.copy(ceu.corNevoa); p.nevD.value = ceu.nevoa; p.noite.value = ceu.noite; p.dentro.value = damp(p.dentro.value, dentro ? 1 : 0, 5, dt);
    const apaga = j.estado === 'desmaio' ? 0.93 : 0; p.dor.value = damp(p.dor.value, sat(j.dor), 6, dt); p.fraco.value = damp(p.fraco.value, sat((N.vida.ferido - j.vida) / N.vida.ferido), 2, dt); p.apagar.value = damp(p.apagar.value, apaga, 2, dt); r.info.reset(); const v = vis.desenhar(j.x, j.z, j.x, j.z); pos.desenhar(scene, cam, v); this.rinfo = { ...r.info.render };
  }
}
