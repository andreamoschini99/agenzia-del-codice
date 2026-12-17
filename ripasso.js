// Ripasso del giorno e quaderno degli errori. Le domande sono quelle dei casi, degli allenamenti e di casi/11-domande.js, solo sui livelli completati.
// Una domanda giusta torna dopo 1 giorno, poi 3, 7, 16 e 35. Una sbagliata riparte da capo. Vale per tutte: ripasso, abitanti, tre porte, allenamenti.

// Alcune domande, fuori dal loro caso, hanno bisogno di due parole in più
const QUIZ = {
  'sito-traslocato': 'Scrivi il nome di un sito nel browser. Che cosa succede prima?', 'menu-fantasma': 'Una pagina fa una fetch, e nella riga sotto scrive la lista dei piatti. In che ordine succedono le cose?', 'quindici-dodicesimi': 'In Bootstrap, che cosa fa la row quando le colonne superano 12?', 'lista-smemorata': 'In JavaScript, che cosa fa innerHTML = se nell\'elemento c\'è già del contenuto?', 'scheda-senza-valori': 'In JavaScript, che cosa cerca cornetto.chiave?',
  '1-2': 'Su Windows un file si chiama index.html.txt, ma tu leggi index.html. Perché?', '2-2': 'In pagine/contatti.html c\'è un link con href="index.html". Dove cerca il file il browser?', '3-2': 'Scrivi git remote add origin per la seconda volta, e fallisce. Perché?', '3-3': 'Scrivi git commit -m listino nuovo, e Git cerca un file chiamato «nuovo». Perché?',
  '4-2': 'In un file CSS, che cosa seleziona «avviso { … }»?', '5-3': 'Perché il browser ignora la riga translate: -50%, -50%?', '6-2': 'Dentro .offerte ci sono un h2 e poi tre paragrafi. Chi è il primo figlio?', '7-2': 'Con flex-direction: column, in che direzione lavora justify-content?', '7-3': 'In una riga flex una foto ha width: 120px, ma quando lo spazio è poco diventa più stretta. Chi la stringe?',
  '8-3': 'Tre card hanno flex: 1 1 0 in una riga con flex-wrap: wrap, ma sul telefono non vanno a capo. Perché?', '9-2': 'Che cosa manca in @media min-width: 768px { … }?', '10-3': 'Una griglia ha colonne 50% 50% e un gap di 24px, e la seconda colonna sporge. Perché?', '11-2': 'Con le aree di Grid, dove vanno le virgolette attorno ai nomi?', '11-3': 'In una griglia a due colonne ci sono un ritratto e poi un banner largo tutta la riga. Accanto al ritratto resta un buco: perché?',
  '12-3': 'In Bootstrap, che cosa va messo tra container e col?', '18-3': 'for (let i = 3; i < 1; i++) non fa nemmeno un giro. Perché?', '20-2': 'Invochi scontrino(cliente, importo). Come fa la funzione a sapere qual è il nome?', '20-3': 'const conto = calcolaConto(2); ma la funzione non ha return. Quanto vale conto?', '21-2': 'Quando una arrow function restituisce il valore da sola, senza return?', '21-3': 'Dentro una funzione scrivi const scontato = 25. Dove esiste quella variabile?', '23-2': 'Per selezionare un elemento con il suo id, quando serve il cancelletto?',
  '23-3': 'Una variabile è dichiarata dentro la funzione di un click. Che cosa le succede?', '24-3': 'Leggi il .value di un campo nella prima riga del file, fuori da ogni ascoltatore. Quando viene letto?', '25-2': 'In JavaScript, che cosa cerca cornetto[\'richiesta\'], con gli apici?', '25-3': 'menu è un array di oggetti. Che cosa contiene menu[i]?', '28-2': 'Dopo una fetch ci sono due .then. Che cosa riceve il secondo?',
  '30-2': 'Nell\'intestazione Authorization di un\'API come quella di Mistral, che cosa va scritto prima della chiave?', '30-3': 'Nella risposta di un LLM, che cos\'è choices?', '31-2': 'Nell\'array messages di una richiesta a un LLM, quali sono i tre ruoli?', '31-3': 'Nel try scrivi «Online» come ultima riga. Il server è spento, e lo stato non torna Online: perché?'
};
// Tutte le domande, divise per capitolo
const domandeDi = (capitoli) => [...CASI.filter((c) => capitoli.includes(c.capitolo || 1) && completato(c)).map((c) => ({ id: c.id, testo: QUIZ[c.id] || c.ordine.domanda, opzioni: c.ordine.opzioni, giusta: c.ordine.giusta, perche: c.regola || c.ordine.sbagliata, cap: c.archivio[0].cap, ancora: c.archivio[0].ancora })),
  ...VERSIONI.filter((v) => capitoli.includes(v.capitolo)).map((v) => ({ id: v.id, testo: QUIZ[`${v.capitolo}-${v.numero}`] || v.domanda, opzioni: v.opzioni, giusta: 'a', perche: v.perche, cap: v.capitolo, ancora: SEZIONI[v.sez]?.[0] })), ...DOMANDE.filter((d) => capitoli.includes(d.cap)).map((d) => ({ ...d, ancora: SEZIONI[d.sez]?.[0] }))];

