// O mapa de papel: desenha as ruas, os trilhos e os prédios de recursos/mapa.json, o mesmo arquivo que monta a cidade.
const MEIO_MAPA = 200, TAM = 2000, MARGEM = 90, K = (TAM - MARGEM * 2) / (MEIO_MAPA * 2);
export const paraMapa = v => MARGEM + (v + MEIO_MAPA) * K, doMapa = p => (p - MARGEM) / K - MEIO_MAPA;
const COR = { papel: '#d9cfae', borda: '#6d6248', beira: '#a89a74', rua: '#f3ecd6', principal: '#e6c98a', casa: '#a89c7c', loja: '#8a6f4e', publico: '#8c3b2c', tinta: '#2e2718', claro: '#f6efdc', lapis: '#b3261c' };
const FONTE = 'Roboto Condensed,Bahnschrift,"Arial Narrow",sans-serif';
let pedido = null;
export function carregarMapa() { return pedido ||= fetch(new URL('../recursos/mapa.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('mapa.json ' + r.status); return r.json(); }).catch(e => { pedido = null; throw e; }); }

// Centro do prédio. O ponto dos dados é o meio da fachada, e ele cresce para o fundo. Giro horário; 0 olha para o norte.
export function centroPredio([, , , x, z, giro, , fundo]) { const g = giro * Math.PI / 180; return [x - Math.sin(g) * fundo / 2, z + Math.cos(g) * fundo / 2]; }

// maior trecho reto de cada rua que cai dentro da folha: é onde vai o nome
function trechos(ruas) {
  const por = new Map();
  for (const r of ruas) if (r.n) for (let i = 0; i + 1 < r.p.length; i++) {
    const [a, b] = [r.p[i], r.p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L)); let t0 = -1, t1 = -1;
    for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n; if (Math.abs(x) < MEIO_MAPA - 4 && Math.abs(z) < MEIO_MAPA - 4) { if (t0 < 0) t0 = k / n; t1 = k / n; } }
    if (t0 < 0) continue; const m = (t0 + t1) / 2; if (!por.has(r.n)) por.set(r.n, []);
    por.get(r.n).push({ n: r.n, L: L * (t1 - t0), x: a[0] + (b[0] - a[0]) * m, z: a[1] + (b[1] - a[1]) * m, a: Math.atan2(b[1] - a[1], b[0] - a[0]) });
  }
  return [...por.values()].flatMap(v => { v.sort((p, q) => q.L - p.L); return v.filter((t, i) => i === 0 || t.L > 95); });
}

// nomes: { id do prédio: nome da loja }, quando a cidade já estiver montada
export function desenharMapa(d, nomes = {}) {
  const c = document.createElement('canvas'); c.width = c.height = TAM; const x = c.getContext('2d'), P = paraMapa;
  x.fillStyle = COR.papel; x.fillRect(0, 0, TAM, TAM); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(96,74,40,${rnd() * 0.035})`; x.beginPath(); x.arc(rnd() * TAM, rnd() * TAM, rnd() * 60, 0, 7); x.fill(); }
  x.save(); x.beginPath(); x.rect(MARGEM, MARGEM, TAM - MARGEM * 2, TAM - MARGEM * 2); x.clip(); x.lineJoin = 'round'; x.lineCap = 'round';
  const linha = p => { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(P(q[0]), P(q[1])) : x.moveTo(P(q[0]), P(q[1]))); x.stroke(); };
  for (const T of d.trilhos) { x.strokeStyle = COR.tinta; x.lineWidth = 3; linha(T); x.lineWidth = 12; x.lineCap = 'butt'; x.setLineDash([3, 13]); linha(T); x.setLineDash([]); x.lineCap = 'round'; }
  const ordem = { acesso: 0, rua: 1, principal: 2, rodovia: 3 }, R = [...d.ruas].sort((a, b) => (ordem[a.c] ?? 1) - (ordem[b.c] ?? 1));
  for (const r of R) { x.strokeStyle = COR.beira; x.lineWidth = r.w * K + 7; linha(r.p); } for (const r of R) { x.strokeStyle = r.c === 'principal' || r.c === 'rodovia' ? COR.principal : COR.rua; x.lineWidth = r.w * K; linha(r.p); }
  for (const p of d.predios) { const [, modelo, nome, px, pz, giro, w, f] = p; x.save(); x.translate(P(px), P(pz)); x.rotate(giro * Math.PI / 180); x.fillStyle = nome ? COR.publico : modelo === 'Loja' ? COR.loja : COR.casa; x.fillRect(-w / 2 * K, 0, w * K, f * K); x.strokeStyle = 'rgba(46,39,24,.55)'; x.lineWidth = 2; x.strokeRect(-w / 2 * K, 0, w * K, f * K); x.restore(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = COR.tinta;
  for (const t of trechos(d.ruas)) { let a = t.a; if (a > Math.PI / 2 - 0.01) a -= Math.PI; if (a < -Math.PI / 2 - 0.01) a += Math.PI; x.font = `700 25px ${FONTE}`; x.save(); x.translate(P(t.x), P(t.z)); x.rotate(a); x.fillText(t.n, 0, 2); x.restore(); }
  for (const p of d.predios) { const nome = p[2] || nomes[p[0]]; if (!nome) continue; const [cx, cz] = centroPredio(p), pal = nome.split(' '), L = p[2] ? [nome] : pal.length > 1 ? [pal.slice(0, Math.ceil(pal.length / 2)).join(' '), pal.slice(Math.ceil(pal.length / 2)).join(' ')] : pal, g = p[5] * Math.PI / 180, cabe = (Math.abs(p[6] * Math.cos(g)) > Math.abs(p[7] * Math.sin(g)) ? p[6] : p[7]) * K * 0.9; let h = p[2] ? 27 : 21; const larg = () => { x.font = `700 ${h}px ${FONTE}`; return Math.max(...L.map(l => x.measureText(l).width)); }; while (h > 12 && larg() > cabe) h--; x.fillStyle = COR.claro; L.forEach((l, i) => x.fillText(l, P(cx), P(cz) + (i - (L.length - 1) / 2) * h * 1.05)); }
  x.restore();
  // dobras do papel
  for (const f of [1 / 3, 2 / 3]) for (const v of [0, 1]) { const q = TAM * f, g = v ? x.createLinearGradient(0, q - 16, 0, q + 16) : x.createLinearGradient(q - 16, 0, q + 16, 0); g.addColorStop(0, 'rgba(70,52,24,0)'); g.addColorStop(0.48, 'rgba(70,52,24,.20)'); g.addColorStop(0.52, 'rgba(255,250,230,.34)'); g.addColorStop(1, 'rgba(255,250,230,0)'); x.fillStyle = g; v ? x.fillRect(0, q - 16, TAM, 32) : x.fillRect(q - 16, 0, 32, TAM); }
  x.strokeStyle = COR.borda; x.lineWidth = 4; x.strokeRect(MARGEM, MARGEM, TAM - MARGEM * 2, TAM - MARGEM * 2);
  x.fillStyle = COR.tinta; x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.font = `700 46px ${FONTE}`; x.fillText('Irvington, Kentucky', MARGEM, 62);
  x.textAlign = 'right'; x.font = `400 24px ${FONTE}`; x.fillText('© OpenStreetMap contributors, ODbL', TAM - MARGEM, TAM - 36);
  const n = [TAM - MARGEM - 18, 48]; x.beginPath(); x.moveTo(n[0], n[1] - 32); x.lineTo(n[0] + 13, n[1] + 22); x.lineTo(n[0], n[1] + 11); x.lineTo(n[0] - 13, n[1] + 22); x.fill(); x.font = `700 34px ${FONTE}`; x.fillText('N', n[0] - 26, 62);
  const b = 50 * K; for (let i = 0; i < 2; i++) { x.fillStyle = i ? COR.papel : COR.tinta; x.fillRect(MARGEM + i * b, TAM - 56, b, 12); x.strokeStyle = COR.tinta; x.lineWidth = 2; x.strokeRect(MARGEM + i * b, TAM - 56, b, 12); } x.fillStyle = COR.tinta; x.textAlign = 'left'; x.font = `700 24px ${FONTE}`; x.fillText('100 metros', MARGEM + b * 2 + 16, TAM - 40); return c;
}
// marca de lápis do jogador
export function desenharMarcas(x, marcas) { x.strokeStyle = COR.lapis; x.lineWidth = 7; x.lineCap = 'round'; for (const [a, b] of marcas) { const p = paraMapa(a), q = paraMapa(b); x.beginPath(); x.moveTo(p - 17, q - 15); x.lineTo(p + 16, q + 18); x.moveTo(p + 18, q - 17); x.lineTo(p - 15, q + 16); x.stroke(); } }
