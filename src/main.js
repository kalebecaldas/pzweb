// Ponto de partida: carrega a cidade e os corpos, monta o jogo e chama um quadro atrás do outro.
import * as THREE from 'three';
import { criarRenderizador, criarMateriais, U } from './grafico.js'; import { gerarTexturas } from './texturas.js'; import { Ceu } from './ceu.js'; import { Pos, Visao } from './pos.js';
import { criarCidade } from './cidade.js'; import { Multidao } from './multidao.js'; import { carregarGestos } from './gestos.js'; import { Jogo } from './jogo.js'; import { aoVivo } from './ao_vivo.js';

const tela = document.getElementById('tela'), carga = document.createElement('div'); carga.className = 'carregando'; document.body.append(carga);
const passo = async t => { carga.textContent = t; await new Promise(f => setTimeout(f, 30)); };
const buscar = async n => { const q = await fetch('recursos/' + n); if (!q.ok) throw new Error(`Faltou o arquivo recursos/${n}`); return q.arrayBuffer(); };

async function iniciar() {
  aoVivo(); await passo('Preparando as texturas'); const r = criarRenderizador(tela); r.setPixelRatio(1); criarMateriais(await gerarTexturas(r, 1024));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.5, 220), ceu = new Ceu(r, scene), pos = new Pos(r), vis = new Visao(r);
  await passo('Levantando Irvington'); const M = criarCidade(scene, JSON.parse(new TextDecoder().decode(await buscar('mapa.json')))); vis.montar(M.seg, M.portas.length);
  await passo('Trazendo as pessoas'); const mul = new Multidao(scene); await carregarGestos(await buscar('gestos.bin'));
  // clipes só deste computador (fora do Git); os de mesmo nome substituem os do projeto
  const local = await fetch('recursos/local/gestos.bin').catch(() => null); if (local?.ok) await carregarGestos(await local.arrayBuffer()); await mul.montar(buscar);
  await passo('Espalhando as coisas'); const J = window.D = new Jogo({ r, scene, cam, ceu, pos, vis, M, mul }, tela, document.getElementById('ui'));
  let t0 = performance.now(), quadros = 0, soma = 0;
  const quadro = t => { requestAnimationFrame(quadro); const real = (t - t0) / 1000, dt = Math.min(0.05, Math.max(0.001, real)); t0 = t; quadros++; soma += real; if (soma > 1) { J.fps = quadros / soma; quadros = soma = 0; } U.uTempo.value += dt; J.atualizar(dt); };
  for (let i = 0; i < 3; i++) J.cortes.atualizar(5, J.jog.x, J.jog.z, J.jog.x + 10, J.jog.z + 10); J.atualizar(0.016); J.fotografarItens(); carga.remove(); J.abrirTela('inicio'); requestAnimationFrame(quadro);
}
iniciar().catch(e => { console.error(e); carga.textContent = 'O jogo não abriu: ' + e.message; });