// ---------- La memoria: per ogni domanda s = quante volte giusta di fila, g = giorno in cui torna, n = errori, u = ultimo giorno in cui è stata chiesta ----------
const ATTESE = [1, 3, 7, 16, 35], QUANTE = 8;
const oggi = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const memoria = () => (salvati._memoria ||= Object.fromEntries((salvati._quiz?.sbagliate || []).map((id) => [id, { s: 0, g: oggi(), n: 1, u: 0 }])));
function ricorda(id, ok) {
  const m = (memoria()[id] ||= { s: 0, g: 0, n: 0, u: 0 }), o = oggi();
  if (!ok) { m.s = 0; m.n++; m.g = o + 1; } else if (m.u !== o || !m.s) { m.s = Math.min(m.s + 1, ATTESE.length); m.g = o + ATTESE[m.s - 1]; } // indovinarla due volte nello stesso giorno conta una volta
  m.u = o; salva();
}
const capitoliFatti = () => LIVELLI.filter((c) => c.capitolo && completato(c)).map((c) => c.capitolo);
const domandeMie = () => domandeDi(capitoliFatti());
const mischia = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const giorno = () => { const g = salvati._giorno; return g && g.g === oggi() ? g : { g: oggi(), fatte: 0, giuste: 0 }; };
const inScadenza = () => { const m = memoria(), o = oggi(); return domandeMie().filter((d) => m[d.id] && m[d.id].g <= o); };
// Prima quelle che è ora di rivedere (le più sbagliate davanti), poi quelle mai viste, poi quelle che scadono prima
function scegliDomande(quante) {
  const m = memoria(), o = oggi(), tutte = mischia(domandeMie()), peso = (d) => m[d.id].n * 3 - m[d.id].s;
  return [...tutte.filter((d) => m[d.id] && m[d.id].g <= o).sort((a, b) => peso(b) - peso(a)), ...tutte.filter((d) => !m[d.id]), ...tutte.filter((d) => m[d.id] && m[d.id].g > o && m[d.id].u !== o).sort((a, b) => m[a.id].g - m[b.id].g)].slice(0, quante);
}
const ripassoFatto = () => giorno().fatte >= QUANTE;
function fraseRipasso() {
  if (!capitoliFatti().length) return 'Il ripasso si apre quando completi il livello 1.';
  const serie = salvati._serie, fila = serie && serie.g >= oggi() - 1 && serie.n > 1 ? ` ${serie.n} giorni di fila.` : '';
  if (ripassoFatto()) return `Per oggi hai finito.${fila}`;
  const n = inScadenza().length; const r = QUANTE - giorno().fatte; return `${r === 1 ? 'Resta una domanda' : `${r} domande, tre minuti`}.${n ? ` ${n === 1 ? 'Una è' : `${n} sono`} da rivedere.` : ''}${fila}`;
}

