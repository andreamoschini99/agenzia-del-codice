// La schermata di caricamento: una città al buio, e le finestre si accendono man mano che il gioco è pronto.
// Sta subito dopo <body>, così si vede prima di tutto il resto. splash.passo(quanto, testo): a che punto siamo, da 0 a 100. splash.via(): si entra.
const splash = (() => {
  const box = document.getElementById('splash'), barra = document.getElementById('splash-barra'), testo = document.getElementById('splash-testo'), nato = performance.now();
  let gia = false; try { gia = !!sessionStorage.getItem('agenzia-del-codice:visto'); sessionStorage.setItem('agenzia-del-codice:visto', '1'); } catch { /* senza memoria: la si vede intera ogni volta */ }
  const MINIMO = gia ? 500 : 2600; // la prima volta c'è il tempo di guardarla; chi torna entra appena è pronto
  let punto = 0, fretta = null, finita = false;

  // Palazzi e finestre. Il caso ha un seme fisso: la città è sempre la stessa
  let seme = 41; const caso = () => { seme = (seme * 16807) % 2147483647; return seme / 2147483647; };
  let palazzi = '', finestre = '';
  for (let x = -10; x < 1200;) {
    const w = 62 + Math.round(caso() * 58), h = 70 + Math.round(caso() * 170), y = 320 - h; palazzi += `<path d="M${x} 320V${y}${caso() < .4 ? `l${w / 2} -22l${w / 2} 22` : `h${w * .3}v-9h${w * .25}v9H${x + w}`}V320z"/>`;
    for (let a = x + 11; a < x + w - 16; a += 18) for (let b = y + 14; b < 300; b += 24) if (caso() < .62) finestre += `<rect x="${a}" y="${b}" width="8" height="12" data-k="${Math.round(4 + caso() * 94)}" style="transition-delay:${(a * 7 + b * 13) % 11 / 10}s"/>`;
    x += w + 3;
  }
  document.getElementById('splash-citta').innerHTML = `<g class="case">${palazzi}</g><g class="luci">${finestre}</g>`;
  const luci = [...box.querySelectorAll('.luci rect')];

  function passo(quanto, cosa) {
    if (finita) return; punto = Math.max(punto, quanto); barra.style.transform = `scaleX(${punto / 100})`; box.querySelector('[role=progressbar]').setAttribute('aria-valuenow', Math.round(punto));
    if (cosa) testo.textContent = cosa; for (const l of luci) if (l.dataset.k <= punto) l.classList.add('accesa');
  }
  const carica = (e) => { if (e.target.tagName === 'SCRIPT') passo(punto + (50 - punto) * .09); };
  document.addEventListener('load', carica, true); // ogni file del gioco che arriva
  // Il disegno della città occupa tutto il browser: prima di cominciare si lascia il tempo di mostrare a che punto siamo
  const respiro = () => new Promise((r) => { const t = setTimeout(r, 150); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); r(); })); });
  const pausa = (ms) => new Promise((r) => { const t = setTimeout(r, ms); fretta = () => { clearTimeout(t); r(); }; });
  async function via() {
    if (finita) return; passo(100, 'Tocca a te.'); await pausa(Math.max(350, MINIMO - (performance.now() - nato))); togli();
  }
  function togli() {
    if (finita) return; finita = true; document.removeEventListener('load', carica, true); clearTimeout(scorta); const i = document.getElementById('inizio'); if (i) i.inert = false;
    box.classList.add('via'); box.inert = true; setTimeout(() => box.remove(), 900); i?.querySelector('.primario')?.focus({ preventScroll: true });
  }
  const scorta = setTimeout(togli, 30000); // se qualcosa si blocca, non si resta chiusi qui
  box.addEventListener('click', () => fretta?.()); addEventListener('keydown', (e) => { if (!finita && ['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); fretta?.(); } });
  addEventListener('error', (e) => { if (e instanceof ErrorEvent) togli(); });
  passo(3);
  return { passo, respiro, via, togli };
})();
