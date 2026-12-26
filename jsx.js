// Un React in miniatura per i casi dal capitolo 33 in poi. Il browser non capisce il JSX: traduciJsx fa la parte di Vite, REACT_FINTO quella di React.
// Copre solo quello che spiega il manuale: componenti in un file, import ed export default, graffe, attributi, Fragment, commenti (capitolo 33);
// liste con map e key, file di dati importati, props, children, && e ternario (capitolo 34); eventi e useState (capitolo 35). I messaggi d'errore sono quelli di React 19. Nei casi: jsx: true, con file, e se serve prima/filePrima (un altro file .jsx).
function traduciJsx(testo, file) {
  const nome = file.split('/').pop().replace(/\.jsx?$/, ''), J = JSON.stringify, guasto = (m) => { throw new Error(m); };
  let i = 0; const t = testo;
  const salta = () => { for (;;) { const m = /^(\s+|\/\*[\s\S]*?\*\/|\/\/[^\n]*)/.exec(t.slice(i)); if (!m) return; i += m[0].length; } };
  // JavaScript fino alla parentesi che chiude (o alla fine del file), con il JSX che incontra già tradotto
  const codice = (fine) => {
    let o = '', aperte = 0;
    while (i < t.length) {
      const c = t[i], due = t.slice(i, i + 2);
      if (!aperte && c === fine) return o;
      if (due === '//' || due === '/*') { const f = due === '//' ? t.indexOf('\n', i) : t.indexOf('*/', i) + 2; const e = f < 2 ? t.length : f; o += t.slice(i, e).replace(/[^\n]/g, ' '); i = e; continue; }
      if (c === '\'' || c === '"') { const m = /^(['"])(?:\\.|(?!\1)[^\\\n])*\1/.exec(t.slice(i)); if (!m) guasto('Unterminated string'); o += m[0]; i += m[0].length; continue; }
      if (c === '`') { o += c; i++; while (i < t.length && t[i] !== '`') { if (t[i] === '\\') { o += t.slice(i, i + 2); i += 2; } else if (t.startsWith('${', i)) { i += 2; o += '${' + codice('}') + '}'; i++; } else o += t[i++]; } o += '`'; i++; continue; }
      if (c === '<' && /^<([A-Za-z]|>)/.test(t.slice(i)) && /(^|[(=?:&|{[,;>]|\breturn)\s*$/.test(o)) {
        const inizio = i; o += elemento(); const dopo = i; salta(); if (/^<[A-Za-z>]/.test(t.slice(i))) guasto('Adjacent JSX elements must be wrapped in an enclosing tag.'); o += '\n'.repeat(t.slice(inizio, dopo).split('\n').length - 1); i = dopo; continue; }
      if ('({['.includes(c)) aperte++; if (')}]'.includes(c)) aperte--;
      o += c; i++;
    }
    if (fine) guasto('Unexpected token: manca una parentesi graffa che chiude'); return o;
  };
  const elemento = () => {
    i++; const tag = /^[\w.]*/.exec(t.slice(i))[0]; i += tag.length; const attributi = [];
    for (;;) {
      salta(); if (t.startsWith('/>', i)) { i += 2; return scrivi(tag, attributi, []); } if (t[i] === '>') { i++; break; }
      const m = /^[\w-]+/.exec(t.slice(i)); if (!m) guasto('Unexpected token'); i += m[0].length; salta();
      if (t[i] !== '=') { attributi.push(J(m[0]) + ':true'); continue; } i++; salta();
      const s = /^("[^"]*"|'[^']*')/.exec(t.slice(i)); if (s) { attributi.push(J(m[0]) + ':' + J(s[0].slice(1, -1))); i += s[0].length; } else if (t[i] === '{') { i++; attributi.push(J(m[0]) + ':(' + codice('}') + ')'); i++; } else guasto('JSX value should be either an expression or a quoted JSX text');
    }
    const figli = [];
    for (;;) {
      const f = /^[^<{]*/.exec(t.slice(i))[0]; i += f.length; // il testo: gli a capo e i rientri non contano
      const righe = f.split('\n').map((r, k, a) => (k ? r.trimStart() : r)).map((r, k, a) => (k < a.length - 1 ? r.trimEnd() : r)).filter(Boolean).join(' '); if (righe) figli.push(J(righe.replace(/&nbsp;/g, ' ').replace(/&euro;/g, '€').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')));
      if (i >= t.length) guasto(`Expected corresponding JSX closing tag for '${tag}'`);
      if (t[i] === '{') { i++; const e = codice('}'); i++; if (e.trim()) figli.push(e); continue; }
      if (t.startsWith('</', i)) { const m = /^<\/\s*([\w.]*)\s*>/.exec(t.slice(i)); if (!m || m[1] !== tag) guasto(`Expected corresponding JSX closing tag for '${tag}'`); i += m[0].length; return scrivi(tag, attributi, figli); }
      if (t.startsWith('<!--', i)) guasto('Unexpected token: i commenti HTML non esistono nel JSX');
      figli.push(elemento());
    }
  };
  const scrivi = (tag, attributi, figli) => `__h(${tag === '' ? 'null' : /^[A-Z]|\./.test(tag) ? tag : J(tag)}, {${attributi.join(',')}}, ${figli.map((f) => `(${f})`).join(', ') || 'null'})`;
  let js = codice();
  if (/^[ \t]*import\s[^'"\n]*\bfrom\s+[^'"\s]/m.test(js)) guasto('Unexpected token: il nome del pacchetto va tra apici');
  js = js.replace(/^([ \t]*)import\s+(?:([\w$]+)\s*,?\s*)?(\{[^}]*\})?\s*from\s*(['"])react\4;?/gm, (_, r, n, g) => r + (n ? `const ${n} = __react; ` : '') + (g ? `const ${g.replace(/\bas\b/g, ':')} = __react;` : ''))
    .replace(/^([ \t]*)import\s+(?:([\w$]+)|\{[^}]*\})?\s*(?:from\s*)?(['"])([^'"]+)\3;?/gm, (_, r, n, v, da) => (!n ? '' : `${r}const ${n} = __importa(${J(da)}, ${J(file)});`))
    .replace(/export\s+default\s+(async\s+)?function\s+([\w$]+)/, (_, a, n) => `__moduli[${J(nome)}] = ${n}; function ${n}`).replace(/export\s+default\s+/, `__moduli[${J(nome)}] = `).replace(/^\s*export\s+(?=const|let|function)/gm, '');
  return `(() => { __moduli[${J(nome)}] = null; ${js}\n})();`;
}
// Se la traduzione non riesce, fa quello che fa Vite: il riquadro rosso sopra la pagina
const conVite = (testo, file) => { try { return traduciJsx(testo, file); } catch (e) { return `__vite(${JSON.stringify(e.message)}, ${JSON.stringify(file)});`; } };
const REACT_FINTO = `const __moduli = {}; let __rosso = false;
function __vite(m, f) { __rosso = true; console.error('[vite] ' + f + ': ' + m); const d = document.createElement('div'); d.id = 'vite'; d.style.cssText = 'border-top:6px solid #ff5555;background:#181818;color:#ff8080;font:14px/1.5 monospace;padding:14px;white-space:pre-wrap'; d.textContent = f + '\\n' + m; document.body.prepend(d); }
function __importa(da, chi) { const n = da.split('/').pop().replace(/\\.jsx?$/, ''), m0 = __moduli[n]; if (m0 !== undefined && m0 !== null && typeof m0 !== 'function') return m0; /* un file di dati: l'array o l'oggetto esportato */ const w = function (...a) { const m = __moduli[n]; if (m === undefined) throw new Error('Failed to resolve import "' + da + '" from "' + chi + '"'); if (m === null) throw new SyntaxError("The requested module '" + da + "' does not provide an export named 'default'"); return m(...a); }; Object.defineProperty(w, 'name', { value: n }); return w; }
const __pila = []; const __detti = new Set(), __avvisa = (m) => { if (!__detti.has(m)) { __detti.add(m); console.error(m); } };
// Un array dentro il JSX (per esempio il risultato di map): ogni elemento vuole una key, diversa dai suoi fratelli
function __lista(a, chi) { const viste = new Set(); let manca = false;
  for (const x of a) { if (!x || typeof x !== 'object' || Array.isArray(x)) continue; const k = x.__chiave; if (k === undefined || k === null) manca = true; else if (viste.has(String(k))) __avvisa('Encountered two children with the same key, \`' + k + '\`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted \u2014 the behavior is unsupported and could change in a future version.'); else viste.add(String(k)); }
  if (manca) __avvisa('Each child in a list should have a unique "key" prop.\\n\\nCheck the render method of \`' + (chi || 'App') + '\`. See https://react.dev/link/warning-keys for more information.'); }
// Ogni componente disegnato è un'istanza, riconosciuta dal suo posto nell'albero (o dalla key): lì vivono i suoi stati
const __istanze = new Map(), __sporche = new Set(); let __chi = null, __visti = new Set(), __prevista = false, __fila = 0;
function __usaStato(iniziale) {
  const io = __chi; if (!io) throw new Error('Invalid hook call. Hooks can only be called inside of the body of a function component.');
  const i = io.conta++; if (i >= io.stati.length) { if (io.fatta) { __avvisa('React has detected a change in the order of Hooks called by ' + io.nome + '. This will lead to bugs and errors if not fixed.'); throw new Error('Rendered more hooks than during the previous render.'); } const s = { v: typeof iniziale === 'function' ? iniziale() : iniziale };
    s.set = (n) => { const v = typeof n === 'function' ? n(s.v) : n; if (Object.is(v, s.v) || !__istanze.has(io.dove)) return; /* lo stesso valore, o lo stesso array: React non ridisegna */ s.v = v;
      if (__chi === io) throw new Error('Too many re-renders. React limits the number of renders to prevent an infinite loop.');
      if (__chi) __avvisa('Cannot update a component (\`' + io.nome + '\`) while rendering a different component (\`' + __chi.nome + '\`).');
      __sporche.add(io); if (!__prevista) { __prevista = true; queueMicrotask(__aggiorna); } };
    io.stati.push(s); }
  return [io.stati[i].v, io.stati[i].set]; }
const __react = { useState: __usaStato };
function __esegui(io) { const prima = __chi; __chi = io; io.conta = 0; __pila.push(io.nome);
  try { const r = io.tipo(io.props); if (io.fatta && io.conta < io.stati.length) throw new Error('Rendered fewer hooks than expected. This may be caused by an accidental early return statement.'); io.fatta = true; __chi = null; const n = __nodi(r, io.dove, io.nome); io.nodi = n.length ? n : [document.createTextNode('')]; return io.nodi; } finally { __chi = prima; __pila.pop(); } }
// Chi non è più nella pagina perde il suo stato
function __pulisci(dove) { for (const k of [...__istanze.keys()]) if (k.startsWith(dove + '/') && !__visti.has(k)) __istanze.delete(k); }
function __crolla(e) { __rosso = true; document.getElementById('root').replaceChildren(); throw e; }
function __aggiorna() { __prevista = false; if (__rosso || !__sporche.size) return;
  if (++__fila > 50) __crolla(new Error('Too many re-renders. React limits the number of renders to prevent an infinite loop.')); setTimeout(() => { __fila = 0; });
  const da = [...__sporche].sort((a, b) => a.dove.length - b.dove.length); __sporche.clear(); const fatte = [];
  for (const io of da) { if (!__istanze.has(io.dove) || fatte.some((f) => io.dove.startsWith(f + '/'))) continue; // i figli si ridisegnano con il genitore
    const vecchi = io.nodi, attivo = document.activeElement, quali = vecchi.flatMap((n) => (n.querySelectorAll ? [n, ...n.querySelectorAll('*')] : [n])), posto = quali.indexOf(attivo); __visti = new Set(); let nuovi;
    try { nuovi = __esegui(io); } catch (e) { __crolla(e); }
    __pulisci(io.dove); fatte.push(io.dove); vecchi[0].before(...nuovi); vecchi.forEach((n) => n.remove());
    for (const altra of __istanze.values()) if (altra !== io && altra.nodi && altra.nodi.includes(vecchi[0])) altra.nodi.splice(altra.nodi.indexOf(vecchi[0]), vecchi.length, ...nuovi);
    if (posto >= 0) nuovi.flatMap((n) => (n.querySelectorAll ? [n, ...n.querySelectorAll('*')] : [n]))[posto]?.focus?.({ preventScroll: true }); } }
// Dalla descrizione ai nodi della pagina: dove è il posto nell'albero, chi il componente che ha scritto quel JSX
function __nodi(f, dove, chi) {
  if (f === null || f === undefined || typeof f === 'boolean') return [];
  if (Array.isArray(f)) { __lista(f, chi); return f.flatMap((x, i) => __nodi(x, dove + '/' + (x && x.__chiave !== undefined && x.__chiave !== null ? 'k' + x.__chiave : i), chi)); }
  if (typeof f === 'function') { console.error('Functions are not valid as a React child.'); return []; }
  if (typeof f !== 'object') return [document.createTextNode(String(f))];
  if (!f.__jsx) throw new Error('Objects are not valid as a React child (found: object with keys {' + Object.keys(f).join(', ') + '}).');
  const { tag, p, figli } = f, di = f.chi || chi;
  if (tag === null) return figli.flatMap((x, i) => __nodi(x, dove + '/' + i, di));
  if (typeof tag === 'function') { const nome = tag.name || 'Componente', props = { ...p }; delete props.key; // le props in un oggetto, senza la key; quello che sta tra i tag in children
    Object.defineProperty(props, 'key', { get() { __avvisa(nome + ': \`key\` is not a prop. Trying to access it will result in \`undefined\` being returned. If you need to access the same value within the child component, you should pass it as a different prop.'); return undefined; } });
    if (!(figli.length === 1 && figli[0] === null)) props.children = figli.length === 1 ? figli[0] : { __jsx: true, tag: null, p: {}, figli, chi: di };
    let qui = dove + '/' + nome; while (__visti.has(qui)) qui += '+'; let io = __istanze.get(qui); if (!io) __istanze.set(qui, io = { dove: qui, stati: [] }); __visti.add(qui); Object.assign(io, { tipo: tag, nome, props }); return __esegui(io); }
  const e = document.createElement(tag); if (e instanceof HTMLUnknownElement) console.error('The tag <' + tag + '> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.');
  for (const [k, v] of Object.entries(p)) { if (k === 'key') continue; if (/^on[a-z]/.test(k)) { __avvisa('Invalid event handler property \`' + k + '\`. Did you mean \`on' + k[2].toUpperCase() + k.slice(3) + '\`?'); continue; } if (v === undefined || v === null || v === false) continue;
    if (/^on[A-Z]/.test(k)) { if (typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), (ev) => { try { v(ev); } finally { __aggiorna(); } }); else __avvisa('Expected \`' + k + '\` listener to be a function, instead got a value of \`' + typeof v + '\` type.'); continue; }
    if (k === 'class') console.error('Invalid DOM property \`class\`. Did you mean \`className\`?'); if (k === 'style' && typeof v === 'object') Object.assign(e.style, v); else e.setAttribute(k === 'className' ? 'class' : k, v); }
  e.append(...figli.flatMap((x, i) => __nodi(x, dove + '/' + tag + i, di))); return [e]; }
const __h = (tag, p, ...figli) => ({ __jsx: true, tag, p, figli, __chiave: p.key, chi: __chi ? __chi.nome : null });
function __mostra() { if (__rosso) return; __visti = new Set(); document.getElementById('root').replaceChildren(...__nodi(__h(__importa('./App.jsx', 'main.jsx'), {}, null), '', 'App')); }`;
// Il codice da far girare per un caso in JSX: prima gli altri file, poi quello che si corregge, e alla fine <App /> dentro #root
const provaJsx = (caso, codice, prima) => ({ prima: REACT_FINTO + (prima ? '\n' + conVite(prima, caso.filePrima) : ''), eseguibile: conVite(codice, caso.file), dopo: '__mostra();' });
