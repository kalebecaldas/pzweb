// Página de teste dos zumbis (teste_zumbis.html). Não faz parte do jogo: monta só o necessário para eles viverem na cidade.
// ?q=0.3 muda a população, ?semloop não roda sozinho (os testes chamam T.passo).
import * as THREE from 'three';
import { criarRenderizador, criarMateriais, U } from './grafico.js'; import { gerarTexturas } from './texturas.js'; import { Ceu } from './ceu.js'; import { Pos, Visao } from './pos.js';
import { criarCidade, resolver, raio } from './cidade.js'; import { Multidao } from './multidao.js'; import { carregarGestos } from './gestos.js'; import { Portas, Cortes, Luzes, Soltos, Fluxo } from './mundo.js';
import { Efeitos } from './efeitos.js'; import { Sons } from './sons.js'; import { Jogador } from './jogador.js'; import { Zumbis } from './zumbis.js'; import { lerMapa } from './grafico.js'; import { criarItem } from './itens.js'; import { N } from './numeros.js'; import { hyp } from './util.js';

const el = id => document.getElementById(id), arg = new URLSearchParams(location.search), erros = [];
addEventListener('error', e => { erros.push(String(e.message)); }); addEventListener('unhandledrejection', e => { erros.push(String(e.reason)); el('info').textContent = 'Erro: ' + e.reason; });
const r = criarRenderizador(el('tela')); criarMateriais(await gerarTexturas(r, 512));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.5, 220), pos = new Pos(r);
const J = { scene, cam, semente: 12345, minDia: N.dia, cena: null, giro: 0.6, dist: 16, ceu: new Ceu(r, scene), vis: new Visao(r), sons: new Sons(), entrada: { mx: 0, mz: 0, alvo: { x: 0, y: 1.3, z: 0 }, firme: false }, energia: true };
J.ui = { pensar: t => { el('fala').textContent = t; J.fala = t; J.tFala = 3; }, renovar() {}, fecharInv() {}, abrirInv() {}, mapa() {}, cont: null };
J.M = criarCidade(scene, await (await fetch('recursos/mapa.json')).json()); J.vis.montar(J.M.seg, J.M.portas.length);
J.resolver = (q, R, y = 0) => resolver(J.M, q, R, y); J.gravarOpcoes = () => {}; J.contPerto = () => []; J.iluminado = (x, z) => J.M.luzes.some(l => l.on && l.rua && hyp(l.x - x, l.z - z) < 9) && J.ceu.noite > 0.45; J.naGrama = (x, z) => lerMapa(1, x, z) > 0.1;
J.portas = new Portas(J); J.cortes = new Cortes(J); J.luzes = new Luzes(J); J.efeitos = new Efeitos(J); J.soltos = new Soltos(J, false); J.fluxo = new Fluxo(J);
J.tremor = 0; J.sacudir = f => { J.tremor = Math.max(J.tremor, f); }; J.morreu = causa => { J.causa = causa; J.ui.pensar(causa); }; J.barulho = (x, z, R) => { J.ultimoBarulho = [x, z, R]; J.zumbis.ouvir(x, z, R); };
J.tiro = (p, dir, d) => { const m = raio(J.M, ...p, ...dir, 60).t, a = J.zumbis.acertar(p, dir, m); if (a) J.zumbis.impacto(a, dir, d, [0, 1, 2].map(k => p[k] + dir[k] * a.t)); return a; };
const buscar = n => fetch('recursos/' + n).then(q => q.arrayBuffer()); await carregarGestos(await buscar('gestos.bin')); const mul = new Multidao(scene); await mul.montar(buscar);
J.jog = new Jogador(J, +(arg.get('x') ?? -45), +(arg.get('z') ?? 45), 0); J.zumbis = new Zumbis(J); { const t = performance.now(); J.zumbis.povoar(+(arg.get('q') ?? 1), J.jog.x, J.jog.z); J.msPovoar = performance.now() - t; }
{ const j = J.jog; j.temColdre = true; j.coldre = criarItem('Pistola', { pente: criarItem('Pente_Pistola', { balas: 15 }), camara: true }); j.bolsos.push(criarItem('Pente_Pistola', { balas: 15 }), criarItem('Pente_Pistola', { balas: 15 }), criarItem('Bandagem')); }

