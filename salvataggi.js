// I tre posti di salvataggio, il personaggio e la scelta del posto attivo. "salvati" è la partita aperta in questo momento.

const CHIAVE = 'agenzia-del-codice', POSTI_SALVATAGGIO = [1, 2, 3];
const leggi = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const togli = (k) => { try { localStorage.removeItem(k); } catch { /* memoria non disponibile */ } };
const memoriaOk = scrivi(CHIAVE + ':prova', 1); togli(CHIAVE + ':prova'); // senza memoria si gioca lo stesso, ma non si salva
const leggiPosto = (n) => { const d = leggi(`${CHIAVE}:${n}`); return d && typeof d === 'object' ? d : null; };

// La partita di prima che esistessero i posti va nel primo posto libero
{ const vecchia = leggi(CHIAVE); if (vecchia && Object.keys(vecchia).length) { const libero = POSTI_SALVATAGGIO.find((n) => !leggiPosto(n));
  if (libero && scrivi(`${CHIAVE}:${libero}`, { _quando: Date.now(), ...vecchia })) { if (vecchia._audio) scrivi(CHIAVE + ':audio', vecchia._audio); togli(CHIAVE); if (!leggi(CHIAVE + ':attivo')) scrivi(CHIAVE + ':attivo', libero); } } }