// ---------- Le schermate ----------
const tela2 = (titolo, dentro) => { if (!document.body.dataset.mondo) document.title = `${titolo} · Agenzia del Codice`; schermata.className = 'caso ripasso'; schermata.innerHTML = `<header class="testata"><a href="#">← La città</a><h1>${titolo}</h1><p id="passi"></p></header><div class="foglio" id="foglio" tabindex="-1">${dentro}</div>`; };
function mostraRipasso(opzioni = {}, scelte = null) { // scelte: un elenco di domande (dal quaderno); altrimenti quelle del giorno
  const esci = () => { if (opzioni.chiudi) opzioni.chiudi(); else location.hash = ''; }, quaderno = () => { if (opzioni.chiudi) mostraQuaderno(opzioni); else location.hash = 'quaderno'; };
  const libero = !!scelte || ripassoFatto(), coda = scelte || scegliDomande(ripassoFatto() ? QUANTE : QUANTE - giorno().fatte), totale = coda.length, sbagliate = new Map(); let fatte = 0;
  const titolo = scelte ? 'Ripassa i tuoi errori' : 'Ripasso del giorno';
  if (!totale) { tela2(titolo, `<h2>Ancora niente da ripassare</h2><p>${capitoliFatti().length ? 'Per oggi le hai viste tutte. Torna domani, oppure completa un altro livello.' : 'Completa il livello 1: da lì in poi, ogni capitolo porta qui le sue domande.'}</p><div class="comandi"><button type="button" class="primario" id="fine">Torna in città</button></div>`); $('#fine').onclick = esci; return; }
  function chiedi() {
    const d = coda[0]; if (!d) return fine();
    tela2(titolo, `<p class="tenue">Capitolo ${d.cap}. ${sicuro(capitolo(d.cap).titolo)}${sbagliate.has(d.id) ? '. Di nuovo questa' : ''}</p><h2 class="domanda">${sicuro(d.testo)}</h2><div class="sospettati risposte">${mischia(d.opzioni).map((o) => `<button type="button" data-o="${o.id}">${sicuro(o.testo)}</button>`).join('')}</div><div id="verdetto" role="status"></div>`);
    $('#passi').textContent = sbagliate.has(d.id) ? 'Si riprova' : `${fatte + 1} di ${totale}`; $('#foglio').focus({ preventScroll: true });
    $$('#foglio [data-o]').forEach((b) => { b.onclick = () => {
      const ok = b.dataset.o === d.giusta, ripetuta = sbagliate.has(d.id); coda.shift(); suona(ok ? 'giusto' : 'sbagliato');
      $$('#foglio [data-o]').forEach((x) => { x.disabled = true; if (x.dataset.o === d.giusta) x.classList.add('giusta'); else if (x === b) x.classList.add('sbagliata'); });
      if (!ripetuta) { fatte++; ricorda(d.id, ok); if (!scelte) { const g = giorno(); g.fatte++; if (ok) g.giuste++; salvati._giorno = g; salva(); } }
      if (!ok) { sbagliate.set(d.id, d); coda.push(d); } // torna in fondo, finché non viene giusta
      $('#verdetto').innerHTML = `<div class="esito ${ok ? 'si' : 'no'}"><p><strong>${ok ? 'Esatto.' : 'No.'}</strong> ${d.perche}</p></div><div class="comandi"><button type="button" class="primario" id="avanti">Avanti</button><button type="button" id="rileggi">Rileggi nel manuale</button></div>`;
      $('#avanti').onclick = chiedi; $('#rileggi').onclick = () => apriManuale(d.cap, d.ancora); $('#avanti').focus({ preventScroll: true }); $('#verdetto').scrollIntoView({ block: 'nearest' });
    }; });
  }
  function fine() {
    const giuste = fatte - sbagliate.size; let premio = '';
    if (!libero) { salvati._giorno.fatte = QUANTE; salva(); } // nei primi livelli le domande possono essere meno di otto
    if (!libero && !salvati._giorno.premio) { // la prima volta nella giornata: un favore, e un giorno in più di fila
      salvati._giorno.premio = 1; salvati._favori = (salvati._favori || 0) + 1; const s = salvati._serie; salvati._serie = { g: oggi(), n: s && s.g === oggi() - 1 ? s.n + 1 : 1 }; salva();
      premio = `<p><strong>Hai guadagnato un favore:</strong> vale un aiuto gratis.${salvati._serie.n > 1 ? ` ${salvati._serie.n} giorni di fila.` : ''}</p>`; }
    suona(sbagliate.size ? 'risolto' : 'record');
    tela2(titolo, `<h2>${giuste} su ${fatte} al primo colpo</h2>${premio}${sbagliate.size ? `<p>Queste tornano domani:</p><ul>${[...sbagliate.values()].map((d) => `<li>${sicuro(d.testo)} <button type="button" class="rimando" data-cap="${d.cap}" data-a="${d.ancora || ''}">Rileggi, capitolo ${d.cap}</button></li>`).join('')}</ul>` : '<p>Nessun errore. Le rivedrai tra qualche giorno, quando starai per dimenticarle.</p>'}
      <div class="comandi"><button type="button" class="primario" id="fine">Torna in città</button><button type="button" id="ancora">Altre ${QUANTE} domande</button><button type="button" id="quaderno">Quaderno degli errori</button></div>`);
    $$('#foglio [data-cap]').forEach((b) => { b.onclick = () => apriManuale(Number(b.dataset.cap), b.dataset.a); });
    $('#fine').onclick = esci; $('#quaderno').onclick = quaderno; $('#ancora').onclick = () => mostraRipasso(opzioni); $('#foglio').focus({ preventScroll: true }); opzioni.cambia?.();
  }
  chiedi(); scrollTo(0, 0);
}
function mostraQuaderno(opzioni = {}) {
  const m = memoria(), mie = domandeMie(), aperti = mie.filter((d) => m[d.id]?.n && m[d.id].s < 2), chiusi = mie.filter((d) => m[d.id]?.n && m[d.id].s >= 2), capitoli = [...new Set(aperti.map((d) => d.cap))].sort((a, b) => a - b);
  const deboli = capitoli.map((c) => [c, aperti.filter((d) => d.cap === c).reduce((t, d) => t + m[d.id].n, 0)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const rifare = [...CASI.filter((c) => c.capitolo), ...ESERCIZI].filter((x) => stelleDi(x) && stelleDi(x) < 3).sort((a, b) => stelleDi(a) - stelleDi(b) || a.capitolo - b.capitolo);
  tela2('Quaderno degli errori', `${aperti.length ? `<p>${aperti.length === 1 ? 'Una domanda' : `${aperti.length} domande`} da sistemare. Una domanda esce di qui quando la indovini in due giorni diversi.${chiusi.length ? ` Già sistemate: ${chiusi.length}.` : ''}</p>
      <p><strong>Comincia da qui:</strong> ${deboli.map(([c]) => `capitolo ${c}, ${sicuro(capitolo(c).titolo)}`).join('; ')}.</p><div class="comandi"><button type="button" class="primario" id="errori">Ripassa i tuoi errori</button></div>
      ${capitoli.map((c) => `<details class="errori" ${c === deboli[0][0] ? 'open' : ''}><summary>Capitolo ${c}. ${sicuro(capitolo(c).titolo)} (${aperti.filter((d) => d.cap === c).length})</summary>${aperti.filter((d) => d.cap === c).map((d) => `<article><h3>${sicuro(d.testo)}</h3><p><strong>${sicuro(d.opzioni.find((o) => o.id === d.giusta).testo)}.</strong> ${d.perche}</p><p class="tenue">${m[d.id].n === 1 ? 'Un errore' : `${m[d.id].n} errori`} <button type="button" class="rimando" data-cap="${d.cap}" data-a="${d.ancora || ''}">Rileggi</button></p></article>`).join('')}</details>`).join('')}`
    : `<h2>Nessun errore da sistemare</h2><p>${chiusi.length ? `Ne avevi ${chiusi.length}, e le hai sistemate tutte.` : 'Quando sbagli una domanda, nel ripasso, con gli abitanti o in un allenamento, la ritrovi qui con la spiegazione.'}</p>`}
    ${rifare.length ? `<h2>Codice da riprendere</h2><p>Li hai completati, ma con qualche errore o aiuto.</p><ul class="rifare">${rifare.map((x) => `<li><span>${ESERCIZI.includes(x) ? nomeDi(x) : `Livello ${livelloDi(x)}`}: ${x.titolo} ${disegnaStelle(stelleDi(x))}</span> <button type="button" data-rifai="${x.id}" ${blocco(x) ? 'disabled' : ''}>Rifai</button></li>`).join('')}</ul>` : ''}
    <div class="comandi"><button type="button" id="giorno">Ripasso del giorno</button><button type="button" id="fine">Torna in città</button></div><p class="etichetta">🤖 GENERATO: domande e risposte sono scritte per il gioco a partire dal manuale.</p>`);
  $$('#foglio [data-cap]').forEach((b) => { b.onclick = () => apriManuale(Number(b.dataset.cap), b.dataset.a); });
  $$('#foglio [data-rifai]').forEach((b) => { b.onclick = () => { const x = [...CASI, ...ESERCIZI].find((q) => q.id === b.dataset.rifai); rigioca(x); if (opzioni.vai) opzioni.vai(x); else location.hash = x.id; }; });
  if ($('#errori')) $('#errori').onclick = () => mostraRipasso(opzioni, mischia(aperti).slice(0, 12));
  $('#giorno').onclick = () => { if (opzioni.chiudi) mostraRipasso(opzioni); else location.hash = 'ripasso'; };
  $('#fine').onclick = () => { if (opzioni.chiudi) opzioni.chiudi(); else location.hash = ''; }; scrollTo(0, 0);
}
const SCHERMATE = { ripasso: () => mostraRipasso(), quaderno: () => mostraQuaderno() };
