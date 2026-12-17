// Motore del gioco: disegna la città e i casi.

const MANUALE = 'manual/';
const QUARTIERI = [
  { nome: 'La tua agenzia', capitoli: [0] }, // il livello 0, il tutorial
  { nome: 'Porto Web e Git', capitoli: [1, 3] },
  { nome: 'Borgo HTML', capitoli: [2] },
  { nome: 'Colline CSS', capitoli: [4, 5, 6, 7, 8, 9, 10, 11, 12] },
  { nome: 'Centro JavaScript', capitoli: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] },
  { nome: 'Alture AI', capitoli: [13, 14, 15, 30, 31] }
];
// I capitoli aggiunti al manuale dopo il 31 vanno da soli nel quartiere nuovo
{ const noti = QUARTIERI.flatMap((q) => q.capitoli), nuovi = CAPITOLI.map((c) => c.n).filter((n) => !noti.includes(n)); if (nuovi.length) QUARTIERI.push({ nome: 'Riva Nuova', capitoli: nuovi }); }

const schermata = document.getElementById('schermata');
const $ = (sel, dove = document) => dove.querySelector(sel);
const $$ = (sel, dove = document) => [...dove.querySelectorAll(sel)];
const sicuro = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Una finestra del gioco, con una promessa per la risposta: confirm() del browser non c'è dappertutto (per esempio dentro un artefatto)
function finestra(html, risposta) {
  const d = document.createElement('dialog'); d.className = 'conferma'; d.innerHTML = html; document.body.append(d);
  return new Promise((ok) => { let r = null; d.addEventListener('close', () => { d.remove(); ok(r); }); d.addEventListener('keydown', (e) => e.stopPropagation());
    $$('[data-r]', d).forEach((b) => { b.onclick = () => { r = risposta ? risposta(b, d) : b.dataset.r === 'si'; if (r !== undefined) { d.close(); d.remove(); ok(r); } }; }); d.showModal(); });
}
const chiedi = async (testo) => !!(await finestra(`<p>${sicuro(testo)}</p><div class="comandi"><button type="button" class="primario" data-r="si">Sì</button><button type="button" data-r="no" autofocus>No</button></div>`));
const capitolo = (n) => (n ? CAPITOLI.find((c) => c.n === n) : { n: 0, titolo: 'Il tutorial', parole: 3000 });

// ---------- Progressi ----------
const nuovoStato = (caso) => ({ fase: 'indagine', visitati: [], aperto: null, sospetti: [], note: '', accuse: 0, aiuti: 0, codice: caso.codice });
const statoDi = (caso) => (salvati[caso.id] ||= nuovoStato(caso));
const suona = (...a) => { if (typeof suono !== 'undefined') suono.suona(...a); };
adotta();