let posto = leggi(CHIAVE + ':attivo'), salvati = (posto && leggiPosto(posto)) || {};
if (!leggiPosto(posto)) posto = null;
const salva = () => { if (!posto) return; salvati._quando = Date.now(); scrivi(`${CHIAVE}:${posto}`, salvati); };
function apriPosto(n) { posto = n; salvati = leggiPosto(n) || {}; scrivi(CHIAVE + ':attivo', n); ripulisci(); adotta(); }
function nuovaPartita(n, eroe) { posto = n; salvati = { _eroe: eroe, _guida: 'inizio' }; scrivi(CHIAVE + ':attivo', n); salva(); }
function cancellaPosto(n) { togli(`${CHIAVE}:${n}`); if (posto === n) { posto = null; salvati = {}; togli(CHIAVE + ':attivo'); } }
// ---------- Portare una partita su un altro computer: un file JSON da esportare e importare ----------
const nelArtefatto = () => !!window.claude?.use; // pubblicato su claude.ai: i download diretti sono bloccati
async function esportaPosto(n) { // restituisce la frase da mostrare
  const d = leggiPosto(n); if (!d) return; const giorno = new Date().toISOString().slice(0, 10), nome = (d._eroe?.nome || 'detective').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'detective';
  const testo = JSON.stringify({ gioco: CHIAVE, versione: 1, partita: d }, null, 1), file = `${CHIAVE}-${nome}-${giorno}.json`;
  if (nelArtefatto()) {
    const scarica = await Promise.race([window.claude.use('downloads').catch(() => null), new Promise((r) => setTimeout(r, 1500, null))]);
    if (scarica) try { await scarica.save({ filename: file, data: new Blob([testo], { type: 'application/json' }) }); return `Salvato ${file}.`; } catch { /* rifiutato: resta il testo da copiare */ }
    return mostraTesto(testo);
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([testo], { type: 'application/json' }));
  a.download = file; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); return `Scaricato ${file}. È nella cartella dei download.`;
}
// Senza download: il testo della partita si copia, e si incolla in «Importa una partita»
async function mostraTesto(testo) {
  let copiato = false; const f = finestra('<p>Qui il browser non lascia scaricare file. Copia questo testo e conservalo: per riaprire la partita lo incolli in «Importa una partita».</p><textarea readonly aria-label="La partita"></textarea><div class="comandi"><button type="button" class="primario" data-r="si">Copia</button><button type="button" data-r="no">Chiudi</button></div>',
    (b, d) => { if (b.dataset.r === 'no') return false; $('textarea', d).select(); const fatto = (si) => { copiato = si; b.textContent = si ? 'Copiato' : 'Copia a mano'; }; (navigator.clipboard ? navigator.clipboard.writeText(testo) : Promise.reject()).then(() => fatto(true), () => fatto(document.execCommand('copy'))); });
  $('.conferma textarea').value = testo; await f; return copiato ? 'Partita copiata. Incollala in un posto sicuro.' : '';
}
// Un file può essere rovinato, o scritto da altri: passa solo quello che il gioco si aspetta, e il testo libero solo dove il gioco lo tratta come testo
function partitaDaFile(testo) {
  let f; try { f = JSON.parse(testo); } catch { throw new Error('Il file non si legge: non è una partita esportata dal gioco, oppure è rovinato.'); }
  if (f?.gioco !== CHIAVE || !f.partita || typeof f.partita !== 'object' || Array.isArray(f.partita)) throw new Error('Questo file non è una partita di Agenzia del Codice.');
  const LIBERI = ['codice', 'buono', 'note', 'bocciati', 'nome'];
  const pulisci = (v, chiave, fondo = 0) => {
    if (v === null || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) return v;
    if (typeof v === 'string') return LIBERI.includes(chiave) ? v.slice(0, 40000) : /^[\w:.#/-]{0,80}$/.test(v) ? v : undefined;
    if (!v || typeof v !== 'object' || fondo > 5) return undefined;
    if (Array.isArray(v)) return v.slice(0, 2000).map((x) => pulisci(x, chiave, fondo + 1)).filter((x) => x !== undefined);
    return Object.fromEntries(Object.entries(v).filter(([k]) => /^[\w:.-]{1,60}$/.test(k) && k !== '__proto__').map(([k, x]) => [k, pulisci(x, k, fondo + 1)]).filter(([, x]) => x !== undefined));
  };
  const d = pulisci(f.partita), e = d._eroe;
  if (e) { e.nome = String(e.nome || '').slice(0, 16); for (const k of ['pelle', 'tinta', 'tintaCappello', 'cappotto', 'calzoni']) if (!/^#[0-9a-f]{6}$/i.test(e[k])) e[k] = EROE_BASE[k]; for (const k of ['capelli', 'cappello']) if (!Object.hasOwn(ASPETTO[k], e[k])) e[k] = EROE_BASE[k]; }
  for (const [k, n] of Object.entries(d._stelle || {})) d._stelle[k] = Math.min(3, Math.max(0, Math.round(Number(n) || 0)));
  for (const x of [...CASI, ...ESERCIZI]) { const s = d[x.id]; if (!s) continue; // una scheda di forma sbagliata riparte da zero
    const numeri = ['accuse', 'sbagli', 'aiuti', 'gratis', 'prove', 'voto', 'vista'].every((k) => s[k] === undefined || typeof s[k] === 'number'), elenchi = CASI.includes(x) ? Array.isArray(s.visitati) && Array.isArray(s.sospetti) : true;
    if (typeof s !== 'object' || !numeri || !elenchi || typeof s.codice !== 'string' || !['indagine', 'riparazione', 'causa', 'ripara', 'chiuso'].includes(s.fase)) delete d[x.id]; }
  try { sbircia(d, () => { adotta(); puntoDi(); gradoOra(); }); } catch { throw new Error('La partita nel file è rovinata: il gioco non riesce ad aprirla.'); }
  return d;
}
// Guarda dentro un'altra partita senza aprirla
function sbircia(dati, f) { const mia = [salvati, posto]; salvati = structuredClone(dati); posto = null; try { return f(); } finally { [salvati, posto] = mia; } }

// ---------- Il personaggio ----------
const ASPETTO = {
  pelle: ['#f3cdb0', '#e0ac86', '#c58a62', '#8d5a3c', '#5c3a27'],
  capelli: { corti: 'Corti', caschetto: 'Caschetto', lunghi: 'Lunghi', coda: 'Coda', ricci: 'Ricci', rasati: 'Rasati' },
  tinta: ['#1f1c22', '#4a2e20', '#8a5230', '#d8a94f', '#b5482e', '#a9adb5'],
  cappello: { detective: 'Detective', basco: 'Basco', berretto: 'Berretto', nessuno: 'Nessuno' },
  tintaCappello: ['#27324c', '#6b3f2a', '#8f2f3c', '#2f6b57', '#e3d7bd'],
  cappotto: ['#d9a33a', '#b5483f', '#3f7f8f', '#4f7a4a', '#7a5a98', '#39425c'],
  calzoni: ['#2c3550', '#4a3b34', '#3a4a3c', '#8a8f9c']
};
const EROE_BASE = { nome: 'Detective', pelle: '#d9a27c', capelli: 'rasati', tinta: '#4a2e20', cappello: 'detective', tintaCappello: '#27324c', cappotto: '#d9a33a', calzoni: '#2c3550', occhiali: false };
const eroe = () => ({ ...EROE_BASE, ...salvati._eroe });
const acaso = (l) => l[Math.floor(Math.random() * l.length)];
function eroeNuovo(sesso) { return { nome: '', sesso, pelle: ASPETTO.pelle[1], capelli: sesso === 'f' ? 'lunghi' : 'corti', tinta: ASPETTO.tinta[1], cappello: 'detective', tintaCappello: ASPETTO.tintaCappello[0], cappotto: ASPETTO.cappotto[0], calzoni: ASPETTO.calzoni[0], occhiali: false }; }
// Le parole che cambiano tra investigatore e investigatrice
const genere = (m, f) => (eroe().sesso === 'f' ? f : m);

// A che punto è la partita aperta
function puntoDi() {
  const a = casoAperto(), f = frontiera();
  if (!f && !a) return { titolo: 'Storia completata', dove: `Tutti i ${ULTIMO} livelli sono completati.` };
  const c = casoDi(a || f), s = salvati[c.id], titolo = `Livello ${livelloDi(c)}${c.capitolo ? ` di ${ULTIMO}` : ''}: ${c.titolo}`;
  if (a && a !== c) return { titolo, dove: `A metà. ${nomeDi(a)}: ${a.titolo}.` };
  if (!a) return { titolo, dove: `Devi ancora parlare con ${c.cliente.nome}.` };
  if (s.fase === 'riparazione') return { titolo, dove: 'Colpevole trovato. Resta da riparare il codice.' };
  const n = s.visitati.length; return { titolo, dove: n ? `Indagine aperta: ${n === 1 ? '1 luogo visitato' : `${n} luoghi visitati`}.` : 'Indagine aperta: nessun luogo visitato.' };
}
