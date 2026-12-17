// Fa girare il codice di un caso dentro un iframe isolato (sandbox): non può toccare il gioco né i dati salvati.
// Dentro l'iframe sono finti fetch (nessuna richiesta in rete), prompt, alert e localStorage: rispondono con i dati del caso.

// I controlli dei casi entrano nella pagina come codice, non con eval: una pagina protetta (per esempio un artefatto) può vietarlo
const CONTROLLI = (cfg) => { const metodo = (f) => (f ? `Object.values({${f}})[0]` : 'null');
  return `document.currentScript.remove(); window.__controlli = { server: ${cfg.server ? `(${cfg.server})` : 'null'}, esamina: ${metodo(cfg.esamina)}, verifica: ${metodo(cfg.verifica)}, rifinisci: ${metodo(cfg.rifinisci)}, punti: [${(cfg.punti || []).map((f) => `(${f})`).join(',\n')}] };`.replace(/<(?=\/script|!--)/gi, '\\x3c'); };
const HTML_ESECUTORE = (cfg) => `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action 'none'"><style>${cfg.codici ? '' : cfg.nudo ? `body{font:16px/1.5 "Avenir Next",system-ui,sans-serif}
${cfg.css || ''}` : `
body{font:16px/1.5 "Avenir Next",system-ui,sans-serif;margin:18px;color:#1b2733;background:#fff}
h1{font-size:22px;margin:0 0 4px}h2{font-size:18px}p{margin:0 0 10px;color:#4a5a69}
${cfg.css || 'ul{margin:0;padding-left:20px}'}`}
</style></head><body>${cfg.tipo === 'html' || cfg.codici ? '' : cfg.pagina || ''}<script>${CONTROLLI(cfg)}<\/script><script>
(() => {
  const controlli = window.__controlli, cfg = ${JSON.stringify(cfg).replace(/</g, '\\u003c')};
  document.currentScript.remove();
  const messaggi = [];
  const testo = (v) => { try { return typeof v === 'function' ? String(v) : typeof v === 'object' && v !== null && !(v instanceof Error) ? (v instanceof Promise ? 'Promise {<pending>}' : JSON.stringify(v)) : String(v); } catch { return String(v); } };
  const annota = (tipo) => (...a) => { if (messaggi.length < 100 || (tipo === 'errore' && messaggi.length < 110)) messaggi.push({ tipo, testo: a.map(testo).join(' ') }); };
  console.log = console.info = annota('log');
  console.error = console.warn = annota('errore');
  window.onerror = (m) => { annota('errore')(m); return true; };
  window.addEventListener('unhandledrejection', (e) => { annota('errore')('Uncaught (in promise) ' + e.reason); e.preventDefault(); });
  // finti: prompt, alert, localStorage
  const risposte = [...(cfg.risposte || [])];
  window.prompt = (d) => { const r = risposte.length ? risposte.shift() : null; annota('domanda')(d + ' → ' + (r === null ? '(Annulla)' : r)); return r; };
  window.alert = (t) => annota('domanda')('alert: ' + testo(t));
  const memoria = new Map(Object.entries(cfg.memoria || {}));
  Object.defineProperty(window, 'localStorage', { value: {
    getItem: (k) => (memoria.has(String(k)) ? memoria.get(String(k)) : null), setItem: (k, v) => { memoria.set(String(k), String(v)); },
    removeItem: (k) => { memoria.delete(String(k)); }, clear: () => memoria.clear() } });
  // finto: fetch
  const servi = cfg.server ? controlli.server : (u) => {
    const giusto = new URL(cfg.indirizzo); if (u.origin !== giusto.origin) return null;
    const trovato = u.pathname === giusto.pathname; return { status: trovato ? 200 : 404, corpo: trovato ? cfg.dati : {} }; };
  let inViaggio = 0;
  window.fetch = (indirizzo, opzioni = {}) => { inViaggio++; return new Promise((ok, no) => setTimeout(() => {
    inViaggio--;
    let u, r; try { u = new URL(indirizzo); r = servi(u, opzioni, cfg); } catch { r = null; }
    if (!r) return no(new TypeError('Failed to fetch'));
    ok(new Response(JSON.stringify(r.corpo), { status: r.status }));
  }, cfg.ritardo ?? 300)); };
  let giri = 0; window.__giro = () => { if (++giri > 50000) throw new Error('Ciclo infinito: il gioco lo ha fermato'); };
  const aggiungi = (codice) => { if (!codice) return; const s = document.createElement('script'); s.textContent = codice; document.body.append(s); s.remove(); };
  const foglio = (t) => { const s = document.createElement('style'); s.textContent = t; document.head.append(s); };
  if (cfg.codici) { // più file, come in un progetto vero: style.css e script.js contano solo se la pagina li collega
    const pulito = (n) => (n || '').startsWith('./') ? n.slice(2) : n, html = cfg.codici['index.html'];
    if (html === undefined) Object.values(cfg.eseguibili).forEach(aggiungi);
    else {
      const d = new DOMParser().parseFromString(html, 'text/html'), parte = (sel) => d.querySelectorAll(sel + ' script').forEach((s) => aggiungi(s.src || s.getAttribute('src') ? cfg.eseguibili[pulito(s.getAttribute('src'))] : s.textContent));
      d.querySelectorAll('link[rel=stylesheet], style').forEach((e) => foglio(e.matches('style') ? e.textContent : cfg.codici[pulito(e.getAttribute('href'))] || ''));
      const prima = [...d.querySelectorAll('head script[defer]')]; prima.forEach((s) => d.body.append(s)); parte('head');
      for (const a of d.body.attributes) document.body.setAttribute(a.name, a.value); document.body.innerHTML = d.body.innerHTML; document.title = d.title; aggiungi(cfg.prima); parte('body');
      document.body.querySelectorAll('script').forEach((s) => s.remove());
    }
  }
  if (cfg.tipo === 'html') document.body.innerHTML = cfg.codice;
  if (cfg.tipo === 'css') foglio(cfg.codice);
  if (cfg.tipo === 'js') { aggiungi(cfg.prima); aggiungi(cfg.eseguibile); aggiungi(cfg.dopo); }

  // Il browser può rallentare i timer: oltre al tempo minimo si aspetta che le richieste siano arrivate,
  // poi ancora un attimo perché i .then finiscano.
  const fra = (ms) => new Promise((r) => setTimeout(r, ms));
  const attendi = async () => { do { await fra(60); } while (inViaggio); await fra(60); };
  (async () => {
    for (let i = 0; cfg.larghezza && Math.abs(innerWidth - cfg.larghezza) > 1 && i < 60; i++) await fra(50); // il riquadro deve aver preso la sua misura
    for (let i = 0; cfg.misure && !innerWidth && i < 60; i++) await fra(50); // finché il browser non disegna il riquadro, le misure sono tutte a zero
    if (cfg.misure && !innerWidth) return parent.postMessage({ id: cfg.id, messaggi, problema: 'Il browser non ha disegnato la pagina. Tieni la finestra in vista e riprova: questa prova non conta.', dom: '', tecnico: true }, '*');
    await fra(cfg.attesa ?? 30); if (cfg.server || cfg.indirizzo) await attendi();
    const prove = { v: cfg.v || {}, codice: cfg.codice, codici: cfg.codici, memoria: (k) => localStorage.getItem(k), aspetta: fra,
      val: (n) => { window.__valore = undefined; aggiungi('try { window.__valore = (' + n + '); } catch {}'); return window.__valore; }, // il valore di una variabile scritta nel codice
      scrivi: (e, t) => { e.value = t; for (const n of ['input', 'change']) e.dispatchEvent(new Event(n, { bubbles: true })); },
      invia: (f) => { const e = new Event('submit', { bubbles: true, cancelable: true }); f.dispatchEvent(e); return e.defaultPrevented; }, // vero se la pagina non si ricarica
      larghezza: innerWidth, messaggi, righe: messaggi.filter((m) => m.tipo === 'log').map((m) => m.testo), attendi,
      q: (s) => document.querySelector(s), qq: (s) => [...document.querySelectorAll(s)], stile: (e) => getComputedStyle(e),
      box: (e) => { const r = e.getBoundingClientRect(), k = (n) => Math.round(n * 10) / 10; return { x: k(r.left), y: k(r.top), w: k(r.width), h: k(r.height), destra: k(r.right), fondo: k(r.bottom) }; } };
    const chiama = async (f) => (f ? await f(prove) : null);
    let esame = null, problema = null, guasto = null, punti = null;
    try { esame = await chiama(controlli.esamina); } catch (e) { esame = null; guasto = 'esamina: ' + e; }
    const dom = document.body.innerHTML;
    if (cfg.punti) { // le sfide: una risposta per ogni punto della richiesta
      punti = []; for (const f of controlli.punti) { let r; try { r = (await f(prove)) || null; } catch (e) { r = 'Il controllo non ci riesce: manca un pezzo, oppure ha un nome diverso da quello chiesto.'; guasto ||= 'punto ' + (punti.length + 1) + ': ' + e; } punti.push(r); }
      problema = punti.find((r) => r) || null; if (!problema) guasto = null;
    } else try { problema = await chiama(controlli.verifica); } catch (e) { guasto = 'verifica: ' + e; problema = 'La pagina non è più come dovrebbe: forse manca un elemento. Rimetti il codice di partenza e riprova.'; }
    try { await chiama(controlli.rifinisci); } catch { /* è solo un ritocco a ciò che si vede */ }
    parent.postMessage({ id: cfg.id, messaggi, problema, punti, esame, dom, guasto, altezza: document.documentElement.scrollHeight }, '*');
  })();
})();
<\/script></body></html>`;

let contaEsecuzioni = 0;

// Usa ogni volta un iframe nuovo: così il tasto Indietro del browser non torna alle esecuzioni precedenti.
// Restituisce una promessa con { messaggi, problema, esame, dom }
function esegui(vecchio, cfg) {
  const id = `esecuzione-${++contaEsecuzioni}`;
  const iframe = vecchio.cloneNode();
  return new Promise((risolvi) => {
    const fine = (esito) => { clearTimeout(limite); removeEventListener('message', ascolta); risolvi(esito); };
    const ascolta = (e) => { if (e.source === iframe.contentWindow && e.data && e.data.id === id) fine(e.data); };
    const limite = setTimeout(() => fine({ messaggi: [{ tipo: 'errore', testo: 'Il codice non ha finito in tempo: c\'è forse un ciclo infinito?' }], problema: 'La pagina non ha finito in tempo. Riprova: questa prova non conta.', dom: '', tecnico: true }), (cfg.attesa ?? 30) + (cfg.punti ? 20000 : 8000));
    addEventListener('message', ascolta);
    iframe.setAttribute('sandbox', 'allow-scripts allow-forms'); // i moduli fanno partire "submit", ma non spediscono niente: lo vieta form-action
    iframe.srcdoc = HTML_ESECUTORE({ id, misure: vecchio.offsetWidth > 0, ...cfg });
    vecchio.replaceWith(iframe);
  });
}

// Un ciclo infinito bloccherebbe tutta la scheda: dentro ogni for e while si aggiunge un contagiri (sulla stessa riga, così i numeri di riga non cambiano).
function conGuardia(codice) {
  let esito = '', da = 0; const cerca = /\b(?:for|while)\s*\(/g;
  for (let m; (m = cerca.exec(codice));) {
    let i = cerca.lastIndex, aperte = 1; while (i < codice.length && aperte) { if (codice[i] === '(') aperte++; if (codice[i] === ')') aperte--; i++; }
    const g = codice.slice(i).match(/^\s*\{/); if (aperte || !g) continue;
    esito += codice.slice(da, i + g[0].length) + ' __giro();'; da = cerca.lastIndex = i + g[0].length;
  }
  return esito + codice.slice(da);
}

// Un progetto ha più file: nei salvataggi sono un testo solo, in JSON
const pezzi = (caso, codice) => { const vuoti = Object.fromEntries(caso.parti.map(([n, t]) => [n, t])); try { const c = JSON.parse(codice); return Object.fromEntries(Object.keys(vuoti).map((n) => [n, typeof c[n] === 'string' ? c[n] : vuoti[n]])); } catch { return vuoti; } };

// Esegue il codice di un caso in una delle sue varianti (altri dati, altra larghezza, server lento…).
// I casi senza pagina (terminale, DNS, prompt) hanno "simula", una funzione che legge il testo scritto dallo studente.
function eseguiCaso(caso, codice, variante, iframe) {
  const codici = caso.parti && pezzi(caso, codice);
  if (caso.simula) {
    const r = caso.simula(codici || codice); if (caso.punti) { r.punti = caso.punti.map(([, f]) => f({ codice, codici, ...r }) || null); r.problema = r.punti.find((x) => x) || null; }
    if (r.html !== undefined) { const nuovo = iframe.cloneNode(); nuovo.setAttribute('sandbox', ''); nuovo.srcdoc = `<meta charset="utf-8"><body style="font:16px/1.5 system-ui,sans-serif;margin:18px">${r.html}`; iframe.replaceWith(nuovo); }
    return Promise.resolve({ problema: null, esame: null, dom: '', ...r });
  }
  const { tipo, pagina, css, indirizzo, dopo } = caso, { prima = caso.prima, ...altro } = variante;
  return esegui(iframe, { nudo: caso.nudo, tipo, pagina, css, indirizzo, dopo, prima, codice, eseguibile: tipo === 'js' && conGuardia(codice), risposte: caso.risposte, attesa: caso.attesa, ...altro, ...(caso.jsx && provaJsx(caso, codice, prima)),
    punti: caso.punti?.map(([, f]) => String(f)), codici, eseguibili: codici && Object.fromEntries(Object.entries(codici).filter(([n]) => n.endsWith('.js')).map(([n, t]) => [n, conGuardia(t)])),
    server: caso.server && String(caso.server), esamina: caso.esamina && String(caso.esamina), verifica: caso.verifica && String(caso.verifica),
    rifinisci: caso.rifinisci && String(caso.rifinisci) }); // rifinisci: ritocca la pagina dopo le prove (una foto vera al posto di un file che non c'è)
}
