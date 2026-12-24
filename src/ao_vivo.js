// Só para desenvolvimento: mostra em que pé está o jogo (docs/ao_vivo.json) e recarrega a página quando sai uma parte nova.
export function aoVivo() {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /semaviso/.test(location.search)) return;
  const d = document.createElement('div'); d.id = 'aovivo';
  d.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:7;font:13px/1.5 Bahnschrift,Segoe UI,sans-serif;color:#d8d4c8;background:#12130fcc;border-left:3px solid #b5532e;padding:8px 12px;max-width:360px;pointer-events:none';
  document.body.append(d); let v = null; const linha = (t, o = 1) => { const e = document.createElement('div'); e.textContent = t; e.style.opacity = o; d.append(e); };
  const ler = async () => {
    try {
      const j = await (await fetch('docs/ao_vivo.json?' + Date.now())).json(), nova = v !== null && j.v !== v;
      if (nova && !window.D?.rodando) return location.reload(); // no meio de uma partida só avisa
      d.textContent = ''; if (nova) return linha('Saiu uma parte nova. Salve e recarregue a página.'); v = j.v;
      if (j.fazendo) linha('Fazendo agora: ' + j.fazendo); if (j.estado) linha(j.estado); if (j.falta) linha('Falta: ' + j.falta, 0.7);
    } catch { d.textContent = 'Servidor parado. O projeto está em pausa.'; }
  }; ler(); setInterval(ler, 2500);
}