// ---------- Archivio (il manuale, dentro il gioco) ----------
const archivio = $('#archivio');
function apriManuale(n, ancora = '') {
  const c = capitolo(n);
  const url = MANUALE + c.file + (ancora ? '#' + ancora : '');
  $('#archivio-titolo').textContent = `Capitolo ${n}. ${c.titolo}`;
  $('#archivio-apri').href = url;
  $('#archivio-pagina').contentWindow.location.replace(new URL(url, location.href));
  archivio.showModal();
}
// Porta subito al paragrafo giusto (aprendo il gioco come file, senza server, ci pensa il browser da solo)
$('#archivio-pagina').onload = (e) => {
  try {
    const doc = e.target.contentDocument;
    doc.getElementById(decodeURIComponent(e.target.contentWindow.location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
  } catch { /* il browser non permette di leggere l'altra pagina */ }
};
$('#archivio-chiudi').onclick = () => archivio.close();
archivio.addEventListener('close', () => { $('#archivio-pagina').contentWindow.location.replace('about:blank'); });

// ---------- La città ----------
let rinato = null; // il capitolo appena riparato: il suo palazzo si accende con un'animazione
function mostraCitta() {
  ripulisci();
  document.title = 'Agenzia del Codice';
  const massimo = Math.max(...CAPITOLI.map((c) => c.parole));
  const palazzo = (n) => {
    const c = capitolo(n);
    const caso = CASI.find((x) => x.capitolo === n);
    const risolto = !!caso && completato(caso), chiuso = !caso || !sbloccato(caso);
    const piani = Math.round(2 + (c.parole / massimo) * 8);
    const stato = risolto ? `completato, ${stelleDi(caso)} stelle su 3` : !caso ? 'caso in arrivo' : chiuso ? 'livello chiuso' : 'livello da giocare';
    return `<button type="button" class="palazzo ${caso && caso === frontiera() ? 'acceso' : ''} ${risolto ? 'risolto' : 'rovina'} ${n === rinato ? 'rinato' : ''} ${chiuso ? 'chiuso' : ''}" data-cap="${n}"
      style="--piani:${piani}" aria-label="${n ? `Capitolo ${n}, ` : ''}${sicuro(c.titolo)}: ${stato}"><span>${n}</span></button>`;
  };
  schermata.className = 'citta';
  schermata.innerHTML = `
    <header class="insegna">
      <h1>Agenzia del Codice</h1>
      <p>Ogni palazzo è un livello, e un capitolo del manuale. Il numero 0 è il tutorial. Si va dal più facile al più difficile: la finestra accesa è quella dove ti aspettano. Finché un livello non è completato, il suo palazzo è in rovina.<br>Livelli completati: ${risolti()} su ${ULTIMO}. Stelle: ${stelleTotali()} su ${stelleMassime}. Grado: ${gradoOra()}.</p>
    </header>
    <div class="skyline">${QUARTIERI.map((q) => `
      <section><div class="palazzi">${q.capitoli.map(palazzo).join('')}</div><h2>${q.nome}</h2></section>`).join('')}
    </div>
    <div class="strada">
      <section id="targa" aria-live="polite"></section>
      <section class="regole"><h2>Ogni giorno</h2><p>${fraseRipasso()}</p><p><button type="button" class="collegamento" data-va="ripasso">Ripasso del giorno</button> <button type="button" class="collegamento" data-va="quaderno">Quaderno degli errori</button></p>
        <h2>Come si indaga</h2>
        <ol>
          <li>Ascolta il cliente e di' subito <strong>chi sospetti</strong>.</li>
          <li>Visita i luoghi, e cerca quelli che possono smentirti.</li>
          <li>Il <strong>manuale è sempre gratis</strong>: aprilo quando un indizio non ti dice niente.</li>
          <li>Accusa il colpevole con una prova, poi <strong>ripara il codice</strong>.</li>
        </ol>
        <h2>Le stelle</h2><p>${REGOLE_STELLE}</p>
        ${risolti() ? `<h2>Il diario di Zero</h2><ol class="diario">${diario()}</ol><button type="button" class="collegamento" id="da-capo">Ricomincia la storia da capo</button>` : ''}
      </section>
    </div>`;
  rinato = null;
  const scegli = (n) => {
    $$('.palazzo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cap === String(n)));
    const c = capitolo(n);
    const caso = CASI.find((x) => x.capitolo === n);
    if (!caso) { $('#targa').innerHTML = `<p class="numero">Capitolo ${n}</p><h2>${sicuro(c.titolo)}</h2><p>Il caso di questo capitolo non è ancora pronto. Intanto puoi leggerlo.</p><button type="button" id="leggi">Leggi il capitolo</button>`; $('#leggi').onclick = () => apriManuale(n); return; }
    const no = blocco(caso), aperto = casoAperto(), v = eserciziDi(n), atto = attoDi(caso);
    $('#targa').innerHTML = `
      <p class="numero">Livello ${livelloDi(caso)}${n ? ` di ${ULTIMO}` : ''}. ${atto.nome}</p><h2>${sicuro(c.titolo)}</h2>
      ${(livelloDi(caso) === atto.da || (n === 1 && salvati._saltato)) && caso === frontiera() ? `<div class="storia">${daRiaprire() ? RIAPERTA : ''}${livelloDi(caso) ? '' : `<p>${ARRIVO.slice(0, 4).join(' ')}</p>`}${atto.apertura}</div>` : daRiaprire() && caso === frontiera() ? `<div class="storia">${RIAPERTA}</div>` : ''}
      <div class="incarico"><h3>${caso.titolo} ${completato(caso) ? disegnaStelle(stelleDi(caso)) : ''}</h3><p>${caso.sommario}</p>
        <p class="piccolo">Argomenti: ${caso.argomenti}</p>
        ${no ? `<p><strong>${no}</strong></p>${aperto ? `<button type="button" class="primario" data-vai="${aperto.id}">Riprendi «${aperto.titolo}»</button> <button type="button" id="abbandona">Abbandonalo</button>` : `<button type="button" class="primario" data-cap-vai="${frontiera().capitolo}">Vai al livello ${livelloDi(frontiera())}</button>`}`
          : `<button type="button" class="primario" data-vai="${caso.id}">${avviato(caso) ? 'Riprendi il caso' : salvati[caso.id]?.fase === 'chiuso' ? 'Rivedi la soluzione' : 'Comincia il livello'}</button>${completato(caso) && !avviato(caso) ? ' <button type="button" id="rigioca">Rigioca</button>' : ''}`}</div>
      ${completato(caso) && v.length ? `<div class="altre-versioni"><h3>Esercizi</h3>${v.map((x) => `<button type="button" data-vai="${x.id}" ${blocco(x) ? 'disabled' : ''}>${nomeDi(x)}: ${x.titolo} ${stelleDi(x) ? disegnaStelle(stelleDi(x)) : ''}</button>`).join('')}</div>` : ''}<button type="button" id="leggi">Leggi il capitolo</button>`;
    $$('#targa [data-vai]').forEach((b) => { b.onclick = () => { location.hash = b.dataset.vai; }; });
    if ($('#targa [data-cap-vai]')) $('#targa [data-cap-vai]').onclick = (e) => scegli(Number(e.target.dataset.capVai));
    if ($('#rigioca')) $('#rigioca').onclick = () => { rigioca(caso); location.hash = caso.id; };
    if ($('#abbandona')) $('#abbandona').onclick = async () => { if (await chiedi(`Vuoi abbandonare «${aperto.titolo}»? Quello che hai fatto in questo caso si perde.`)) { abbandona(aperto); scegli(n); } };
    $('#leggi').onclick = () => apriManuale(n || 1);
  };
  $$('.palazzo').forEach((b) => { b.onclick = () => scegli(Number(b.dataset.cap)); });
  if ($('#da-capo')) $('#da-capo').onclick = async () => { if (await chiedi('Vuoi ricominciare la storia? Livelli, stelle e pagine del diario si cancellano.')) { daCapo(); mostraCitta(); } };
  $$('[data-va]').forEach((b) => { b.onclick = () => { location.hash = b.dataset.va; }; });
  scegli(casoDi(casoAperto() || frontiera() || LIVELLI.at(-1)).capitolo);
}

// ---------- Il caso ----------
const codiceNumerato = (codice) => `<pre class="numerato">${codice.trimEnd().split('\n').map((r) => `<span>${sicuro(r) || ' '}</span>`).join('')}</pre>`;
const stampaConsole = (messaggi) => messaggi.length
  ? messaggi.map((m) => `<div class="${m.tipo}">${sicuro(m.testo)}</div>`).join('') : '<div class="vuota">(nessun messaggio)</div>';

// Le pagine larghe (casi sul layout) si rimpiccioliscono per stare nel riquadro, come su uno schermo vero visto da lontano
function adatta(iframe, w) {
  const spazio = iframe.parentElement.clientWidth, k = w ? Math.min(1, spazio / w) : 1, h = w ? 330 : 215;
  Object.assign(iframe.style, w ? { width: w + 'px', height: h + 'px', transform: `scale(${k})`, transformOrigin: '0 0', marginBottom: `${h * (k - 1)}px`, marginLeft: `${Math.max(0, (spazio - w) / 2)}px` } : {});
}
// Il riquadro con la pagina e, se serve, la console. "viste" sono le larghezze tra cui scegliere (telefono, computer…)
const riquadro = (caso, titolo, dove = 'lavoro') => `<div id="${dove}">
  ${caso.viste ? `<div class="viste" role="group" aria-label="Schermo">${caso.viste.map((v, i) => `<button type="button" data-vista="${i}" aria-pressed="${!i}">${v}</button>`).join('')}</div>` : ''}
  <div class="browser" ${caso.soloConsole ? 'hidden' : ''}><iframe title="${titolo}"></iframe></div>
  ${caso.soloConsole || caso.tipo === 'js' || caso.simula || caso.parti?.some(([n]) => n.endsWith('.js')) ? '<div class="console" aria-label="Console"><div class="vuota">(nessun messaggio)</div></div>' : ''}</div>`;
const versa = async (caso, codice, i = 0, dove = 'lavoro') => {
  const radice = $('#' + dove), w = caso.varianti[i].larghezza, f = radice.querySelector('iframe'); if (!caso.soloConsole) adatta(f, w);
  const esito = await eseguiCaso(caso, codice, caso.varianti[i], f), c = radice.querySelector('.console'), ora = radice.querySelector('iframe');
  if (c) c.innerHTML = stampaConsole(esito.messaggi);
  if (!w && esito.altezza && ora) ora.style.height = Math.min(440, Math.max(215, esito.altezza)) + 'px'; // tutta la pagina in vista, senza scorrere
  return esito;
};
const attivaViste = (caso, codice, dove = 'lavoro') => $$(`#${dove} [data-vista]`).forEach((b) => { b.onclick = () => { $$(`#${dove} [data-vista]`).forEach((x) => x.setAttribute('aria-pressed', x === b)); versa(caso, codice(), Number(b.dataset.vista), dove); }; });
// A caso chiuso si rivede la pagina che funziona: s.buono è il codice che ha superato le prove (i salvataggi più vecchi non ce l'hanno)
const risultato = (caso, s) => `<h3>Il risultato</h3><p>${s.buono ? 'Ecco come va adesso, con il tuo codice.' : 'Ecco come va adesso, con il codice riparato.'}</p>${riquadro(caso, 'Il risultato', 'risultato')}`;
const mostraRisultato = (caso, s) => { const codice = s.buono || caso.riparato; versa(caso, codice, 0, 'risultato'); attivaViste(caso, () => codice, 'risultato'); };
// Gli altri file della pagina: si leggono ma non si cambiano
const allegati = (caso) => [...(caso.tipo === 'css' || (caso.tipo === 'js' && caso.pagina && !caso.soloConsole) ? [['index.html', caso.pagina]] : []), ...(caso.prima ? [[caso.filePrima || 'dati.js', caso.prima]] : []), ...(caso.fileDopo ? [[caso.fileDopo, caso.dopo]] : [])]
  .map(([nome, testo]) => `<details class="allegato"><summary>${nome} (da leggere, non c'è niente da cambiare)</summary>${codiceNumerato(testo)}</details>`).join('');
// Il giornale mescola il titolo che riguarda questo caso con quelli di altri tre
const titoliGiornale = (caso) => caso.giornale || [0, 7, 13, 22].map((d) => CASI.filter((c) => c.notizia)).map((l, k) => {
  const i = l.indexOf(caso); return l[(i + [0, 7, 13, 22][k]) % l.length].notizia; }).map(([titolo, testo]) => ({ titolo, testo })).sort((a, b) => a.titolo.localeCompare(b.titolo, 'it'));

// Spiegazione, codice riparato con le righe cambiate in evidenza, regola e rimando al manuale. Nelle sfide, tutta la soluzione
function codiceCambiato(caso) {
  if (caso.parti) return Object.entries(pezzi(caso, caso.riparato)).map(([n, c]) => `<h4>${n}</h4>${codiceNumerato(c)}`).join('') + '<p class="piccolo">È una soluzione possibile. Se la tua è diversa ma supera i controlli, va bene lo stesso.</p>';
  if (caso.sfida) return `${codiceNumerato(caso.riparato)}<p class="piccolo">È una soluzione possibile. Se la tua è diversa ma supera i controlli, va bene lo stesso.</p>`;
  // Confronto riga per riga (la sequenza comune più lunga): in giallo le righe nuove o spostate, barrate quelle da togliere
  const A = caso.codice.trimEnd().split('\n'), B = caso.riparato.trimEnd().split('\n'), n = A.length, m = B.length, uguali = (i, j) => A[i].trim() === B[j].trim();
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = uguali(i, j) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const righe = []; let tolte = 0; const riga = (r, classe = '') => righe.push(`<span ${r.trim() && classe ? `class="${classe}"` : ''}>${sicuro(r) || ' '}</span>`);
  for (let i = 0, j = 0; i < n || j < m;) { if (i < n && j < m && uguali(i, j)) { riga(B[j]); i++; j++; } else if (i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) { if (A[i].trim()) { riga(A[i], 'tolta'); tolte++; } i++; } else riga(B[j++], 'nuova'); }
  return `<pre class="numerato">${righe.join('')}</pre><p class="piccolo">In giallo le righe nuove${tolte ? ', barrate quelle da togliere' : ''}. Se il tuo codice è diverso ma funziona, va bene lo stesso.</p>`;
}
// Finiti gli aiuti si può guardare la soluzione: nessuno deve restare bloccato. Quella volta le stelle sono 1 (vedi "errori" in livelli.js)
const TASTO_SOLUZIONE = '<button type="button" id="mostra-soluzione" hidden>Mostra la soluzione (vale 1 stella)</button>';
const soluzioneVista = (x) => `<details class="allegato" open><summary>${x.sfida ? 'Una soluzione' : 'La soluzione'}</summary>${codiceCambiato(x)}<p>Leggila riga per riga, poi chiudila e prova a riscriverla senza guardare: copiarla non insegna niente.</p></details>`;
const chiediSoluzione = () => chiedi('Puoi leggere la soluzione, ma questa volta prendi 1 stella. Continuo?');
function soluzioneBreve(caso) {
  return `${caso.spiegazione}${codiceCambiato(caso)}
    ${caso.righe ? `<ul>${caso.righe.map(([a, b]) => `<li><strong>${a}:</strong> ${b}</li>`).join('')}</ul>` : ''}
    <p class="fonte"><strong>Da ricordare.</strong> ${caso.regola}<br>${caso.citazione ? `📘 DAL CORSO, citato nel manuale: «${caso.citazione}»<br>` : ''}<button type="button" class="rimando" data-fonte>Rileggi: ${sicuro(caso.archivio[0].nome)}</button></p>`;
}

// Prova il codice in tutte le varianti e scrive il verdetto. Restituisce null se funziona, il problema se no.
async function giudica(caso, codice, bottone, segna = () => {}) { // segna: nelle sfide, l'esito di ogni punto
  const verdetto = $('#verdetto'), dice = (tipo, html) => { verdetto.innerHTML = `<div class="esito ${tipo}">${html}</div>`; };
  bottone.disabled = true;
  dice('', '<p>La pagina si sta aprendo…</p>');
  const scelta = Number($('#lavoro [data-vista][aria-pressed=true]')?.dataset.vista || 0);
  // Il browser rallenta i timer delle pagine fuori dalla vista: l'anteprima deve vedersi, altrimenti le prove durano troppo
  if (!caso.soloConsole) $('#lavoro .browser')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const primo = await versa(caso, codice, scelta);
  segna(primo.punti);
  let problema = primo.problema, tecnico = primo.tecnico; // un intoppo del browser non costa stelle
  if (problema && primo.messaggi.some((m) => /Ciclo infinito/.test(m.testo))) problema = 'Il ciclo non finisce mai, e il gioco lo ha fermato. Controlla che la condizione, prima o poi, diventi falsa.';
  else if (problema && !tecnico && primo.messaggi.some((m) => m.tipo === 'errore') && !caso.simula) problema += ' In console c\'è un errore: parti da lì.';
  for (const [i, v] of caso.varianti.entries()) { // poi con altri dati, altri schermi, altri tempi
    if (problema || i === scelta) continue;
    dice('', `<p>${caso.attesaTesto || 'Qui funziona. Ora riprovo in altre condizioni…'}</p>`);
    const prova = $('#prova'); if (!prova) return 'chiuso';
    if (v.larghezza) prova.style.width = v.larghezza + 'px';
    const secondo = await eseguiCaso(caso, codice, v, prova);
    if (secondo.problema && !secondo.tecnico) segna(secondo.punti); if (secondo.tecnico) { tecnico = true; problema = secondo.problema; } else if (secondo.problema) problema = caso.messaggioVarianti || `${caso.viste?.[i] ? `Sullo schermo «${caso.viste[i]}» no. ` : 'Con questi dati sì, ma con altri no. '}${secondo.problema}`;
  }
  bottone.disabled = false;
  if (!verdetto.isConnected) return 'chiuso';
  if (problema) { suona('sbagliato'); dice('no', `<p>${problema}</p>`); return tecnico ? 'tecnico' : problema; }
  suona('giusto'); dice('si', '<p>Funziona, in tutte le prove.</p>');
  return null;
}

// ---------- Le altre versioni del caso ----------
const statoVersione = (v) => (salvati[v.id] ||= { fase: v.sfida ? 'ripara' : 'causa', codice: v.codice, sbagli: 0, aiuti: 0 });
function mostraVersione(v, opzioni = {}) {
  const s = statoVersione(v), caso = CASI.find((c) => c.capitolo === v.capitolo), sorelle = eserciziDi(v.capitolo), [ancora, nomeSezione] = SEZIONI[v.sez];
  if (!document.body.dataset.mondo) document.title = `${v.titolo} · Agenzia del Codice`;
  schermata.className = 'caso versione';
  schermata.innerHTML = `<header class="testata"><a href="#">← La città</a><h1>${v.progetto ? `Progetto della parte «${attoDi(caso).nome}»` : `${nomeDi(v)}, livello ${livelloDi(caso)}`}</h1><p id="passi"></p></header>
    <div class="tavolo"><div class="foglio" id="foglio" tabindex="-1"></div><aside class="taccuino"></aside></div>`;
  const cambia = (x) => (opzioni.vaiVersione || ((q) => { location.hash = q.id; }))(x);
  function taccuino() {
    $('#passi').innerHTML = disegnaStelle(s.fase === 'chiuso' ? s.voto : voto(s));
    $('.taccuino').innerHTML = `<h2>Livello ${livelloDi(caso)}</h2><ul>${[caso, ...sorelle].map((x) => `<li ${x === v ? 'aria-current="true"' : ''}>${x.sfida ? `${nomeDi(x)}: ` : ''}${x.titolo} ${stelleDi(x) ? disegnaStelle(stelleDi(x)) : ''}</li>`).join('')}</ul>
      <h2>Archivio</h2><ul><li><button type="button" class="collegamento" data-fonte>${sicuro(nomeSezione)}</button></li></ul>
      ${s.fase === 'chiuso' ? '<button type="button" class="collegamento" id="ricomincia">Rifai da capo</button>' : avviato(v) ? '<button type="button" class="collegamento" id="lascia">Abbandona</button>' : ''}`;
    $('.taccuino [data-fonte]').onclick = () => apriManuale(v.capitolo, ancora);
    if ($('#ricomincia')) $('#ricomincia').onclick = () => { rigioca(v); mostraVersione(v, opzioni); };
    if ($('#lascia')) $('#lascia').onclick = async () => { if (await chiedi(`Vuoi abbandonare «${v.titolo}»? Quello che hai scritto si perde.`)) { abbandona(v); esci(); } };
  }
  const esci = () => { if (opzioni.chiudi) opzioni.chiudi(); else location.hash = ''; }, dopo = () => sorelle.find((x) => !stelleDi(x));
  let aperto = v.parti?.[0][0]; // il file in vista, nei progetti
  const riquadroTesto = (testo, nome, nascosto) => `<textarea ${nome === (aperto || v.file) ? 'id="editor"' : ''} data-file="${nome}" aria-label="${nome}" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${v.sfida ? 14 : Math.max(6, v.codice.split('\n').length + 2)}" wrap="${v.aCapo ? 'soft' : 'off'}" ${nascosto ? 'hidden' : ''}>${sicuro(testo)}</textarea>`;
  const editor = () => (v.parti ? `<div class="viste file" role="group" aria-label="File">${v.parti.map(([n]) => `<button type="button" data-apri="${n}" aria-pressed="${n === aperto}">${n}</button>`).join('')}</div>${Object.entries(pezzi(v, s.codice)).map(([n, t]) => riquadroTesto(t, n, n !== aperto)).join('')}` : riquadroTesto(s.codice, v.file));
  // Le richieste del cliente, con l'esito di ognuna dopo "Esegui"
  const punti = (esiti) => (v.punti ? `<h3>Che cosa serve</h3><ol class="punti">${v.punti.map(([t], i) => `<li class="${!esiti ? '' : esiti[i] ? 'no' : 'ok'}">${t}${!esiti ? '' : esiti[i] ? `<span><b>Manca.</b> ${esiti[i]}</span>` : '<span><b>Fatto.</b></span>'}</li>`).join('')}</ol>` : '');
  function disegna() {
    taccuino();
    const causa = s.fase === 'causa', chiuso = s.fase === 'chiuso';
    $('#foglio').innerHTML = `<h2>${v.titolo}</h2><blockquote>${v.racconto}</blockquote>
      ${causa ? `${riquadro(v, 'La pagina con il problema')}<h3>${v.file}</h3>${codiceNumerato(v.codice)}${allegati(v)}
        <h3>${v.domanda}</h3><div class="sospettati risposte">${v.opzioni.map((o) => `<button type="button" data-o="${o.id}">${sicuro(o.testo)}</button>`).join('')}</div><div id="verdetto" role="status"></div>`
      : `${chiuso ? `<div class="premio">${disegnaStelle(s.voto)}<p>${giudizio(s, v)}</p></div>` : ''}${v.sfida && !chiuso ? '' : `<div class="esito si"><p>${v.perche}</p></div>`}
        ${chiuso ? `${risultato(v, s)}<h3>Una soluzione</h3>${codiceCambiato(v)}<p class="fonte"><button type="button" class="rimando" id="rileggi">Rileggi: ${sicuro(nomeSezione)}</button></p>
          <div class="comandi">${dopo() ? `<button type="button" class="primario" id="prossima">${nomeDi(dopo())}: ${dopo().titolo}</button>` : ''}<button type="button" id="torna">Torna in città</button></div>`
        : v.sfida ? `<div id="punti">${punti()}</div><p>${v.parti ? `I file sono ${v.parti.length}: li apri con i pulsanti qui sotto.` : `Scrivi <strong>${v.file}</strong> da zero.`} Esegui quante volte vuoi: i tentativi non costano stelle, gli aiuti sì. Il manuale è sempre gratis.</p>` : `<p>Adesso ripara <strong>${v.file}</strong>.</p>`}
        ${chiuso ? '<details class="allegato"><summary>Riprova a modo tuo</summary>' : ''}
        ${editor()}
        <div class="comandi"><button type="button" class="primario" id="esegui">Esegui</button><button type="button" id="originale">${v.sfida ? 'Ricomincia' : 'Rimetti il codice di partenza'}</button>${chiuso ? '' : '<button type="button" id="aiuto">Chiedi un aiuto (conta come un errore)</button><button type="button" id="favore"></button>' + TASTO_SOLUZIONE}</div>
        <div id="aiuti"></div><div id="verdetto" role="status"></div>${riquadro(v, 'La pagina con il tuo codice')}${allegati(v)}<iframe class="nascosto" id="prova" title="Secondo controllo" tabindex="-1"></iframe>${chiuso ? '</details>' : ''}`}
      <p class="etichetta">🤖 GENERATO: storia e codice sono inventati per il gioco. ${v.sfida ? 'Quello che serve per riuscirci' : 'L\'errore'} è spiegato nel manuale.</p>`;
    versa(v, causa ? v.codice : s.codice); attivaViste(v, () => (causa ? v.codice : s.codice)); if (chiuso) mostraRisultato(v, s);
    $$('#foglio [data-o]').forEach((b) => { b.onclick = () => {
      if (b.dataset.o === 'a') { if (!s.sbagli) ricorda(v.id, true); s.fase = 'ripara'; salva(); suona('giusto'); disegna(); $('#foglio').scrollIntoView({ block: 'start' }); return; }
      if (!s.sbagli) ricorda(v.id, false); s.sbagli++; salva(); suona('sbagliato'); taccuino(); b.disabled = true; $('#verdetto').innerHTML = '<div class="esito no"><p>Non è questo. Riguarda il codice qui sopra, oppure apri la sezione del manuale nell\'archivio.</p></div>'; }; });
    if (causa) return;
    const aiuti = () => { $('#aiuti').innerHTML = s.aiuti ? `<ol class="aiuti">${v.ai.slice(0, s.aiuti).map((a) => `<li>${a}</li>`).join('')}</ol>` : ''; if ($('#aiuto')) { const f = salvati._favori || 0, finiti = s.aiuti >= v.ai.length; $('#aiuto').hidden = finiti; $('#favore').hidden = !f || finiti; $('#favore').textContent = `Usa un favore (gratis, ne hai ${f})`; $('#mostra-soluzione').hidden = !finiti || !!s.vista; if (s.vista) $('#aiuti').innerHTML += soluzioneVista(v); } };
    aiuti();
    const caselle = $$('#foglio .editor');
    for (const c of caselle) {
      c.oninput = () => { s.codice = v.parti ? JSON.stringify(Object.fromEntries(caselle.map((x) => [x.dataset.file, x.value]))) : c.value; salva(); };
      c.onkeydown = (e) => { if (e.key !== 'Enter' || e.isComposing || e.shiftKey || e.metaKey || e.ctrlKey) return; const rientro = c.value.slice(0, c.selectionStart).split('\n').pop().match(/^[ \t]*/)[0]; if (rientro && document.execCommand('insertText', false, '\n' + rientro)) e.preventDefault(); }; // la riga nuova parte allineata a quella sopra
    }
    $$('#foglio [data-apri]').forEach((b) => { b.onclick = () => { aperto = b.dataset.apri; $$('#foglio [data-apri]').forEach((x) => x.setAttribute('aria-pressed', x === b)); caselle.forEach((x) => { x.hidden = x.dataset.file !== aperto; x.id = x.hidden ? '' : 'editor'; }); $('#editor').focus(); }; });
    $('#originale').onclick = async () => { if (v.sfida && s.codice !== v.codice && !await chiedi('Vuoi cancellare quello che hai scritto e ripartire?')) return; s.codice = v.codice; const c = v.parti && pezzi(v, v.codice); caselle.forEach((x) => { x.value = c ? c[x.dataset.file] : v.codice; }); salva(); };
    $('#mostra-soluzione') && ($('#mostra-soluzione').onclick = async () => { if (!await chiediSoluzione()) return; s.vista = 1; salva(); taccuino(); aiuti(); });
    if ($('#aiuto')) { $('#aiuto').onclick = () => { s.aiuti++; salva(); taccuino(); aiuti(); }; $('#favore').onclick = () => { s.aiuti++; s.gratis = (s.gratis || 0) + 1; salvati._favori--; salva(); taccuino(); aiuti(); }; }
    $('#esegui').onclick = async (e) => { const no = await giudica(v, s.codice, e.target, (p) => { if (p && $('#punti')) $('#punti').innerHTML = punti(p); }); if (no === 'chiuso' || s.fase === 'chiuso') return; if (no !== null) { if (no !== 'tecnico') contaProva(v, s); taccuino(); return; } s.fase = 'chiuso'; s.buono = s.codice; suona(registra(v, s) === 3 ? 'record' : 'risolto'); opzioni.cambia?.(); disegna(); $('#foglio').scrollIntoView({ block: 'start' }); };
    if ($('#prossima')) $('#prossima').onclick = () => cambia(dopo());
    if ($('#rileggi')) $('#rileggi').onclick = () => apriManuale(v.capitolo, ancora);
    if ($('#torna')) $('#torna').onclick = esci;
  }
  disegna(); salva(); scrollTo(0, 0);
}

const giudizio = (s, x) => { const n = errori(s); if (x.sfida) return s.vista ? 'Riuscita, con la soluzione davanti. Tra qualche giorno riprova da un file vuoto: è lì che si impara.' : n ? `Scritto da zero con ${n === 1 ? 'un aiuto' : `${n} aiuti`}. ${s.voto === 2 ? 'Ottimo lavoro.' : ''}` : 'Perfetto: scritto tutto da zero, senza aiuti.'; if (s.vista) return `Riuscito, con la soluzione davanti. ${stelleDi(x) > s.voto ? 'Le stelle di prima restano.' : 'Tra qualche giorno riprova senza guardarla: il voto migliore resta.'}`; return n === 0 ? (s.gratis ? 'Perfetto: nessun errore, e gli aiuti erano gratis.' : 'Perfetto: nessun errore e nessun aiuto.') : `${n === 1 ? 'Un errore' : `${n} errori`}, contando gli aiuti. ${s.voto === 2 ? 'Ottimo lavoro.' : 'Il livello è completato.'} ${stelleDi(x) === 3 ? 'Le 3 stelle di prima restano.' : 'Se vuoi 3 stelle, puoi rigiocare: il voto migliore resta.'}`; };

// opzioni (usate dal mondo 3D): apri = luogo da mostrare, dopoSospetto, dopoAccusa, cambia e chiudi = funzioni da chiamare
function mostraCaso(caso, opzioni = {}) {
  const s = statoDi(caso);
  const sospettato = (id) => caso.sospettati.find((x) => x.id === id);
  const luogo = (id) => caso.luoghi.find((x) => x.id === id);
  if (!document.body.dataset.mondo) document.title = `${caso.titolo} · Agenzia del Codice`;
  schermata.className = 'caso';
  schermata.innerHTML = `
    <header class="testata">
      <a href="#">← La città</a>
      <h1>${caso.titolo}</h1>
      <p id="passi" aria-live="polite"></p>
    </header>
    <div class="tavolo">
      <nav class="luoghi" aria-label="Luoghi da visitare"></nav>
      <div class="foglio" id="foglio" tabindex="-1"></div>
      <aside class="taccuino"></aside>
    </div>`;

  const racconto = `Il racconto di ${caso.cliente.nome}`;
  const aggiornaPassi = () => { $('#passi').innerHTML = disegnaStelle(s.fase === 'chiuso' ? s.voto : voto(s)); opzioni.cambia?.(); };

  const ricomincia = () => { rigioca(caso); mostraCaso(caso, { ...opzioni, apri: null }); };
  const esci = () => { if (opzioni.chiudi) opzioni.chiudi(); else location.hash = ''; };

  function disegnaLuoghi() {
    const voce = (id, nome, dove, classe = '') =>
      `<button type="button" data-luogo="${id}" class="${classe} ${s.aperto === id ? 'qui' : ''}" ${s.aperto === id ? 'aria-current="true"' : ''}>
        <strong>${nome}</strong><small>${dove}</small></button>`;
    $('.luoghi').innerHTML = `
      <h2>Il caso</h2>
      ${voce(null, racconto, 'Gratis')}
      ${voce('giornale', 'Il Corriere del Codice', 'Gratis')}
      <h2>I luoghi</h2>
      ${caso.luoghi.map((l) => voce(l.id, l.nome, s.visitati.includes(l.id) ? 'Visitato' : l.dove, s.visitati.includes(l.id) ? 'visto' : '')).join('')}
      <h2>La conclusione</h2>
      ${s.fase === 'indagine' ? voce('accusa', "Fai l'accusa", 'Se sbagli, perdi stelle') : ''}
      ${s.fase !== 'indagine' ? voce('riparazione', 'Ripara il codice', s.fase === 'chiuso' ? 'Riparato' : 'Il colpevole è fermo') : ''}
      ${s.fase === 'chiuso' ? voce('soluzione', 'La soluzione', 'Il caso è chiuso') : ''}`;
    $$('.luoghi button').forEach((b) => { b.onclick = () => vai(b.dataset.luogo === 'null' ? null : b.dataset.luogo); });
  }

  function disegnaTaccuino() {
    const attuale = s.sospetti.at(-1);
    $('.taccuino').innerHTML = `
      <h2>Taccuino</h2>
      ${attuale && s.fase === 'indagine' ? `<label for="sospetto">Adesso sospetto</label>
        <select id="sospetto">${caso.sospettati.map((x) => `<option value="${x.id}" ${x.id === attuale ? 'selected' : ''}>${x.nome}</option>`).join('')}</select>` : ''}
      ${s.sospetti.length > 1 ? `<p class="piccolo">Finora: ${s.sospetti.map((id) => sospettato(id).nome).join(' → ')}</p>` : ''}
      <label for="note">Appunti</label>
      <textarea id="note" rows="5" placeholder="Che cosa hai capito? Che cosa non torna?">${sicuro(s.note)}</textarea>
      <h2>Archivio</h2>
      <p class="piccolo">Pagine del manuale, sempre gratis. Non tutte servono.</p>
      <ul>${caso.archivio.map((a, i) => `<li><button type="button" class="collegamento" data-i="${i}">${sicuro(a.nome)}</button></li>`).join('')}</ul>
      ${s.fase === 'chiuso' ? '<button type="button" class="collegamento" id="ricomincia">Rigioca il livello</button>' : avviato(caso) ? '<button type="button" class="collegamento" id="lascia">Abbandona il caso</button>' : ''}`;
    if ($('#lascia')) $('#lascia').onclick = async () => { if (await chiedi(completato(caso) ? 'Vuoi abbandonare questo caso? Quello che hai rifatto si perde. Il livello resta completato, con le stelle di prima.' : 'Vuoi abbandonare questo caso? Quello che hai fatto si perde, e il livello resta da completare.')) { abbandona(caso); esci(); } };
    $('#note').oninput = (e) => { s.note = e.target.value; salva(); };
    if ($('#sospetto')) $('#sospetto').onchange = (e) => { s.sospetti.push(e.target.value); salva(); disegnaTaccuino(); $('#sospetto').focus(); };
    $$('.taccuino [data-i]').forEach((b) => { b.onclick = () => { const a = caso.archivio[b.dataset.i]; apriManuale(a.cap, a.ancora); }; });
    if ($('#ricomincia')) $('#ricomincia').onclick = ricomincia;
  }

  function vai(id) {
    const l = luogo(id);
    if (!s.sospetti.length && id !== null && id !== 'giornale') return chiediSospetto(id);
    if (l && !s.visitati.includes(id) && s.fase === 'indagine') { s.visitati.push(id); suona('indizio'); }
    s.aperto = id;
    salva(); aggiornaPassi(); disegnaLuoghi();
    const viste = { giornale: vistaGiornale, accusa: vistaAccusa, riparazione: vistaRiparazione, soluzione: vistaSoluzione };
    if (l) vistaLuogo(l); else (viste[id] || vistaRacconto)();
    const f = $('#foglio');
    f.focus({ preventScroll: true });
    if (f.getBoundingClientRect().top < 0 || matchMedia('(max-width:899px)').matches) f.scrollIntoView({ block: 'start' });
  }

  // Su telefono i luoghi stanno sopra il foglio: un pulsante in fondo riporta su
  const foglio = (html) => {
    $('#foglio').innerHTML = html + '<button type="button" class="risali">↑ Torna ai luoghi</button>';
    $('#foglio .risali').onclick = () => $('.luoghi').scrollIntoView({ block: 'start' });
  };

  function chiediSospetto(dopo) {
    foglio(`<h2>Prima di muoverti, chi sospetti?</h2>
      <p>Va bene anche un'intuizione: potrai cambiare idea sul taccuino. Serve a cercare una prova, invece di guardare a caso.</p>
      <div class="sospettati">${caso.sospettati.map((x) => `<button type="button" data-s="${x.id}"><strong>${x.nome}</strong><span>${x.accusa}</span></button>`).join('')}</div>`);
    $$('#foglio [data-s]').forEach((b) => { b.onclick = () => { s.sospetti.push(b.dataset.s); salva(); disegnaTaccuino(); if (opzioni.dopoSospetto) opzioni.dopoSospetto(); else vai(dopo); }; });
    $('#foglio').focus({ preventScroll: true });
    if (matchMedia('(max-width:899px)').matches) $('#foglio').scrollIntoView({ block: 'start' });
  }

  function vistaRacconto() {
    foglio(`<h2>${racconto}</h2>${caso.racconto}${riquadro(caso, 'La pagina con il problema')}
      ${s.fase === 'indagine' && !s.visitati.length ? '<button type="button" class="primario" id="inizia">Comincia l\'indagine</button>' : ''}
      <p class="etichetta">🤖 GENERATO: storia, indizi e codice sono inventati per il gioco. L'errore è spiegato nel manuale.</p>`);
    versa(caso, caso.codice); attivaViste(caso, () => caso.codice);
    if ($('#inizia')) $('#inizia').onclick = () => {
      if (!s.sospetti.length) return chiediSospetto('giornale');
      vai('giornale');
    };
  }

  function vistaGiornale() {
    foglio(`<h2>Il Corriere del Codice</h2><p>Un titolo, forse, parla anche del tuo caso. Gli altri raccontano guai di qualcun altro.</p>
      <div class="giornale">${titoliGiornale(caso).map((g) => `<article><h3>${g.titolo}</h3><p>${g.testo}</p></article>`).join('')}</div>
      <p><strong>E adesso?</strong> Scegli un luogo da visitare.</p>`);
  }

  function vistaLuogo(l) {
    foglio(`<h2>${l.nome}</h2>${l.foglio}${l.codice ? codiceNumerato(caso.codice) + allegati(caso) : ''}${l.vivo ? '<div class="vivo"></div><iframe class="nascosto" title="Esecuzione della pagina" tabindex="-1"></iframe>' : ''}
      ${l.microfoni ? `<button type="button" class="primario" id="ascolta">Apri la pagina e ascolta</button>
        <div class="console" aria-live="polite"><div class="vuota">(in ascolto)</div></div><iframe class="nascosto" title="Esecuzione con i microfoni" tabindex="-1"></iframe><p id="dopo"></p>` : ''}`);
    if (l.vivo) (async () => { // la console e la scheda Elements mostrano la pagina vera, non un testo preparato
      const f = $('#foglio iframe.nascosto'), parti = [];
      for (const [i, v] of caso.varianti.entries()) {
        if (i && !caso.viste?.[i]) continue;
        const ora = $('#foglio iframe.nascosto'); if (!f.parentElement && !ora) return;
        if (v.larghezza) ora.style.width = v.larghezza + 'px';
        const e = await eseguiCaso(caso, caso.codice, v, ora);
        parti.push(`${caso.viste ? `<h3>${caso.viste[i]}</h3>` : ''}${l.id === 'console' ? `<div class="console">${stampaConsole(e.messaggi)}</div>` : `<pre>${sicuro(e.esame || e.dom.trim())}</pre>`}`);
      }
      if ($('#foglio .vivo')) $('#foglio .vivo').innerHTML = parti.join('');
    })();
    if (l.microfoni) $('#ascolta').onclick = async (e) => {
      e.target.disabled = true;
      $('#foglio .console').innerHTML = '<div class="vuota">(la pagina si sta aprendo…)</div>';
      const esito = await eseguiCaso(caso, caso.codiceMicrofoni, caso.varianti[0], $('#foglio iframe'));
      if (!$('#ascolta')) return;
      $('#foglio .console').innerHTML = stampaConsole(esito.messaggi);
      $('#dopo').textContent = 'Guarda i numeri, e guarda quale microfono ha parlato per primo.';
      e.target.disabled = false;
    };
  }

  function vistaAccusa() {
    if (!s.visitati.length) return foglio(`<h2>Fai l'accusa</h2><p>Non hai ancora visitato nessun luogo, e un'accusa senza prove non regge. Scegline uno.</p>`);
    const radio = (nome, id, testo, scelto) => `<label class="scelta"><input type="radio" name="${nome}" value="${id}" ${scelto ? 'checked' : ''} required><span>${testo}</span></label>`;
    foglio(`<h2>Fai l'accusa</h2><form id="accusa">
      <fieldset><legend>Chi è il colpevole?</legend>${caso.sospettati.map((x) => radio('chi', x.id, `<strong>${x.nome}.</strong> ${x.accusa}`, x.id === s.sospetti.at(-1))).join('')}</fieldset>
      <fieldset><legend>Quale prova lo incastra?</legend>${s.visitati.map((id) => radio('prova', id, luogo(id).nome)).join('')}</fieldset>
      <fieldset><legend>${caso.ordine.domanda}</legend>${caso.ordine.opzioni.map((o) => radio('ordine', o.id, o.testo)).join('')}</fieldset>
      <button class="primario">Accusa</button><div id="verdetto" role="status"></div></form>`);
    $('#accusa').onsubmit = (e) => {
      e.preventDefault();
      const r = Object.fromEntries(new FormData(e.target));
      const no = [];
      if (r.chi !== caso.colpevole) {
        const x = sospettato(r.chi);
        no.push(s.visitati.includes(x.luogo) ? `<strong>${x.nome} ha un alibi.</strong> ${x.alibi}`
          : `<strong>${x.nome} nega tutto</strong>, e tu non hai niente per smentirlo. C'è un luogo che non hai ancora visitato e che parla proprio di questo.`);
      } else {
        if (!caso.proveValide.includes(r.prova)) no.push(caso.provaSbagliata);
        if (r.ordine !== caso.ordine.giusta) { no.push(caso.ordine.sbagliata); ricorda(caso.id, false); }
      }
      if (no.length) {
        s.accuse++; salva(); suona('sbagliato'); aggiornaPassi();
        $('#verdetto').innerHTML = `<div class="esito no"><p>${no.join('</p><p>')}</p><p class="piccolo">L'accusa non regge: conta come un errore.</p></div>`;
        return;
      }
      s.fase = 'riparazione'; suona('colpevole');
      if (s.sospetti.at(-1) !== r.chi) s.sospetti.push(r.chi);
      salva(); disegnaTaccuino();
      if (opzioni.dopoAccusa) opzioni.dopoAccusa(); else vai('riparazione');
    };
  }

  function vistaRiparazione() {
    foglio(`<h2>Ripara il codice</h2><p>${caso.riparazione}</p>
      <label for="editor">${caso.file}</label>
      <textarea id="editor" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.max(7, caso.codice.split('\n').length + 2)}" wrap="${caso.aCapo ? 'soft' : 'off'}">${sicuro(s.codice)}</textarea>
      <div class="comandi"><button type="button" class="primario" id="esegui">Esegui</button>
        <button type="button" id="originale">Rimetti il codice di partenza</button>
        ${s.fase === 'riparazione' ? '<button type="button" id="aiuto"></button><button type="button" id="favore"></button>' + TASTO_SOLUZIONE : ''}</div>
      <div id="aiuti"></div>
      <div id="verdetto" role="status"></div>
      ${riquadro(caso, 'La pagina con il tuo codice')}${allegati(caso)}
      <iframe class="nascosto" id="prova" title="Secondo controllo" tabindex="-1"></iframe>`);
    const disegnaAiuti = () => {
      $('#aiuti').innerHTML = s.aiuti ? `<ol class="aiuti">${caso.aiuti.slice(0, s.aiuti).map((a) => `<li>${a}</li>`).join('')}</ol>` : '';
      if ($('#aiuto')) { $('#aiuto').textContent = 'Chiedi un aiuto (conta come un errore)'; const finiti = s.aiuti >= caso.aiuti.length, f = salvati._favori || 0; $('#aiuto').hidden = finiti; $('#favore').hidden = !f || finiti; $('#favore').textContent = `Usa un favore (gratis, ne hai ${f})`; $('#mostra-soluzione').hidden = !finiti || !!s.vista; if (s.vista) $('#aiuti').innerHTML += soluzioneVista(caso); }
    };
    disegnaAiuti();
    versa(caso, s.codice); attivaViste(caso, () => s.codice);
    $('#editor').oninput = (e) => { s.codice = e.target.value; salva(); };
    $('#originale').onclick = () => { s.codice = caso.codice; $('#editor').value = s.codice; salva(); };
    if ($('#aiuto')) { $('#aiuto').onclick = () => { s.aiuti++; salva(); aggiornaPassi(); disegnaAiuti(); }; $('#favore').onclick = () => { s.aiuti++; s.gratis = (s.gratis || 0) + 1; salvati._favori--; salva(); aggiornaPassi(); disegnaAiuti(); };
      $('#mostra-soluzione').onclick = async () => { if (!await chiediSoluzione()) return; s.vista = 1; salva(); aggiornaPassi(); disegnaAiuti(); }; }
    $('#esegui').onclick = async (e) => {
      const problema = await giudica(caso, s.codice, e.target);
      if (problema === 'chiuso' || s.fase === 'chiuso') return;
      if (problema !== null) { if (problema !== 'tecnico') contaProva(caso, s); aggiornaPassi(); return; }
      const nuovo = !completato(caso), preso = registra(caso, Object.assign(s, { fase: 'chiuso', buono: s.codice }));
      if (opzioni.rinascita) { s.aperto = 'soluzione'; salva(); return opzioni.rinascita(caso, preso, nuovo); } // nel mondo 3D si vede il palazzo che rinasce, poi si torna qui
      if (nuovo) rinato = caso.capitolo;
      suona(preso === 3 ? 'record' : 'risolto'); disegnaTaccuino(); vai('soluzione');
    };
  }

  function vistaSoluzione() {
    const n = livelloDi(caso), f = frontiera(), atto = attoDi(caso), v = eserciziDi(caso.capitolo).find((x) => !stelleDi(x));
    const r = ritornoDi(caso); // chi è tornato in città grazie a questo palazzo
    foglio(`<h2>Livello ${n} completato</h2><div class="premio">${disegnaStelle(s.voto)}<p>${giudizio(s, caso)}</p></div>
      <p>${caso.finale}</p>
      ${r ? `<p><strong>Di nuovo in città: ${r[0]}, ${r[1]}.</strong> «${r[2]}»</p>` : ''}
      ${risultato(caso, s)}
      <div class="pagina"><h3>${titoloPagina(caso)}</h3><p>${paginaDi(caso)}</p></div>
      ${n === atto.a ? `<p>${f ? `Hai chiuso la parte «${atto.nome}». Nuovo grado: <strong>${gradoOra()}</strong>.` : `Hai completato tutta la storia, con <strong>${stelleTotali()} stelle su ${stelleMassime}</strong>. Quando il manuale avrà un capitolo nuovo si aprirà un livello nuovo, e il finale si sposterà lì.${$('#mondo') ? ' Intanto, al faro c\'è qualcuno che ti aspetta.' : ''}`}</p>` : ''}
      <div class="comandi">${f ? `<button type="button" class="primario" id="avanti">Livello ${livelloDi(f)}: ${f.titolo}</button>` : ''}${stelleDi(caso) < 3 && n ? '<button type="button" id="ancora">Rigioca per 3 stelle</button>' : ''}${v ? `<button type="button" id="altra">${nomeDi(v)}: ${v.titolo}</button>` : ''}<button type="button" id="torna">Torna in città</button></div>
      <h3>Com'è andata davvero</h3>${caso.soluzione || soluzioneBreve(caso)}
      <h3>La strada più corta</h3><ol>${caso.piste.map(([a, b]) => `<li><strong>${a}.</strong> ${b}</li>`).join('')}</ol>
      <p class="etichetta">🤖 GENERATO: storia, codice e soluzione sono inventati per il gioco. Le citazioni vengono dal manuale.</p>`);
    $$('#foglio [data-fonte]').forEach((b) => { b.onclick = () => apriManuale(caso.archivio[0].cap, caso.archivio[0].ancora); });
    mostraRisultato(caso, s); $('#torna').onclick = esci;
    if ($('#ancora')) $('#ancora').onclick = ricomincia;
    if ($('#avanti')) $('#avanti').onclick = () => { if (opzioni.avanti) opzioni.avanti(f); else location.hash = ''; };
    if ($('#altra')) $('#altra').onclick = () => { if (opzioni.vaiVersione) opzioni.vaiVersione(v); else location.hash = v.id; };
  }

  disegnaTaccuino();
  vai('apri' in opzioni ? opzioni.apri : s.aperto);
  scrollTo(0, 0);
}

// ---------- Navigazione ----------
function naviga() {
  const caso = CASI.find((c) => c.id === location.hash.slice(1));
  const versione = ESERCIZI.find((v) => v.id === location.hash.slice(1));
  if (SCHERMATE[location.hash.slice(1)]) { SCHERMATE[location.hash.slice(1)](); scrollTo(0, 0); return; } // ripasso e quaderno degli errori
  if ((caso || versione) && blocco(caso || versione)) { location.replace('#'); return; } // livello chiuso, o un altro caso aperto
  if (caso) mostraCaso(caso); else if (versione) mostraVersione(versione); else { mostraCitta(); scrollTo(0, 0); }
}
if (!document.body.dataset.mondo) { addEventListener('hashchange', naviga); naviga(); }
