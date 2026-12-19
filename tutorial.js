// Il tutorial è il livello 0, giocato passo passo: sei passi, tutti a pochi metri dall'agenzia. Si impara a muoversi andando dal cliente.
// Il resto (correre, bici, mappa, minigiochi, ripasso) arriva dopo, una dritta alla volta, quando serve davvero: vedi DRITTE.
// mondo: gli attrezzi del mondo 3D (null nella versione senza 3D). salvati._guida: il passo a cui si è arrivati; 'fine' = concluso o saltato.
// salvati._rifai: lo si sta rifacendo con il livello 0 già completato. salvati._dritte: quelle già date.

function creaTutorial(mondo = null) {
  const L0 = LIVELLI[0], tre = !!mondo, chi = L0.cliente.nome, s = () => salvati[L0.id], fase = () => s()?.fase, aperto = () => avviato(L0), chiuso = () => !salvati._rifai && completato(L0), $g = (id) => document.getElementById(id);
  const altro = () => { const a = casoAperto(); return a && a !== L0; }; // con un altro caso aperto il livello 0 non si può giocare
  const tocco = matchMedia('(pointer:coarse)').matches, tasto = (t) => `<kbd>${t}</kbd>`, visto = (id) => !!s()?.visitati?.includes(id), inCaso = () => !tre || $g('pannello').open, nelPannello = (sel) => inCaso() && !!$(sel, schermata); // la scheda chiusa tiene ancora il testo vecchio
  const premiE = tocco ? 'tocca il pulsante giallo' : `premi ${tasto('E')}`, letto = (id) => visto(id) && (!tre || !$g('pannello').open), nome = (id) => L0.luoghi.find((l) => l.id === id).nome, replica = () => salvati._rifai && completato(L0);
  const azione = (id) => (mondo.discorso() || mondo.vicino() === id ? '#azione' : null); // lampeggia solo davanti al posto giusto
  // Un indizio: ci si va, si legge, si torna in città
  const indizio = (id, titolo, dove, perche) => ({ id, luogo: id, titolo, testo: () => (tre && $g('pannello').open && visto(id) ? `${perche} Quando hai letto, premi <strong>Torna in città</strong>.` : tre ? `${dove} Segui i puntini e ${premiE}.` : `${id === 'testimone' ? 'Ogni nome ha un numero: tieni a mente quello della pizzeria. Poi scegli' : 'Scegli'} <strong>${nome(id)}</strong> dall'elenco.`), fatto: () => letto(id) || (fase() && fase() !== 'indagine'), indica: () => (tre && visto(id) ? '#chiudi-pannello' : tre ? azione(id) : `[data-luogo="${id}"]`) });
  // luogo: dove si accende la colonna di luce. testo, fatto (si va avanti da soli), avanti (un pulsante al posto del gesto), indica (che cosa far lampeggiare)
  // Su telefono e tablet si comincia dai gesti: quattro passi brevi, ognuno finisce da solo quando il gesto è riuscito (dita: 1).
  const g = () => mondo.gesti, DITA = !tre || !tocco ? [] : [
    { id: 'dita-cammina', dita: 1, titolo: 'Cammina con la levetta', testo: () => 'Il cerchio in basso a destra è la tua levetta. Appoggia il pollice e spingilo verso dove vuoi andare. Se esci dal bordo, corri.', fatto: () => g().cammino > 6, indica: '#leva', avanti: 'Lo so già' },
    { id: 'dita-guarda', dita: 1, titolo: 'Guardati intorno', testo: () => 'Ora trascina un dito in un altro punto dello schermo: la camera gira intorno a te.', fatto: () => g().giro > 1, avanti: 'Lo so già' },
    { id: 'dita-zoom', dita: 1, titolo: 'Avvicina e allontana', testo: () => 'Appoggia due dita sullo schermo: allargale per avvicinare la camera, stringile per allontanarla.', fatto: () => g().zoom > .6, avanti: 'Lo so già' },
    { id: 'dita-pulsanti', dita: 1, titolo: 'I pulsanti', testo: () => '<strong>Salta</strong> è in basso a sinistra, <strong>Bici</strong> sopra la levetta; per correre basta spingere la levetta fino in fondo. Tocca la mappa per aprirla in grande: Livelli, Ripasso e Opzioni sono nel <strong>Menu</strong>. Quando puoi parlare con qualcuno o entrare, in basso compare un pulsante giallo: toccalo.', indica: '#salta', avanti: 'Ho capito' }
  ];
  const PASSI = [...DITA,
    { id: 'raggiungi', tre: 1, caso: 1, luogo: 'racconto', titolo: `Vai da ${chi}`, testo: () => `${chi}, il pizzaiolo qui accanto, ha bisogno di un detective. ${tocco ? 'Segui i puntini, con la levetta in basso a destra.' : `Segui i puntini: ${tasto('W')}${tasto('A')}${tasto('S')}${tasto('D')} o le frecce per camminare, trascina con il mouse per guardarti intorno.`}`, fatto: () => mondo.vicinoA(L0, 'racconto') },
    { id: 'ascolta', caso: 1, luogo: 'racconto', titolo: `Ascolta ${chi}`, testo: () => (nelPannello('[data-s]') ? 'Chi è stato, secondo te? Va bene anche una prima impressione: puoi cambiare idea, e non costa niente.' : nelPannello('#inizia') ? 'Leggi che cosa è successo e guarda la pagina. Poi premi <strong>Comincia l\'indagine</strong>.' : !tre ? `Scegli il palazzo 0 e premi «${replica() ? 'Rigioca' : 'Comincia il livello'}».` : mondo.discorso() ? `Scegli <strong>${replica() ? 'Rigioca il livello' : 'Raccontami il problema'}</strong>.` : `Avvicinati e ${premiE}.`), fatto: () => aperto(), indica: () => (nelPannello('#inizia') ? '#inizia' : tre ? azione('racconto') : (replica() ? '#rigioca' : '#targa [data-vai]')) },
    { ...indizio('codice', 'Primo indizio', `Il file del caso è sul cartello accanto a ${chi}.`, 'Ogni nome ha un numero. Tieni a mente quello della pizzeria.'), caso: 1 },
    { ...indizio('testimone', 'Secondo indizio', `${nome('testimone')} aspetta lì vicino.`, 'Il suo numero è lo stesso che c\'era sul cartello?'), caso: 1 },
    { id: 'accusa', caso: 1, luogo: 'accusa', titolo: 'Fai l\'accusa', testo: () => (nelPannello('#accusa') ? 'Scegli il colpevole, la prova e che cosa succede prima. Se sbagli puoi riprovare: qui siamo in prova.' : tre ? `I due numeri sono diversi: qualcuno manda i clienti al posto sbagliato. Torna nella tua agenzia e ${premiE}.` : 'I due numeri sono diversi: qualcuno manda i clienti al posto sbagliato. Scegli «Fai l\'accusa».'), fatto: () => !!fase() && fase() !== 'indagine', indica: () => (nelPannello('#accusa') ? null : tre ? azione('accusa') : '[data-luogo="accusa"]') },
    { id: 'ripara', caso: 1, luogo: 'racconto', titolo: 'Ripara il codice', testo: () => (nelPannello('#editor') ? `Nella riga della pizzeria scrivi il numero giusto, poi premi <strong>Esegui</strong>. Non lo ricordi? ${tre ? 'Chiedi un aiuto: qui non conta.' : 'Chiedi un aiuto.'}` : tre ? `Hai trovato il colpevole. Torna da ${chi}, ${premiE} e scegli <strong>Ripariamo il codice</strong>.` : 'Scegli «Ripara il codice» dall\'elenco.'), fatto: () => fase() === 'chiuso', indica: '#esegui' },
    { id: 'saluto', titolo: 'Livello 0 completato', testo: () => `Ogni caso si gioca così: <strong>ascolta, indaga, accusa, ripara</strong>. Meno errori fai, più stelle prendi. Il prossimo è il livello 1${tre ? ', e gli altri trucchi te li dico strada facendo' : ''}.`, avanti: 'Ho capito' }
  ].filter((p) => tre || !p.tre), CONTA = PASSI.filter((p) => p.caso).length;

  // ---------- Le dritte: una volta sola, quando servono ----------
  const m = { strada: 0, corsa: 0 }, presso = (p, d) => !!p && Math.hypot(p.x - mondo.io.x, p.z - mondo.io.z) < d;
  const DRITTE = !tre ? [] : [
    { id: 'corri', quando: () => m.strada > 45, testo: () => (tocco ? 'Vuoi andare più in fretta? Spingi la levetta oltre il bordo per correre, oppure tocca Bici.' : 'Vuoi andare più in fretta? Maiusc per correre, B per la bici.') },
    { id: 'mappa', quando: () => { const a = casoAperto(); return a && a !== L0; }, testo: () => `I luoghi del caso sono lontani? ${tocco ? 'Tocca la mappa in alto a destra' : 'Premi M'}: scegli un posto e ci arrivi subito.` },
    { id: 'graffa', quando: () => presso(mondo.graffaVicina(), 9), testo: () => `Vedi le graffe { }? Ce ne sono 20 nascoste sull'isola. Alcune si prendono saltando${tocco ? '' : ', con Spazio'}.` },
    { id: 'abitante', quando: () => presso(mondo.personaVicina(), 5), testo: () => 'Gli abitanti sentono tutto: danno indizi e fanno domande. Ogni tre risposte giuste ti devono un favore.' },
    { id: 'gioco', quando: () => mondo.giochi().some((g) => presso(g, 13)), testo: () => 'La luce azzurra è un minigioco. Sulla mappa sono i quadrati azzurri.' },
    { id: 'allenamenti', quando: () => risolti() >= 1, testo: () => 'Da un cliente già aiutato trovi due allenamenti e una sfida sullo stesso argomento.' },
    { id: 'ripasso', quando: () => risolti() >= 2, testo: () => `${tocco ? 'Apri il Menu e tocca Ripasso' : 'Premi R'} una volta al giorno: otto domande, tre minuti, e gli argomenti restano in testa.` }
  ];
  let ultimaDritta = performance.now();
  function dritte() {
    if (!tre || attivo() || !mondo.giocando() || mondo.partita() || mondo.discorso() || $('dialog[open]') || performance.now() - ultimaDritta < 20000) return;
    const gia = (salvati._dritte ||= []), d = DRITTE.find((q) => !gia.includes(q.id) && q.quando()); if (!d) return;
    gia.push(d.id); salva(); ultimaDritta = performance.now(); mondo.avvisa(d.testo(), 9000);
  }

  // ---------- Il riquadro ----------
  const box = document.createElement('section'); box.id = 'guida'; box.hidden = true; box.setAttribute('aria-label', 'Tutorial, livello 0');
  box.innerHTML = `<p class="conto"><span></span><b></b></p><div class="tappe" aria-hidden="true">${'<i></i>'.repeat(CONTA)}</div><h2></h2><p class="testo" aria-live="polite"></p><div class="comandi"><button type="button" class="primario" id="guida-avanti"></button><button type="button" id="guida-salta">Salta il livello 0</button></div>`;
  let posa = null, adesso = null, riuscito = 0, ultimo = '';
  const attivo = () => salvati._guida && salvati._guida !== 'fine', indice = () => PASSI.findIndex((p) => p.id === salvati._guida), quale = (id) => PASSI.findIndex((p) => p.id === id);
  const spegni = () => { $$('.indicato').forEach((x) => x.classList.remove('indicato')); box.hidden = true; document.body.classList.remove('in-tutorial'); adesso = null; ultimo = ''; };
  function vaiA(i) { // il primo passo che serve, da i in poi
    if (!PASSI[i]?.dita && DITA.length) { salvati._dita = 1; if (salvati._soloDita) { delete salvati._soloDita; i = PASSI.length; } }
    while (PASSI[i]?.caso && (chiuso() || altro() || (aperto() && PASSI[i].fatto()))) i++;
    if (!PASSI[i]?.caso) delete salvati._rifai;
    salvati._guida = PASSI[i]?.id || 'fine'; salva(); riuscito = 0; adesso = PASSI[i] || null; if (!adesso) { ultimaDritta = performance.now(); spegni(); }
  }
  function misura() {
    if (!tre || !mondo.giocando()) return; const io = mondo.io, p = posa; posa = { x: io.x, z: io.z };
    const d = p ? Math.hypot(io.x - p.x, io.z - p.z) : 0; if (d < 15 && io.vel > .5 && !attivo()) { if (io.vel < 9) m.strada += d; else m.strada = 0; }
  }
  function aggiorna() {
    misura(); dritte();
    if (DITA.length && !salvati._dita && salvati._guida === 'fine' && mondo.giocando() && !casoAperto()) { salvati._soloDita = 1; salvati._guida = DITA[0].id; salva(); }
    if (!attivo() || (tre && !mondo.giocando())) { if (!box.hidden) spegni(); return; }
    if (!adesso || adesso.id !== salvati._guida) vaiA(Math.max(0, indice())); if (!adesso) return;
    // ha chiuso o abbandonato il caso: si torna dal cliente
    if (adesso.caso && PASSI.indexOf(adesso) > quale('ascolta') && !aperto() && fase() !== 'chiuso' && !riuscito) vaiA(quale('raggiungi'));
    if (!riuscito && adesso.fatto?.()) { riuscito = performance.now(); suona('giusto'); }
    if (riuscito && performance.now() - riuscito > 700) vaiA(PASSI.indexOf(adesso) + 1);
    if (adesso) disegna();
  }
  function disegna() {
    const dove = tre ? ['pannello', 'casi', 'mappa'].map($g).find((d) => d.open) || $('#hud .alto') : document.body, k = PASSI.filter((p) => p.caso).indexOf(adesso), n = k >= 0 ? k : adesso.dita ? -1 : CONTA;
    if (box.parentElement !== dove) { if (tre && dove === $('#hud .alto')) dove.prepend(box); else dove.append(box); }
    box.hidden = tre && !!mondo.partita(); document.body.classList.toggle('in-tutorial', !box.hidden);
    const testo = riuscito ? 'Fatto!' : adesso.testo(), chiave = adesso.id + testo, qui = tre && !$('dialog[open]') && !mondo.discorso() && meta(), d = qui ? Math.hypot(qui.x - mondo.io.x, qui.z - mondo.io.z) : 0;
    $('.conto b', box).textContent = d > 5 ? `${Math.round(d)} m` : '';
    if (chiave !== ultimo) { ultimo = chiave; box.classList.toggle('riuscito', !!riuscito); $('.conto span', box).textContent = adesso.caso ? `Livello 0: ${L0.titolo}` : adesso.dita ? 'Tutorial: i comandi a dito' : 'Tutorial'; $$('.tappe i', box).forEach((x, i) => { x.className = i < n || (i === n && riuscito) ? 'fatta' : i === n ? 'ora' : ''; });
      $('.tappe', box).hidden = !!adesso.dita; $('h2', box).textContent = adesso.titolo; $('.testo', box).innerHTML = testo; $('#guida-avanti', box).textContent = adesso.avanti || ''; $('#guida-avanti', box).hidden = !adesso.avanti; $('#guida-salta', box).hidden = !adesso.caso; }
    const sel = !riuscito && (typeof adesso.indica === 'function' ? adesso.indica() : adesso.indica), b = sel && $(sel);
    $$('.indicato').forEach((x) => { if (x !== b) x.classList.remove('indicato'); }); if (b) b.classList.add('indicato');
  }
  const meta = () => (tre && attivo() && !riuscito && adesso?.luogo ? mondo.posto(L0, adesso.luogo) : null);
  const torna = () => { if (tre && !$('dialog[open]')) $g('mondo').focus(); };
  $('#guida-avanti', box).onclick = () => { if (!adesso) return; suona('clic'); vaiA(PASSI.indexOf(adesso) + 1); aggiorna(); torna(); };
  $('#guida-salta', box).onclick = () => { suona('clic'); salvati._guida = 'fine'; delete salvati._rifai; if (!completato(L0)) salvati._saltato = 1; salva(); spegni(); if (tre) mondo.saltato(); else if (!location.hash) mostraCitta(); mondo?.avvisa('Si comincia dal livello 1. Il livello 0 resta in Livelli.'); torna(); };
  setInterval(aggiorna, 150);
  return { aggiorna, meta, DRITTE, get passo() { return adesso?.id; },
    // il solo luogo che conta adesso, per la colonna di luce: gli altri del caso restano spenti finché il tutorial guida
    luogo: () => (attivo() && adesso?.luogo ? { id: adesso.luogo, p: mondo.posto(L0, adesso.luogo), forte: true } : null),
    ricomincia() { if (altro()) { const no = `Prima finisci o abbandona «${casoAperto().titolo}».`; return mondo ? mondo.avvisa(no) : alert(no); } salvati._guida = PASSI[0].id; if (completato(L0)) salvati._rifai = 1; salva(); adesso = null; aggiorna(); } };
}
