// Un React in miniatura per i casi dal capitolo 33 in poi. Il browser non capisce il JSX: traduciJsx fa la parte di Vite, REACT_FINTO quella di React.
// Copre solo quello che spiega il manuale: componenti in un file, import ed export default, graffe, attributi, Fragment, commenti (capitolo 33);
// liste con map e key, file di dati importati, props, children, && e ternario (capitolo 34). I messaggi d'errore sono quelli dei due capitoli. Nei casi: jsx: true, con file, e se serve prima/filePrima (un altro file .jsx).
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
  js = js.replace(/^([ \t]*)import\s+(?:([\w$]+)|\{[^}]*\})?\s*(?:from\s*)?(['"])([^'"]+)\3;?/gm, (_, r, n, v, da) => (!n ? '' : `${r}const ${n} = __importa(${J(da)}, ${J(file)});`))
    .replace(/export\s+default\s+(async\s+)?function\s+([\w$]+)/, (_, a, n) => `__moduli[${J(nome)}] = ${n}; function ${n}`).replace(/export\s+default\s+/, `__moduli[${J(nome)}] = `).replace(/^\s*export\s+(?=const|let|function)/gm, '');
  return `(() => { __moduli[${J(nome)}] = null; ${js}\n})();`;
}
// Se la traduzione non riesce, fa quello che fa Vite: il riquadro rosso sopra la pagina
const conVite = (testo, file) => { try { return traduciJsx(testo, file); } catch (e) { return `__vite(${JSON.stringify(e.message)}, ${JSON.stringify(file)});`; } };
const REACT_FINTO = `const __moduli = {}; let __rosso = false;
function __vite(m, f) { __rosso = true; console.error('[vite] ' + f + ': ' + m); const d = document.createElement('div'); d.id = 'vite'; d.style.cssText = 'border-top:6px solid #ff5555;background:#181818;color:#ff8080;font:14px/1.5 monospace;padding:14px;white-space:pre-wrap'; d.textContent = f + '\\n' + m; document.body.prepend(d); }
function __importa(da, chi) { const n = da.split('/').pop().replace(/\\.jsx?$/, ''), m0 = __moduli[n]; if (m0 !== undefined && m0 !== null && typeof m0 !== 'function') return m0; /* un file di dati: l'array o l'oggetto esportato */ const w = function (...a) { const m = __moduli[n]; if (m === undefined) throw new Error('Failed to resolve import "' + da + '" from "' + chi + '"'); if (m === null) throw new SyntaxError("The requested module '" + da + "' does not provide an export named 'default'"); return m(...a); }; Object.defineProperty(w, 'name', { value: n }); return w; }
let __pila = ['App']; const __detti = new Set(), __avvisa = (m) => { if (!__detti.has(m)) { __detti.add(m); console.error(m); } };
// Un array dentro il JSX (per esempio il risultato di map): ogni elemento vuole una key, diversa dai suoi fratelli
function __lista(a) { const viste = new Set(); let manca = false;
  for (const x of a) { if (!x || typeof x !== 'object' || Array.isArray(x)) continue; const k = x.__chiave; if (k === undefined || k === null) manca = true; else if (viste.has(String(k))) __avvisa('Encountered two children with the same key, \`' + k + '\`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted \u2014 the behavior is unsupported and could change in a future version.'); else viste.add(String(k)); }
  if (manca) __avvisa('Each child in a list should have a unique "key" prop.\\n\\nCheck the render method of \`' + __pila[__pila.length - 1] + '\`. See https://react.dev/link/warning-keys for more information.'); }
function __figlio(f) { if (f === null || f === undefined || typeof f === 'boolean') return []; if (Array.isArray(f)) { __lista(f); return f.flatMap(__figlio); } if (f instanceof Node) return [f]; if (typeof f === 'object' && f.__nodi) return f.__nodi; if (typeof f === 'object') throw new Error('Objects are not valid as a React child (found: object with keys {' + Object.keys(f).join(', ') + '}).'); if (typeof f === 'function') { console.error('Functions are not valid as a React child.'); return []; } return [document.createTextNode(String(f))]; }
function __h(tag, p, ...figli) {
  const chiave = p.key; if (tag === null) return { __nodi: figli.flatMap(__figlio), __chiave: chiave };
  if (typeof tag === 'function') { // un componente: le props in un oggetto, senza la key; quello che sta tra i tag in children
    const nome = tag.name || 'Componente', props = { ...p }; delete props.key;
    Object.defineProperty(props, 'key', { get() { __avvisa(nome + ': \`key\` is not a prop. Trying to access it will result in \`undefined\` being returned. If you need to access the same value within the child component, you should pass it as a different prop.'); return undefined; } });
    if (!(figli.length === 1 && figli[0] === null)) props.children = figli.length === 1 && !Array.isArray(figli[0]) ? figli[0] : { __nodi: figli.flatMap(__figlio) };
    __pila.push(nome); try { return { __nodi: __figlio(tag(props)), __chiave: chiave }; } finally { __pila.pop(); } }
  const e = document.createElement(tag); e.__chiave = chiave; if (e instanceof HTMLUnknownElement) console.error('The tag <' + tag + '> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.');
  for (const [k, v] of Object.entries(p)) { if (k === 'key' || v === undefined || v === null || v === false) continue; if (k === 'class') console.error('Invalid DOM property \`class\`. Did you mean \`className\`?'); if (k === 'style' && typeof v === 'object') Object.assign(e.style, v); else e.setAttribute(k === 'className' ? 'class' : k, v); }
  e.append(...figli.flatMap(__figlio)); return e; }
function __mostra() { if (__rosso) return; const root = document.getElementById('root'); root.replaceChildren(...__figlio(__h(__importa('./App.jsx', 'main.jsx'), {}, null))); }`;
// Il codice da far girare per un caso in JSX: prima gli altri file, poi quello che si corregge, e alla fine <App /> dentro #root
const provaJsx = (caso, codice, prima) => ({ prima: REACT_FINTO + (prima ? '\n' + conVite(prima, caso.filePrima) : ''), eseguibile: conVite(codice, caso.file), dopo: '__mostra();' });