const teclas = new Set(), rato = { x: 0, y: 0 }; const ray = new THREE.Raycaster(), chao = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.3), pt = new THREE.Vector3();
addEventListener('keydown', e => { if (e.repeat) return; teclas.add(e.code); if (e.code === 'KeyE') J.cena ? J.cena.apertar() : J.jog.usar(J.jog.acharAlvo(J.entrada)); if (e.code === 'ShiftLeft') J.jog.ritmo = (J.jog.ritmo + 1) % 3; if (e.code === 'KeyC') J.jog.agachado = !J.jog.agachado; if (e.code === 'Digit1') J.jog.sacar(1); if (e.code === 'KeyR') J.jog.recarregar(); if (/Space|Tab/.test(e.code)) e.preventDefault(); });
addEventListener('keyup', e => teclas.delete(e.code)); addEventListener('blur', () => teclas.clear()); addEventListener('mousemove', e => { rato.x = e.clientX / innerWidth * 2 - 1; rato.y = 1 - e.clientY / innerHeight * 2; if (e.buttons & 4) J.giro -= e.movementX * 0.005; });
addEventListener('mousedown', e => { J.sons.iniciar(); if (e.button === 0) J.jog.clique(); if (e.button === 1) e.preventDefault(); }); addEventListener('wheel', e => { J.dist = Math.max(6, Math.min(60, J.dist * (1 + Math.sign(e.deltaY) * 0.1))); });
const entrada = () => { const f = (teclas.has('KeyW') ? 1 : 0) - (teclas.has('KeyS') ? 1 : 0), l = (teclas.has('KeyD') ? 1 : 0) - (teclas.has('KeyA') ? 1 : 0), s = Math.sin(J.giro), c = Math.cos(J.giro), m = Math.hypot(f, l) || 1, e = J.entrada; e.mx = (-s * f + c * l) / m; e.mz = (-c * f - s * l) / m; e.firme = teclas.has('Space'); ray.setFromCamera(rato, cam); if (ray.ray.intersectPlane(chao, pt)) e.alvo = { x: pt.x, y: 1.3, z: pt.z }; };

// um passo do jogo, sem desenhar: a mesma ordem que o jogo deve usar
function passo(dt) { const j = J.jog; U.uTempo.value += dt; J.zumbis.empurrar(j, dt); j.atualizar(dt, J.entrada); J.portas.atualizar(dt); const t = performance.now(); J.zumbis.atualizar(dt); J.msZ = performance.now() - t; J.soltos.atualizar(dt, j.x, j.z); J.tremor *= Math.exp(-8 * dt); }
function desenhar(dt) {
  const w = innerWidth, h = innerHeight, j = J.jog; if (r.domElement.width !== w || r.domElement.height !== h) { r.setPixelRatio(1); r.setSize(w, h, false); } cam.aspect = w / h; cam.updateProjectionMatrix(); pos.tamanho(w, h); const i = J.inc ?? 0.95, c = Math.cos(i), f = J.foco || new THREE.Vector3(j.x, j.c.y + 0.9, j.z);
  cam.position.set(f.x + Math.sin(J.giro) * c * J.dist + (Math.random() - 0.5) * J.tremor * 4, f.y + Math.sin(i) * J.dist, f.z + Math.cos(J.giro) * c * J.dist); cam.lookAt(f); cam.updateMatrixWorld();
  J.cortes.atualizar(dt, j.x, j.z, cam.position.x, cam.position.z); J.ceu.atualizar(dt, J.minDia, f, !!J.cortes.dentro); J.luzes.atualizar(dt, j.x, j.z, J.ceu.noite, J.energia); J.M.veg.atualizar(f.x, f.z); J.M.grama.atualizar(f.x, f.z); J.efeitos.atualizar(dt, 1 - J.ceu.noite * 0.9, J.ceu.chuva, f);
  mul.comecar(); const o = mul.pedir(0, 0, j.par); if (o >= 0) mul.dados.set(j.buf, o); J.zumbis.desenhar(mul, cam.position.x, cam.position.y, cam.position.z); mul.terminar();
  const p = pos.u; p.exp.value = J.ceu.exposicao; p.nevC.value.copy(J.ceu.corNevoa); p.nevD.value = J.ceu.nevoa; p.jog.value.set(j.x, j.c.y, j.z); p.noite.value = J.ceu.noite; p.vC.value.set(j.x, j.z); r.info.reset(); pos.desenhar(scene, cam, J.vis.desenhar(j.x, j.z, j.x, j.z));
}
let t0 = performance.now(), fr = 0, tf = 0, fps = 0;
function quadro(t) { requestAnimationFrame(quadro); const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; if (dt <= 0) return; entrada(); passo(dt); desenhar(dt); fr++; tf += dt; if (tf > 0.5) { fps = fr / tf; fr = tf = 0; const j = J.jog, i = J.zumbis.info; el('info').textContent = `${fps.toFixed(0)} quadros por segundo\nZumbis: ${i.vivos} vivos, ${i.perto} perto, ${i.vistos} à vista, ${i.mortos} mortos\nVida: ${j.vida.toFixed(0)}   Estado: ${j.estado}\nFerimentos: ${Object.keys(j.fer).join(', ') || 'nenhum'}\nW A S D anda, Shift muda o ritmo, 1 saca, clique atira, E solta` + (erros.length ? '\nERRO: ' + erros.at(-1) : ''); if (J.tFala > 0 && (J.tFala -= 0.5) <= 0) el('fala').textContent = ''; } }
window.T = { J, passo, desenhar, mul, erros, THREE, N, hyp, get fps() { return fps; } }; if (!arg.has('semloop')) requestAnimationFrame(quadro); else { passo(1 / 60); desenhar(1 / 60); el('info').textContent = 'Pronto (parado, para testes)'; }
