// Il mondo: personaggio, telecamera, comandi, abitanti, mappa, e il legame con il caso (motore.js).
(async () => {
  const el = (id) => document.getElementById(id);
  const tela = el('mondo'), ADA = CASI.find((c) => c.id === 'menu-fantasma');
  ripulisci();
  const attuale = () => casoDi(casoAperto() || frontiera() || LIVELLI.at(-1)); // il caso aperto, oppure il prossimo livello
  let caso = attuale(), posti, menu = null, guida = null, bozza = null; // bozza: il personaggio che si sta creando
  const creaConMenu = (gioca) => creaMenu({ gioca, anteprima(e) { if (e && !bozza) giraEroe = 0; bozza = e; }, clic() { suono.accendi(); suono.suona('clic'); } });
  let giraEroe = 0;
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let grafica, citta; const sceltaGrafica = () => leggi(CHIAVE + ':grafica')?.livello; // vuota: il gioco sceglie da solo, e scende se il dispositivo fatica
  el('inizio').inert = true; splash.passo(55, 'Accendo il faro…'); await splash.respiro();
  try { grafica = new Grafica(tela, sceltaGrafica() || (matchMedia('(pointer:coarse)').matches ? 'media' : 'alta')); splash.passo(70, 'Costruisco l\'isola…'); await splash.respiro(); citta = costruisciCitta(grafica); splash.passo(88, 'Sveglio gli abitanti…'); await splash.respiro(); } catch (e) {
    console.error(e); splash.togli();
    el('inizio').dataset.senza = 'si'; el('inizio').classList.add('niente3d'); creaConMenu(() => {}).pronto();
    el('inizio-corpo').insertAdjacentHTML('beforebegin', '<p>Questo browser non riesce a mostrare il mondo 3D. La stessa storia si gioca nella versione senza 3D.</p>');
    return;
  }
  const stato = () => statoDi(caso), fase = (c) => salvati[c.id]?.fase, iniziato = avviato;
  // ---------- I casi nella città ----------
  // Ogni cliente aspetta accanto all'ingresso del suo palazzo. Console, Network, Elements, commit, edicola e agenzia sono luoghi comuni a tutti i casi.
  const sgombro = (x, z) => citta.muri.every((m) => x < m.x0 - .6 || x > m.x1 + .6 || z < m.z0 - .6 || z > m.z1 + .6) && citta.tondi.every(([a, b, r]) => Math.hypot(x - a, z - b) > r + .7);
  const postiDi = new Map(CASI.map((c) => {
    if (c === ADA) return [c, POSTI[c.id]];
    const comuni = POSTI[ADA.id], ing = citta.ingressi.find((q) => q.n === c.capitolo), gira = rad(PALAZZI[c.capitolo][2]), d = [Math.sin(gira), Math.cos(gira)], l = [Math.cos(gira), -Math.sin(gira)];
    const presi = [], accanto = (...prove) => { // chi sta in piedi vicino alla facciata, e il punto davanti da cui gli si parla
      for (const av of [0, 1, 2, -.8]) for (const k of prove) { const x = ing.x + l[0] * k + d[0] * av, z = ing.z + l[1] * k + d[1] * av, px = x + d[0] * 1.9, pz = z + d[1] * 1.9;
        if (sgombro(x, z) && sgombro(px, pz) && presi.every((q) => Math.hypot(q.sx - x, q.sz - z) > 2.4)) { const q = { sx: x, sz: z, x: px, z: pz, gira }; presi.push(q); return q; } }
      console.warn('nessun posto libero', c.id); return { sx: ing.x, sz: ing.z, x: ing.x + d[0] * 2, z: ing.z + d[1] * 2, gira }; };
    const r = { racconto: { ...accanto(-3.4, -4, -2.8, -4.8, -5.6), testo: `Parla con ${c.cliente.nome}`, nome: c.cliente.nome } };
    for (const q of c.luoghi) r[q.id] = q.id === 'codice' ? { ...accanto(3.4, 4, 2.8, 4.8, 5.6), testo: `Leggi ${q.nome}`, nome: q.nome }
      : q.id === 'testimone' ? { ...accanto(6.4, 7, 5.8, 7.6, -6.4, -7, -7.6, 8.4), testo: `Parla con: ${q.nome}`, nome: q.nome }
      : { ...comuni[q.id], nome: q.nome === NOMI_LUOGHI[q.id]?.[0] ? comuni[q.id].nome : `${q.nome} (${comuni[q.id].nome})`, testo: q.nome === NOMI_LUOGHI[q.id]?.[0] ? comuni[q.id].testo : `Guarda: ${q.nome}` };
    return [c, { ...r, giornale: comuni.giornale, accusa: comuni.accusa }];
  }));
  posti = postiDi.get(caso);
  function attiva(c) { caso = c; posti = postiDi.get(c); aggiornaObiettivo(); }
  const PARTENZA = { x: -78, z: 0, dir: rad(90) }, io = { ...PARTENZA, y: 0, passo: 0, vel: 0 };
  const cam = { yaw: io.dir, alto: rad(17), dist: 8.5, d: 8.5 };
  let giocando = false, tempo = 0, vicino = null, zona = '', partita = null, corsaTocco = false, parla = 0; // parla: da 0 a 1 quando si apre un dialogo, abbassa la mira e alza la scena
  Object.assign(io, { vy: 0, aTerra: true, staccato: 0, voglia: 0 });

  // ---------- Luoghi ancora da vedere ----------
  function segnali() {
    const g = guida?.luogo(); if (g) return caso === LIVELLI[0] ? [g] : []; // nel tutorial si accende solo il posto dove andare adesso
    const s = stato();
    if (ESERCIZI.includes(casoAperto()) || (s.fase !== 'chiuso' && !s.sospetti.length)) return [{ id: 'racconto', forte: true }];
    if (s.fase === 'riparazione') return [{ id: 'racconto', forte: true }];
    if (s.fase === 'chiuso') return [];
    return [{ id: 'giornale' }, ...caso.luoghi.map((l) => ({ id: l.id })), ...(s.visitati.length ? [{ id: 'accusa', forte: true }] : [])]
      .filter((q) => !s.visitati.includes(q.id));
  }
  function aggiornaObiettivo() {
    const s = stato(), chi = caso.cliente.nome, n = livelloDi(caso), a = casoAperto(), conta = `Livello ${n} ${disegnaStelle(voto(s))}`;
    const testo = ESERCIZI.includes(a) ? [`Da finire. ${nomeDi(a)}: ${a.titolo}.`, `Torna da ${chi} per finirlo.`]
      : s.fase === 'chiuso' ? ['Tutti i livelli sono completati. Il prossimo arriva con il prossimo capitolo.', `${stelleTotali()} stelle su ${stelleMassime}`]
      : !s.sospetti.length ? [`Livello ${n}: ${caso.titolo}.`, `${chi} ti aspetta sotto la colonna di luce. Da ${matchMedia('(pointer:coarse)').matches ? '«Menu», poi «Livelli»,' : '«Livelli»'} ci arrivi subito.`]
      : s.fase === 'riparazione' ? [`Torna da ${chi} e ripara il codice.`, conta]
      : s.visitati.length < 2 ? ['Cerca una prova: ogni luogo illuminato è un indizio.', conta]
      : ["Quando hai capito, fai l'accusa nella tua agenzia.", conta];
    el('obiettivo').innerHTML = `${s.sospetti.length && s.fase !== 'chiuso' ? `<em>${caso.titolo}</em>` : ''}${testo[0]}<small>${testo[1]}</small>`;
  }

  // ---------- Pannello dell'indagine ----------
  const pannello = el('pannello');
  const chiudi = () => { if (pannello.open) pannello.close(); };
  let timerAvviso;
  function avvisa(testo, quanto = 6000) { const a = el('avviso'); a.textContent = testo; a.classList.add('su'); clearTimeout(timerAvviso); timerAvviso = setTimeout(() => a.classList.remove('su'), quanto); }
  const opzioniVersione = { chiudi, cambia: () => aggiornaObiettivo(), vaiVersione: (v) => apriVersione(v) };
  function apriVersione(v) { const no = blocco(v); if (no) return avvisa(no); ferma(); if (!pannello.open) { pannello.showModal(); suono.suona('apri'); } mostraVersione(v, opzioniVersione); document.title = 'Agenzia del Codice'; pannello.scrollTop = 0; }
  function apri(luogo) {
    const no = blocco(caso); if (no) return avvisa(no);
    ferma();
    if (!pannello.open) { pannello.showModal(); suono.suona('apri'); }
    mostraCaso(caso, { apri: luogo, cambia: aggiornaObiettivo, chiudi, vaiVersione: apriVersione, avanti(c) { chiudi(); prossimo(c); }, rinascita: rinasce,
      dopoSospetto() { chiudi(); if (!guida?.luogo()) avvisa("L'indagine è aperta. Le colonne di luce segnano i luoghi da visitare."); },
      dopoAccusa() { chiudi(); if (!guida?.luogo()) avvisa(`Colpevole trovato: ${caso.sospettati.find((x) => x.id === caso.colpevole).nome}. Ora torna da ${caso.cliente.nome} e ripara il codice.`); } });
    document.title = 'Agenzia del Codice';
    pannello.scrollTop = 0;
  }
  let coda = false; // finita la storia, chiusa l'ultima lettera, partono i titoli di coda
  const titoli = () => { coda = false; scene.titoli(); mostraTitoli({ giocatore: true, fine: () => { scene.salta(); tela.focus(); } }); };
  // Fine di un livello: il palazzo rinasce, le stelle si accendono, poi si legge la soluzione
  function rinasce(c, voto, nuovo) {
    const leggi2 = () => { attiva(c); if (nuovo) esulta(c); apri('soluzione'); coda = tutto; }, tutto = nuovo && !frontiera() && salvati._festa !== ULTIMO;
    scene.rinascita(c, voto, nuovo, () => { if (!tutto) return leggi2(); salvati._festa = ULTIMO; salva(); scene.festa(leggi2); }); chiudi();
  }
  pannello.addEventListener('close', () => { suono.suona('chiudi'); ripulisci(); salva(); attiva(attuale()); mostraScadenze(); tela.focus(); if (coda) titoli(); });
  el('chiudi-pannello').onclick = chiudi;
  el('apri-taccuino').onclick = () => {
    if (partita) return avvisa('Prima finisci il minigioco, o esci.');
    const a = casoAperto(); if (ESERCIZI.includes(a)) return apriVersione(a);
    if (!a && !frontiera()) return avvisa('Nessun caso aperto: li hai risolti tutti. In Livelli puoi rigiocarne uno.');
    const s = stato();
    if (!iniziato(caso)) return avvisa(`Il taccuino è ancora bianco. Prima parla con ${caso.cliente.nome}.`);
    apri(s.aperto);
  };
  function apriRipasso() {
    if (partita) return avvisa('Prima finisci il minigioco, o esci.');
    if (!capitoliFatti().length) return avvisa(fraseRipasso());
    if (discorso) finisci(); ferma(); if (!pannello.open) { pannello.showModal(); suono.suona('apri'); } pannello.scrollTop = 0;
    const opzioni = { chiudi, cambia: mostraScadenze, vai(x) { if (ESERCIZI.includes(x)) return apriVersione(x); chiudi(); attiva(x); raggiungi(x); apri(null); } };
    mostraRipasso(opzioni); document.title = 'Agenzia del Codice';
  }
  function mostraScadenze() { const da = capitoliFatti().length > 0 && !ripassoFatto(); for (const id of ['apri-ripasso', 'menu-ripasso', 'apri-menu']) el(id).classList.toggle('da-fare', da); el('apri-ripasso').title = fraseRipasso(); }
  el('apri-ripasso').onclick = apriRipasso;
  archivio.addEventListener('close', () => { if (!pannello.open) tela.focus(); });

  function interagisci() {
    if (!vicino || inPausa() || scene.attiva) return;
    if (vicino.bici) return suBici();
    aPiedi();
    if (vicino.gioco) return presenta(vicino.gioco);
    if (vicino.segreto) return parlaSegreto(vicino.segreto);
    if (vicino.n) { ferma(); return apriManuale(vicino.n); }
    if (vicino.persona) return parlaAbitante(vicino.persona);
    if (vicino.id === 'racconto') return parlaCliente(vicino.caso);
    const s = stato();
    if (!iniziato(caso)) return avvisa(`Prima parla con ${caso.cliente.nome}, livello ${livelloDi(caso)}. In Livelli trovi come arrivarci subito.`);
    if (vicino.id === 'accusa' && s.fase !== 'indagine') return avvisa(`L'accusa è fatta. Ora torna da ${caso.cliente.nome}.`);
    apri(vicino.id);
  }
  el('azione').onclick = interagisci;
  const inPausa = () => !giocando || pannello.open || archivio.open || el('mappa').open || el('scheda').open || el('casi').open || el('audio').open || el('menu-gioco').open;

  const segreti = creaSegreti({ io, pezzi: citta.pezzi, persona, avvisa, calmo, suona: (n) => suono.suona(n) });
  // I palazzi dei livelli non completati sono in rovina. -1 è l'agenzia: si riaccende con il primo livello, qualunque sia
  const scene = creaScene({ io, citta, calmo, suona: (...a) => suono.suona(...a), stanza: (q = 'citta') => { stanzaScena = q; }, partenza: { x: -78, z: 0, dir: rad(90) }, curato: (n) => (n < 0 ? !!bozza || CASI.some(completato) : !CASI.some((c) => c.capitolo === n) || completato(CASI.find((c) => c.capitolo === n))),
    dietroEroe() { const a = rad(17), m = [io.x, io.y + 1.75, io.z]; return { dist: 8.5 * Math.cos(a), occhio: [m[0] - 8.5 * Math.cos(a), m[1] + 8.5 * Math.sin(a), m[2]], mira: [m[0], m[1] + .25, m[2]] }; } });
  const bici = creaBici({ io, pezzi: citta.pezzi, libero: (x, z) => sgombro(x, z) && bordo(x, z) < -3, suona: (...a) => suono.suona(...a) });
  const suBici = () => { if (partita || discorso || scene.attiva || inPausa()) return; if (io.bici) bici.scendi(); else bici.sali(); el('bici').setAttribute('aria-pressed', !!io.bici); el('tocchi').classList.toggle('pedala', !!io.bici); };
  const aPiedi = () => { if (io.bici) bici.scendi(); el('bici').setAttribute('aria-pressed', false); el('tocchi').classList.remove('pedala'); }; // per parlare, entrare in un minigioco o girare una scena si scende
  el('bici').onclick = suBici;
  let stanzaScena = 'citta';
  // Segreti che non si contano: la sequenza dei vecchi videogiochi (30 secondi di gravità lunare) e un saluto nella console
  const SEQUENZA = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'.split(' '); let battuti = [], luna = 0;
  function ascolta(e) { battuti = [...battuti, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10); if (battuti.join() === SEQUENZA.join()) { battuti = []; luna = tempo + 30; suono.suona('record'); avvisa('Gravità lunare per 30 secondi. Salta!'); } }
  console.log('%c Agenzia del Codice ', 'background:#14233a;color:#ffd257;font-size:18px;padding:6px', '\nUn detective guarda sempre nella console. Scrivi agenzia.indizio() e premi Invio.');
  window.agenzia = { indizio: () => segreti.indizio() || 'Hai già trovato tutti i segreti. Il gatto ti saluta.' };

  // ---------- Comandi ----------
  const tasti = new Set();
  const ferma = () => { tasti.clear(); mollaLeva(); giro.id = null; dita.clear(); pizzico = null; };
  addEventListener('keydown', (e) => {
    if (inPausa() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (scene.attiva) { if (e.code === 'Escape') scene.salta(); else if ((e.code === 'Space' || e.code === 'Enter') && e.target.id !== 'cinema-salta') { if (scene.tocco && !e.repeat) scene.avanti(); } else return; e.preventDefault(); return; }
    if (discorso) { if (e.code === 'Escape') { finisci(); e.preventDefault(); } const n = Number(e.key), b = $$('#dialogo-scelte button')[n - 1]; if (n && b) { b.click(); e.preventDefault(); } if (/^Arrow(Up|Down)$/.test(e.code)) { const l = $$('#dialogo-scelte button'), i = l.indexOf(document.activeElement); l[(i + (e.code === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus(); e.preventDefault(); } return; }
    if (!e.repeat) ascolta(e);
    if (e.code === 'KeyL' || e.code === 'KeyC') { el('apri-casi').click(); return; }
    if (e.code === 'KeyE' || (e.code === 'Enter' && document.activeElement === tela)) { if (!e.repeat) interagisci(); e.preventDefault(); return; }
    if (e.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') { if (!e.repeat) salta(); e.preventDefault(); return; }
    if (e.code === 'KeyB') { if (!e.repeat) suBici(); return; }
    if (e.code === 'KeyM') { el('apri-mappa').click(); return; }
    if (e.code === 'KeyR') { el('apri-ripasso').click(); return; }
    if (e.code === 'KeyT') { el('apri-taccuino').click(); return; }
    if (/^(Arrow|Key[WASD]$|Shift)/.test(e.code)) { tasti.add(e.code); if (e.code.startsWith('Arrow')) e.preventDefault(); }
  });
  addEventListener('keyup', (e) => tasti.delete(e.code));
  addEventListener('blur', () => tasti.clear());
  // Sul telefono: la levetta è fissa in basso a destra e cammina; ogni altro dito guarda intorno; due dita insieme avvicinano o allontanano la camera.
  // gesti: quanto si è camminato, girato e ingrandito con le dita, per il tutorial dei dispositivi touch.
  const leva = { x: 0, y: 0, id: null }, giro = { id: null }, dita = new Map(), gesti = { cammino: 0, giro: 0, zoom: 0 }; let pizzico = null;
  const centroLeva = () => { const r = el('leva').getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, R: r.width * .42 } : null; };
  const sullaLeva = (e) => { const c = centroLeva(); return !!c && Math.hypot(e.clientX - c.x, e.clientY - c.y) < c.R * 1.8; };
  const apertura = () => { const [a, b] = [...dita.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  function muoviLeva(e) {
    const c = centroLeva(); if (!c) return; const dx = e.clientX - c.x, dy = e.clientY - c.y, d = Math.hypot(dx, dy), l = Math.max(c.R, d);
    leva.x = dx / l; leva.y = dy / l; leva.corre = d > c.R * (leva.corre ? 1.15 : 1.45); // oltre il bordo si corre
    el('leva').classList.toggle('corre', leva.corre); el('leva').firstElementChild.style.transform = `translate(${leva.x * c.R}px,${leva.y * c.R}px)`;
  }
  const mollaLeva = () => { leva.id = null; leva.x = leva.y = 0; leva.corre = false; const l = el('leva'); l.classList.remove('attiva', 'corre'); l.firstElementChild.style.transform = ''; };
  tela.addEventListener('pointerdown', (e) => {
    if (inPausa() || discorso || scene.attiva) return;
    tela.focus(); tela.setPointerCapture(e.pointerId);
    if (e.pointerType !== 'mouse' && leva.id === null && sullaLeva(e)) { leva.id = e.pointerId; el('leva').classList.add('attiva'); muoviLeva(e); return; }
    dita.set(e.pointerId, { x: e.clientX, y: e.clientY }); giro.id = e.pointerId;
    if (dita.size === 2) pizzico = { d: apertura(), dist: cam.dist };
  });
  tela.addEventListener('pointermove', (e) => {
    if (e.pointerId === leva.id) { muoviLeva(e); return; }
    const p = dita.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (dita.size >= 2) { // due dita: avvicinarle allontana la camera come in una foto, allargarle la avvicina
      const d = apertura(); if (pizzico && pizzico.d > 20 && d > 20) { const prima = cam.dist; cam.dist = limita(pizzico.dist * pizzico.d / d, 4, 22); gesti.zoom += Math.abs(Math.log(cam.dist / prima)); }
    } else { cam.yaw -= dx * .0052; cam.alto = limita(cam.alto + dy * .004, rad(-6), rad(66)); gesti.giro += Math.abs(dx * .0052); giro.ultimo = tempo; }
  });
  const lascia = (e) => {
    if (e.pointerId === leva.id) mollaLeva();
    if (dita.delete(e.pointerId)) { if (dita.size < 2) pizzico = null; if (dita.size === 2) pizzico = { d: apertura(), dist: cam.dist }; giro.id = dita.size ? [...dita.keys()].at(-1) : null; }
  };
  addEventListener('gesturestart', (e) => { if (e.target.closest?.('#hud, #mondo')) e.preventDefault(); }); // Safari su iPhone: il pizzico sul gioco muove la camera, non ingrandisce la pagina
  tela.addEventListener('pointerup', lascia); tela.addEventListener('pointercancel', lascia); tela.addEventListener('lostpointercapture', lascia); tela.addEventListener('contextmenu', (e) => e.preventDefault());
  tela.addEventListener('wheel', (e) => { if (inPausa()) return; e.preventDefault(); cam.dist = limita(cam.dist * Math.exp(e.deltaY * .0012), 4, 22); }, { passive: false });

  // ---------- Movimento ----------
  function urta(p, r) {
    const piani = partita ? partita.piani().filter((q) => p.y !== undefined && p.y < q.y - .5).map((q) => ({ x0: q.x - q.w / 2, x1: q.x + q.w / 2, z0: q.z - q.d / 2, z1: q.z + q.d / 2, h: q.y })) : [];
    for (const m of piani.length ? [...citta.muri, ...piani] : citta.muri) {
      if (p.y >= m.h - .3) continue; // ci sei sopra
      const x = limita(p.x, m.x0, m.x1), z = limita(p.z, m.z0, m.z1), dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 0) { p.x = x + (dx / d) * r; p.z = z + (dz / d) * r; }
      else { const q = [[p.x - m.x0, 'x', m.x0 - r], [m.x1 - p.x, 'x', m.x1 + r], [p.z - m.z0, 'z', m.z0 - r], [m.z1 - p.z, 'z', m.z1 + r]].sort((a, b) => a[0] - b[0])[0]; p[q[1]] = q[2]; }
    }
    for (const [cx, cz, cr] of citta.tondi) { if (cr >= .5 && cr < 1 && p.y - quota(p.x, p.z) > .8) continue; const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz); if (d < cr + r && d > 0) { p.x = cx + (dx / d) * (cr + r); p.z = cz + (dz / d) * (cr + r); } }
    for (let i = 0; i < 3 && bordo(p.x, p.z) > -2.4; i++) { const s = bordo(p.x, p.z), gx = bordo(p.x + .1, p.z) - bordo(p.x - .1, p.z), gz = bordo(p.x, p.z + .1) - bordo(p.x, p.z - .1), l = Math.hypot(gx, gz) || 1; p.x -= (gx / l) * (s + 2.4); p.z -= (gz / l) * (s + 2.4); }
  }
  // l'altezza del piano sotto i piedi: terreno, tetti bassi, pedane dei minigiochi
  function suolo(x, z, y) {
    let g = quota(x, z);
    for (const m of citta.muri) if (y >= m.h - .3 && x > m.x0 - .2 && x < m.x1 + .2 && z > m.z0 - .2 && z < m.z1 + .2) g = Math.max(g, m.h);
    if (partita) for (const q of partita.piani()) if (y >= q.y - .5 && Math.abs(x - q.x) < q.w / 2 + .25 && Math.abs(z - q.z) < q.d / 2 + .25) g = Math.max(g, q.y);
    return g;
  }
  const salta = () => { io.voglia = .14; }; // il salto vale anche se premi un attimo prima di toccare terra
  const versoAngolo = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  function muovi(dt) {
    const giu = (...k) => k.some((q) => tasti.has(q));
    let dx = leva.x + (giu('KeyD', 'ArrowRight') ? 1 : 0) - (giu('KeyA', 'ArrowLeft') ? 1 : 0), dy = -leva.y + (giu('KeyW', 'ArrowUp') ? 1 : 0) - (giu('KeyS', 'ArrowDown') ? 1 : 0);
    const l = Math.hypot(dx, dy), corre = corsaTocco || leva.corre || giu('ShiftLeft', 'ShiftRight');
    if (leva.id !== null) gesti.cammino += (io.vel || 0) * dt;
    const voluta = l > .12 ? Math.min(l, 1) * (io.bici ? (corre ? 24 : 17) : corre ? 13 : 7.5) : 0;
    io.vel += (voluta - io.vel) * Math.min(1, dt * (io.bici ? (voluta > io.vel ? 1.5 : 2.6) : 10)); // la bici prende velocità piano, e piano si ferma
    if (voluta) {
      const s = Math.sin(cam.yaw), c = Math.cos(cam.yaw); dx /= l; dy /= l;
      const a = Math.atan2(s * dy - c * dx, c * dy + s * dx);
      const prima = io.dir; io.dir = versoAngolo(io.dir, a, Math.min(1, dt * (io.bici ? 4.2 : 12))); if (io.bici && dt) io.curva = limita((io.dir - prima) / dt * -.1, -.3, .3);
      if (giro.id === null && tempo - (giro.ultimo || -9) > 1) cam.yaw -= dx * dt * 1.15; // la telecamera segue le curve
    }
    if (!voluta) io.curva = 0; io.piega = (io.piega || 0) + ((io.bici ? (io.curva || 0) * Math.min(1, io.vel / 12) : 0) - (io.piega || 0)) * Math.min(1, dt * 6);
    if (io.vel > .05) {
      const n = Math.ceil((io.vel * dt) / .3), x0 = io.x, z0 = io.z;
      for (let i = 0; i < n; i++) { io.x += (Math.sin(io.dir) * io.vel * dt) / n; io.z += (Math.cos(io.dir) * io.vel * dt) / n; urta(io, io.bici ? .65 : .45); }
      if (io.bici) { const fatti = Math.hypot(io.x - x0, io.z - z0), scatto = Math.floor(bici.pedali * 2); if (fatti < io.vel * dt * .55) io.vel *= .8; /* contro un muro si rallenta */ bici.avanza(fatti); if (io.aTerra && Math.floor(bici.pedali * 2) !== scatto) suono.suona('catena'); }
      const piede = Math.floor(io.passo / Math.PI); io.passo += io.vel * dt * 1.5; if (!io.bici && io.aTerra && io.vel > 1.5 && Math.floor(io.passo / Math.PI) !== piede) suono.suona('passo', io.y < quota(io.x, io.z) + .2 && suErba() ? 'erba' : 'strada');
    }
    const g = suolo(io.x, io.z, io.y);
    io.voglia -= dt; io.staccato = io.aTerra ? 0 : io.staccato + dt;
    if (io.voglia > 0 && (io.aTerra || (io.staccato < .1 && io.vy <= 0))) { io.vy = io.bici ? 6.4 : 8.6; io.aTerra = false; io.staccato = 1; io.voglia = 0; suono.suona('salta'); }
    if (io.aTerra && io.y - g > .4) { io.aTerra = false; io.vy = 0; io.staccato = 0; }
    if (io.aTerra) io.y += (g - io.y) * Math.min(1, dt * (io.bici ? 32 : 14));
    else { io.vy -= (tempo < luna && !partita ? 7 : 22) * dt; io.y += io.vy * dt; if (io.y <= g && io.vy <= 0) { if (io.vy < -5) suono.suona('atterra'); io.y = g; io.vy = 0; io.aTerra = true; } }
  }
  // La telecamera sta dietro la testa; se c'è un muro in mezzo si avvicina
  const dietro = (alto) => [-Math.sin(cam.yaw) * Math.cos(alto), Math.sin(alto), -Math.cos(cam.yaw) * Math.cos(alto)];
  function spazio(testa, v, fino = cam.dist) {
    for (let k = .6; k < fino; k += .3) {
      const x = testa[0] + v[0] * k, y = testa[1] + v[1] * k, z = testa[2] + v[2] * k;
      if (y < quota(x, z) + .3 || citta.muri.some((m) => x > m.x0 - .35 && x < m.x1 + .35 && z > m.z0 - .35 && z < m.z1 + .35 && y < m.h + .3)) return Math.max(.9, k - .4);
    }
    return fino;
  }
  function inquadra(dt) {
    cam.y = Math.abs((cam.y ?? io.y) - io.y) > 6 ? io.y : (cam.y ?? io.y) + (io.y - (cam.y ?? io.y)) * Math.min(1, dt * 7);
    cam.bici = (cam.bici || 0) + ((io.bici ? 1 : 0) - (cam.bici || 0)) * Math.min(1, dt * 2.5); const testa = [io.x, cam.y + 1.75 + cam.bici * .15, io.z], v = dietro(cam.alto), d = spazio(testa, v, cam.dist * (1 + cam.bici * .22));
    cam.d += (d - cam.d) * (d < cam.d ? 1 : Math.min(1, dt * 4));
    return { occhio: testa.map((q, i) => q + v[i] * cam.d), mira: [testa[0], testa[1] + .25 - 2.1 * parla, testa[2]] };
  }

  // ---------- Persone ----------
  const P = citta.pezzi; let occhioOra = [0, 0, 0];
  // Le misure sono in metri, per una persona alta circa 1,95 col cappello. arto(): un segmento appeso a un'articolazione, girato in avanti di un angolo
  function persona(lista, { x, y, z, dir, passo = 0, vel = 0, abito, calzoni = '#2c3550', pelle = '#d9a27c', testa, cappello, k = 1, seduta = false, aria = false, nastro = '#c8402f', sesso, capelli = 'corti', tipo = 'detective', occhiali = false, mogio = false, saluta = 0, pedali = null }) {
    const c = Math.cos(dir), s = Math.sin(dir), forza = Math.min(vel / 6, 1.35), corre = limita((vel - 7.5) / 5, 0, 1), fase = x * 1.7 + z * 2.3, respiro = calmo ? 0 : Math.sin(tempo * 1.9 + (vel ? 0 : fase)) * .006, fermo = vel < .3;
    const su = calmo || aria ? 0 : Math.abs(Math.cos(passo)) * .06 * Math.min(vel / 6, 1) + (seduta ? -.36 : 0) + (pedali === null ? 0 : .05), piega = pedali !== null ? .34 : seduta || aria ? 0 : forza * .07 + corre * .10 + (mogio ? .13 : 0), E = MATERIA.stoffa, C = MATERIA.pelle;
    const vicina = Math.hypot(x - occhioOra[0], z - occhioOra[2]) < 26; // da lontano i dettagli del viso non si vedono
    const metti = (m, hex, lx, ly, lz, sx, sy, sz, rx = 0, mat = 0) => lista.push({ maglia: m, tinta: colore(hex), mat, m: M.oggetto(x + (lx * c + lz * s) * k, y + (ly + su) * k, z + (-lx * s + lz * c) * k, dir, sx * k, sy * k, sz * k, rx) });
    const arto = (hex, lx, jy, jz, ang, lungo, r, mat) => { const gy = -Math.cos(ang) * lungo, gz = Math.sin(ang) * lungo; metti(P.arto, hex, lx, jy + gy / 2, jz + gz / 2, r, lungo + r * .9, r, -ang, mat); return [jy + gy, jz + gz]; };
    const f = sesso === 'f', spalla = f ? .25 : .285, av = (h) => (h - .9) * piega; // il busto si inclina in avanti quando corre
    for (const q of [-1, 1]) {
      const ph = passo + (q > 0 ? 0 : Math.PI), coscia = seduta ? 1.5 : aria ? (q > 0 ? .95 : -.25) : Math.sin(ph) * .62 * forza, ginocchio = seduta ? 1.5 : aria ? (q > 0 ? 1.25 : .7) : Math.max(0, Math.sin(ph + 2)) * (1 + corre * .5) * forza;
      let gambe = [coscia, coscia - ginocchio]; if (pedali !== null) { const g = pedali + (q > 0 ? 0 : Math.PI); gambe = piegaArto(.32 + Math.cos(g) * .15 + .09 - .05 - .88, .18 + Math.sin(g) * .15 - .03, .42, .38, 1); }
      const [gy, gz] = arto(calzoni, q * .115, .88, 0, gambe[0], .42, .098, E), [cy, cz] = arto(calzoni, q * .115, gy, gz, gambe[1], .38, .078, E), piede = pedali !== null ? 0 : limita(gambe[1] * .7, -1.1, .5);
      metti(P.scarpa, '#2a2126', q * .12, cy - .005 + Math.abs(piede) * .03, cz + .06, .085, .1, .165, -piede * .8, MATERIA.legno);
      const manubrio = pedali !== null && piegaArto(1.07 - .05 - 1.4, .40 - av(1.4), .3, .26, -1), alza = saluta > 1 || (saluta && q > 0), ba = manubrio ? manubrio[0] : alza ? 2.65 + Math.sin(tempo * 9 + q) * .2 : seduta ? .5 : aria ? .9 : -Math.sin(ph) * .7 * forza + (fermo && !calmo ? Math.sin(tempo * 1.1 + fase + q) * .035 : 0), bb = manubrio ? manubrio[1] : alza ? ba + .25 + Math.sin(tempo * 9 + q + .8) * .3 : seduta ? 1.25 : aria ? 1.5 : ba + .2 + forza * .25 + corre * .85;
      const [ey, ez] = arto(abito, q * spalla, 1.4, av(1.4), ba, .3, .078, E), [my, mz] = arto(abito, q * (spalla + .012), ey, ez, bb, .26, .064, E); metti(P.arto, pelle, q * (spalla + .012), my - Math.cos(bb) * .06, mz + Math.sin(bb) * .06, .05, .16, .058, -bb, C);
    }
    // cappotto: busto, falda che segue il passo, cintura, bottoni, colletto
    const coda = pedali !== null ? -.12 : seduta ? 0 : forza * .16 + corre * .22 + (calmo ? 0 : Math.sin(passo * 2) * .05 * forza + Math.sin(tempo * 1.5 + fase) * .015);
    metti(f ? P.vitino : P.busto, abito, 0, .9, 0, (f ? .25 : .29) + respiro, .64, (f ? .185 : .2) + respiro, piega, E);
    if (!seduta) metti(f ? P.gonna : P.falda, abito, 0, .93, 0, f ? .25 : .285, f ? .46 : .44, (f ? .19 : .205) + forza * .03, coda, E);
    metti(P.disco, '#3a2c22', 0, .9, pedali === null ? 0 : .012, f ? .266 : .28, .06, f ? .204 : .208, pedali === null ? piega : .1, MATERIA.legno); metti(P.disco, '#2a2126', 0, 1.49, av(1.49), .135, .075, .12, piega, E);
    if (vicina) { metti(P.cubo, '#e0b24a', 0, .93, f ? .206 : .21, .07, .055, .02, 0, MATERIA.metallo); for (const h of [1.04, 1.17, 1.3]) metti(P.pallina, '#2a2126', .055, h, (f ? .172 : .192) + av(h), .016, .016, .01); }
    // testa
    const T = av(1.7) * 1.1, H = respiro * 1.5, te = (m, hex, lx, ly, lz, sx, sy, sz, rx = 0, mat = 0) => metti(m, hex, lx, ly + H, lz + T, sx, sy, sz, rx, mat);
    metti(P.arto, pelle, 0, 1.52, av(1.52), .075, .2, .075, 0, C); te(P.testa, pelle, 0, 1.69, .01, .215, .25, .218, 0, C);
    const scuro = pelle === '#6f452f' || pelle === '#8d5a3c', ciglia = testa && testa !== '#d9dde4' ? testa : '#3b2a22';
    if (vicina) {
      const chiude = !calmo && (tempo * .9 + Math.abs(fase)) % 4.3 < .13 ? .12 : 1;
      for (const q of [-1, 1]) { te(P.pallina, '#f6f1ea', q * .08, 1.712, .2, .046, .055 * chiude, .024); te(P.pallina, '#2b1d18', q * .077, 1.71, .216, .027, .037 * chiude, .013); if (chiude === 1) te(P.pallina, '#ffffff', q * .077 + .01, 1.725, .227, .008, .009, .005);
        te(P.cubo, ciglia, q * .082, 1.797, .203, .07, .018, .02, 0, E); te(P.pallina, pelle, q * .212, 1.69, 0, .034, .055, .04, 0, C); }
      te(P.pallina, pelle, 0, 1.655, .222, .026, .028, .03, 0, C); te(P.sorriso, scuro ? '#4a1f1c' : '#8f3d38', 0, 1.573, .2135, .068, .06, .05, .12);
    } else for (const q of [-1, 1]) te(P.pallina, '#2b1d18', q * .078, 1.71, .206, .03, .038, .02);
    if (testa) { te(P.palla, testa, 0, 1.775, -.045, .236, .2, .225, 0, E); te(P.palla, testa, 0, 1.68, -.075, .222, .19, .175, 0, E); if (!cappello) { te(P.palla, testa, .05, 1.875, .1, .165, .07, .12, .25, E); te(P.palla, testa, -.1, 1.86, .09, .1, .07, .11, .3, E); } for (const q of [-1, 1]) te(P.pallina, testa, q * .205, 1.75, .04, .03, .085, .05, 0, E); }
    if (testa && capelli === 'lunghi') { te(P.palla, testa, 0, 1.47, -.14, .245, .4, .12, .06, E); for (const q of [-1, 1]) te(P.palla, testa, q * .2, 1.5, -.02, .065, .28, .1, 0, E); }
    if (testa && capelli === 'caschetto') { te(P.palla, testa, 0, 1.63, -.1, .265, .23, .18, 0, E); for (const q of [-1, 1]) te(P.palla, testa, q * .215, 1.64, .03, .06, .18, .12, 0, E); }
    if (testa && capelli === 'coda') { te(P.pallina, '#c8402f', 0, 1.77, -.275, .05, .05, .04, 0, E); te(P.palla, testa, 0, 1.6, -.35 - coda * .2, .075, .22, .075, .25 + coda, E); }
    if (testa && capelli === 'ricci') for (const [a, b2, c2, r] of [[-.19, 1.77, .02, .12], [.19, 1.77, .02, .12], [-.12, 1.89, .06, .12], [.12, 1.89, .06, .12], [0, 1.93, -.02, .13], [0, 1.86, .13, .1], [-.17, 1.63, -.13, .12], [.17, 1.63, -.13, .12], [0, 1.6, -.18, .14], [0, 1.8, -.2, .13]]) te(P.palla, testa, a, b2, c2, r, r, r, 0, E);
    if (occhiali) { for (const q of [-1, 1]) { for (const g of [-1, 1]) { te(P.cubo, '#14233a', q * .088, 1.713 + g * .057, .226, .134, .014, .016); te(P.cubo, '#14233a', q * .088 + g * .062, 1.713, .226, .014, .12, .016); } te(P.cubo, '#14233a', q * .208, 1.73, .1, .014, .016, .25); } te(P.cubo, '#14233a', 0, 1.725, .234, .05, .014, .016); }
    if (cappello && tipo === 'basco') { te(P.palla, cappello, .05, 1.92, -.02, .3, .1, .29, -.08, E); te(P.arto, cappello, .05, 2.03, -.02, .016, .07, .016, 0, E); te(P.disco, cappello, 0, 1.845, -.02, .228, .05, .228, 0, E); }
    else if (cappello && tipo === 'berretto') { te(P.palla, cappello, 0, 1.845, -.03, .25, .175, .25, 0, E); te(P.palla, cappello, 0, 1.86, .22, .17, .022, .17, .12, E); te(P.pallina, cappello, 0, 2.02, -.03, .022, .016, .022, 0, E); }
    else if (cappello) { te(P.feltro, cappello, 0, 1.83, -.01, .42, .4, .42, -.04, E); te(P.disco, nastro, 0, 1.855, -.01, .254, .055, .254, -.04, E); }
  }
  const GENTE = [[-60, 7.1, 18, 7.1], [50, -7.2, -8, -7.2], [-20, -6.9, -62, -6.9], [-60, -71.2, 30, -71.2], [28, -60.8, -8, -60.8], [-8.6, -52, -8.6, -26], [36, 73.6, 58, 73.6], [-38, 60, -24, 73], [-58, 60, -38, 59], [80, -70, 99, -70], [38, 6.9, 56, 6.9]].map(([x0, z0, x1, z1], i) => ({
    x0, z0, x1, z1, l: Math.hypot(x1 - x0, z1 - z0), v: 1.3 + (i % 4) * .22, t: i * 17.3,
    abito: ['#4f7f95', '#b5615a', '#6f8f5f', '#8a6aa8', '#c98f4a', '#4a5f8f'][i % 6], ...ABITANTI[i], k: i * 17.3, salto: 0, testa: ['#3b2a22', '#6b4a35', '#1f1c22', '#a8693c'][i % 4], pelle: ['#d9a27c', '#8d5a3c', '#eec1a0', '#6f452f'][(i * 3) % 4], aspetto: { Corrado: { cappello: '#2f5d62' }, Tina: { cappello: '#c8402f' } }[ABITANTI[i].nome] }));
  // Chi è rimasto: ha il suo posto scritto in persone.js. Sta in piedi (qui), in panchina (siede) o passeggia (via)
  ABITANTI.forEach((q, i) => { const posto = q.qui || q.siede; if (!posto && !q.via) return; const [x0, z0, x1, z1] = q.via || [posto[0], posto[1], posto[0], posto[1]];
    GENTE.push({ x0, z0, x1, z1, l: Math.hypot(x1 - x0, z1 - z0), v: q.passo || 1.25, k: i * 5.3, salto: 0, pelle: ['#d9a27c', '#eec1a0', '#8d5a3c', '#6f452f'][(i * 3) % 4], ...q, posto, gira: rad(posto?.[2] ?? 0) }); });
  for (const g of GENTE) if (g.con) { const q = GENTE.find((y) => y.nome === g.con); g.gira = Math.atan2(q.x0 - g.x0, q.z0 - g.z0); } // chi chiacchiera si guarda in faccia
  const COPPIE = Object.entries(SCAMBI).map(([nome, q]) => ({ a: GENTE.find((g) => g.nome === nome), b: GENTE.find((g) => g.nome === q.con), ...q, n: 0, poi: 0 }));
  // Chi torna in città: uno per ogni livello completato, e passeggia davanti al palazzo riparato
  for (const c of CASI) { const r = ritornoDi(c); if (!r) continue;
    const n = c.capitolo, ing = citta.ingressi.find((q) => q.n === n), gira = rad(PALAZZI[n][2]), d = [Math.sin(gira), Math.cos(gira)], l = [Math.cos(gira), -Math.sin(gira)], punto = (av, k) => [ing.x + d[0] * av + l[0] * k, ing.z + d[1] * av + l[1] * k];
    const libero = (av, a, b) => { for (let k = a; k <= b; k += .5) if (!sgombro(...punto(av, k))) return false; return true; };
    let via = null; for (const lungo of [10, 7, 4, 2]) for (const av of [4.4, 5.2, 3.6, 6, 3, 2.4, 7]) for (const a of [-lungo / 2, -lungo, 0, 2, -lungo - 2]) if (!via && libero(av, a, a + lungo)) via = [...punto(av, a), ...punto(av, a + lungo)];
    if (!via) { console.warn('nessun posto per passeggiare', n); continue; }
    const [x0, z0, x1, z1] = via; GENTE.push({ x0, z0, x1, z1, l: Math.hypot(x1 - x0, z1 - z0), v: 1.1 + (n % 5) * .13, k: n * 7.3, salto: 0, nome: r[0], mestiere: r[1], frasi: [r[2]], cap: n, torna: n, tono: 48 + (n * 11) % 23,
      abito: ['#7d8799', '#a8633f', '#4f9158', '#8f4a6a', '#3f6a8f', '#c98f4a', '#5a5f8f'][n % 7], testa: ['#1f1c22', '#8a3f2a', '#e0c27a', '#6b4a35', '#8a8a92'][n % 5], capelli: ['corti', 'coda', 'ricci', 'caschetto', 'lunghi'][(n * 2) % 5], occhiali: n % 4 === 0, pelle: ['#eec1a0', '#8d5a3c', '#d9a27c', '#6f452f'][(n * 3) % 4], calzoni: ['#394561', '#4a3b34', '#3a4a3c'][n % 3] }); }
  const inCitta = (g) => !g.torna || completato(CASI.find((c) => c.capitolo === g.torna) || ADA), presenti = () => GENTE.filter((g) => g.qui);
  const zoneDi = (g) => (g.cap ? [g.cap] : QUARTIERI.filter((z) => g.zone.includes(z.nome)).flatMap((z) => z.capitoli));
  // triste finché più di metà del suo quartiere è in rovina
  const triste = (g) => { if (g.cap) return false; const l = CASI.filter((c) => c.capitolo && zoneDi(g).includes(c.capitolo)); return l.length > 0 && l.filter(completato).length * 2 < l.length; };
  let rientri = 0; // si ricontrolla ogni mezzo secondo: basta e avanza
  function chiCe(dt) { rientri -= dt; if (rientri > 0) return; rientri = .5; for (const g of GENTE) { g.qui = inCitta(g); g.mogio = triste(g); } }
  // dopo una rinascita, chi è lì intorno festeggia
  function esulta(c) { const [x, z] = PALAZZI[c.capitolo]; rientri = 0; chiCe(1); for (const g of presenti()) { const p = dove(g); if (Math.hypot(p.x - x, p.z - z) < 48) { g.salto = 2 + Math.random(); g.saluto = { t: acaso(EVVIVA), fino: tempo + 4 + Math.random() * 2 }; } } }
  const dove = (g) => { if (g.posto) return { x: g.x0, z: g.z0, dir: g.gira }; const k = (g.k * g.v) % (g.l * 2), via = k < g.l, q = (via ? k : g.l * 2 - k) / g.l; return { x: g.x0 + (g.x1 - g.x0) * q, z: g.z0 + (g.z1 - g.z0) * q, dir: Math.atan2((g.x1 - g.x0) * (via ? 1 : -1), (g.z1 - g.z0) * (via ? 1 : -1)) }; };
  function muoviAbitanti(dt) { // camminano, si fermano se ti avvicini, salutano
    chiCe(dt); if (scene.festeggia) for (const g of GENTE) if (g.salto < .2) g.salto = 1 + Math.random();
    for (const g of presenti()) {
      const p = dove(g), d = Math.hypot(p.x - io.x, p.z - io.z); g.fermo = giocando && !partita && (d < (g.fermo ? 6 : 5) || discorso?.persona === g); if (!g.fermo) g.k += dt * (g.mogio ? .7 : 1); if (g.salto > 0) g.salto = Math.max(0, g.salto - dt);
      if (giocando && d < 7 && !g.saluto && !partita) { g.saluto = { t: acaso((g.mogio ? SALUTI_PRIMA : SALUTI).map((x) => x.replace('detective', eroe().nome)).filter((x) => eroe().cappello !== 'nessuno' || !/cappello/.test(x))), fino: tempo + 2.2 }; } else if (d > 18) g.saluto = null;
    }
    if (giocando && !partita && !discorso) for (const c of COPPIE) { // le chiacchiere delle coppie, da lontano quanto basta per sentirle
      const d = Math.hypot(c.a.x0 - io.x, c.a.z0 - io.z); if (tempo < c.poi || d > 17 || d < 6.5) continue;
      const l = c.a.mogio ? c.prima : c.dopo, q = l[(c.n >> 1) % l.length][c.n % 2], g = c.n % 2 ? c.b : c.a; g.battuta = { t: q, fino: tempo + 2.8 }; c.n++; c.poi = tempo + (c.n % 2 ? 2.9 : 6); }
  }
  function abitanti(lista) {
    const chiuso = completato(ADA), verso = (x, z) => Math.atan2(io.x - x, io.z - z), dondola = calmo ? 0 : Math.sin(tempo * 2) * .03;
    persona(lista, { x: 28, y: dondola, z: 9.4, dir: Math.hypot(io.x - 28, io.z - 9.4) < 14 ? verso(28, 9.4) : Math.PI, abito: '#3f8f7a', testa: '#8a3f2a', pelle: '#e0ac86' });
    persona(lista, { x: 74.2, y: -dondola, z: 60.8, dir: Math.hypot(io.x - 74, io.z - 61) < 14 ? verso(74.2, 60.8) : 0, abito: '#c8702f', cappello: '#394561', pelle: '#8d5a3c' });
    for (const c of CASI) { if (c === ADA) continue; const p = postiDi.get(c).racconto, d = Math.hypot(p.sx - io.x, p.sz - io.z); if (d > 95) continue;
      const { abito, testa, cappello } = c.cliente; persona(lista, { x: p.sx, y: quota(p.sx, p.sz) + (c.capitolo % 2 ? dondola : -dondola), z: p.sz, dir: d < 12 ? verso(p.sx, p.sz) : p.gira, abito, testa, cappello, pelle: ['#d9a27c', '#8d5a3c', '#eec1a0', '#6f452f'][c.capitolo % 4], calzoni: ['#2c3550', '#4a3b34', '#3a4a3c'][c.capitolo % 3] }); }
    if (caso !== ADA) { // il testimone e il leggio con il file, solo per il caso aperto
      const q = posti.testimone, k = posti.codice;
      if (q) persona(lista, { x: q.sx, y: quota(q.sx, q.sz) - dondola, z: q.sz, dir: Math.hypot(q.sx - io.x, q.sz - io.z) < 12 ? verso(q.sx, q.sz) : q.gira, abito: '#7d8799', cappello: caso.capitolo % 2 ? '#5d3d22' : undefined, testa: '#4a3b34', pelle: ['#eec1a0', '#d9a27c', '#8d5a3c'][caso.capitolo % 3], calzoni: '#394561' });
      const y = quota(k.sx, k.sz), pezzo = (hex, a, b, sx, sy, sz, rx = 0) => lista.push({ maglia: P.cubo, tinta: colore(hex), m: M.oggetto(k.sx + Math.sin(k.gira) * b, y + a, k.sz + Math.cos(k.gira) * b, k.gira, sx, sy, sz, rx) });
      pezzo('#5d3d22', .6, 0, .12, 1.2, .12); pezzo('#17222f', 1.45, .06, 1.5, 1, .08, -.25); for (const [i, w] of [1, .7, .9, .5].entries()) pezzo(i ? '#9fd0ff' : '#ffd257', 1.75 - i * .2, .16 + i * -.0, w, .07, .04, -.25);
    }
    if (chiuso) for (const [x, z, d, a, t] of [[23.15, 7.3, 90, '#8a6aa8', '#1f1c22'], [25.25, 7.3, 270, '#4f7f95', '#a8693c'], [34.05, 7.2, 270, '#b5615a', '#3b2a22']]) persona(lista, { x, y: 0, z, dir: rad(d), abito: a, testa: t, seduta: true });
    for (const g of presenti()) {
      const p = dove(g), lontano = Math.hypot(p.x - occhioOra[0], p.z - occhioOra[2]); if (lontano > (scene.attiva ? 150 : g.cap || g.aspetto?.abito ? 60 : 110) || (scene.attiva && lontano < 7)) continue;
      if (giocando && !scene.attiva && lontano > 12 && (p.x - occhioOra[0]) * (io.x - occhioOra[0]) + (p.z - occhioOra[2]) * (io.z - occhioOra[2]) < 0) continue; // dietro la telecamera non si vede
      const fermo = g.fermo || !!g.posto, vede = g.fermo && !g.siede, seduta = !!g.siede, saluta = calmo ? 0 : g.salto > 0 ? 2 : fermo && !g.mogio && g.saluto && tempo < g.saluto.fino ? 1 : 0, sale = calmo ? 0 : Math.max(0, Math.sin(Math.min(g.salto, 1) * Math.PI * 2)) * .35;
      persona(lista, { x: p.x, y: quota(p.x, p.z) + sale + (fermo ? dondola : 0), z: p.z, dir: vede ? verso(p.x, p.z) : p.dir, passo: fermo ? 0 : g.k * g.v * 2.4, vel: fermo ? 0 : 3.5, abito: g.abito, testa: g.testa, pelle: g.pelle, capelli: g.capelli, calzoni: g.calzoni, occhiali: g.occhiali && lontano < 26, mogio: g.mogio && !seduta, saluta, seduta, k: .97, ...g.aspetto });
    }
  }

  // ---------- Disegno ----------
  const POSA = { x: -84, z: 0 };
  // Dal personaggio salvato alle misure del modello. Con tutte le graffe il cappello diventa d'oro
  const vesti = (e, oro) => ({ sesso: e.sesso, pelle: e.pelle, testa: e.capelli === 'rasati' ? undefined : e.tinta, capelli: e.capelli, abito: e.cappotto, calzoni: e.calzoni, occhiali: e.occhiali,
    tipo: oro && e.cappello === 'nessuno' ? 'detective' : e.cappello, cappello: oro ? '#ffc62e' : e.cappello === 'nessuno' ? undefined : e.tintaCappello, nastro: oro ? '#27324c' : '#c8402f' });
  // ---------- L'ora del giorno ----------
  const tempoFermo = () => leggi(CHIAVE + ':tempo')?.ora ?? null; let oraMenu = TRAMONTO, luce = luceDelGiorno(TRAMONTO), scrittaOra = '', fermo_ = tempoFermo();
  function aggiornaOra(dt) {
    if (giocando && !scene.attiva && !guida?.passo) salvati._ora = ((salvati._ora ?? TRAMONTO) + dt * passoOra(salvati._ora ?? TRAMONTO)) % 24; // durante il tutorial il tempo aspetta
    if (!giocando && !bozza && !calmo) oraMenu = (oraMenu + dt * .22) % 24; // dietro il menu un giorno passa in due minuti
    const ora = giocando ? scene.ora ?? fermo_ ?? salvati._ora ?? TRAMONTO : bozza ? TRAMONTO : fermo_ ?? oraMenu; luce = luceDelGiorno(ora);
    const t = `${eNotte(ora) ? '☾' : '☀'} ${oraScritta(ora)}`; if (t !== scrittaOra) el('ora').textContent = scrittaOra = t;
  }
  // I puntini per terra del tutorial: la strada più breve che gira attorno a muri e alberi, su una griglia di un metro
  let strada = null; const libere = new Map(), libera = (x, z) => { const k = x * 1000 + z; if (!libere.has(k)) libere.set(k, sgombro(x, z)); return libere.get(k); };
  function cercaStrada(a, b) {
    const X = Math.round(a.x), Z = Math.round(a.z), BX = Math.round(b.x), BZ = Math.round(b.z), da = new Map([[X * 1000 + Z, null]]), fila = [[X, Z]];
    for (let i = 0; i < fila.length && i < 9000; i++) { const [x, z] = fila[i];
      if (Math.abs(x - BX) + Math.abs(z - BZ) <= 1) { const l = [[b.x, b.z]]; let q = x * 1000 + z; while (q !== null) { const pz = ((q % 1000) + 1500) % 1000 - 500; l.push([(q - pz) / 1000, pz]); q = da.get(q); } l[l.length - 1] = [a.x, a.z]; return l.reverse(); }
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const k = (x + dx) * 1000 + z + dz; if (da.has(k) || !libera(x + dx, z + dz)) continue; da.set(k, x * 1000 + z); fila.push([x + dx, z + dz]); } }
    return [[a.x, a.z], [b.x, b.z]];
  }
  function puntini(meta, mobili) {
    if (!strada || strada.meta.x !== meta.x || strada.meta.z !== meta.z || Math.hypot(strada.x - io.x, strada.z - io.z) > 1.2) strada = { meta, x: io.x, z: io.z, l: cercaStrada(io, meta) };
    let l = strada.l; if (l.length > 4) l = l.map((p, i) => (i < 2 || i > l.length - 3 ? p : [0, 1].map((j) => (l[i - 2][j] + l[i - 1][j] + p[j] + l[i + 1][j] + l[i + 2][j]) / 5))); // angoli più morbidi
    let resto = 1.6 - (calmo ? 0 : (tempo * 1.1) % 1.3), fatti = 0;
    for (let i = 1; i < l.length && fatti < 40; i++) { const [x, z] = l[i - 1], dx = l[i][0] - x, dz = l[i][1] - z, d = Math.hypot(dx, dz) || .001;
      for (; resto < d; resto += 1.3) { const px = x + dx / d * resto, pz = z + dz / d * resto; if (Math.hypot(px - io.x, pz - io.z) > 1 && Math.hypot(px - meta.x, pz - meta.z) > .7) { fatti++; mobili.push({ maglia: P.pallina, senzaOmbra: true, tinta: colore('#ffab1a'), brilla: .75, m: M.oggetto(px, quota(px, pz) + .12, pz, 0, .17, .07, .17) }); } } resto -= d; }
  }
  function disegna(dt) {
    let vista; const recita = giocando && scene.attiva; aggiornaOra(dt); scene.aggiornaCase();
    if (recita) vista = scene.vista(); else if (giocando) vista = inquadra(dt);
    else if (bozza) { // il personaggio in posa davanti all'agenzia. Il pannello copre un lato: la mira si sposta di conseguenza
      const alto = innerWidth < 900 && innerHeight > innerWidth, l = innerWidth / innerHeight, dz = alto ? 0 : .44 * l, d = alto ? 5.6 : 4;
      vista = { occhio: [POSA.x + d, 1.65, POSA.z + dz], mira: [POSA.x, alto ? -.92 : 1.15, POSA.z + dz] }; }
    else { const a = rad(205) + (calmo ? 0 : tempo * .035); vista = { occhio: [10 + Math.sin(a) * 118, 46, Math.cos(a) * 104], mira: [8, 2, -2] }; }
    occhioOra = vista.occhio; const mobili = [], raggi = [], etichette = [], tutte = graffe().length === GRAFFE.length;
    if (giocando) persona(mobili, { ...io, ...vesti(eroe(), tutte), aria: !io.aTerra && !io.bici, k: 1.04, ...(io.bici ? { vel: 0, pedali: bici.pedali, k: 1, x: io.x + Math.cos(io.dir) * (io.piega || 0) * .9, z: io.z - Math.sin(io.dir) * (io.piega || 0) * .9 } : {}) });
    else if (bozza) persona(mobili, { ...POSA, y: quota(POSA.x, POSA.z), dir: rad(90) + giraEroe + (calmo ? 0 : Math.sin(tempo * .7) * .3), ...vesti(bozza, false), k: 1.04 });
    if (giocando && !recita) { if (io.bici) bici.guida(mobili, io.piega || 0); else if (!partita) bici.ferma(mobili); }
    if (recita) scene.disegna(mobili, persona);
    if (partita) partita.disegna({ mobili, etichette });
    else if (!recita) for (const g of mini3.giochi) { const { x, z } = g.posto, y = quota(x, z); if (Math.hypot(x - io.x, z - io.z) > 5) etichette.push({ t: g.nome, x, y: y + 3.4, z, h: .8, fondo: MINI_COLORI.azzurro, ink: '#14233a' });
      raggi.push({ m: M.oggetto(x, y, z, 0, .7, 20, .7), c: [.08, .2, .3, 1] }, { m: M.oggetto(x, y + .06, z, 0, 1.5, .6, 1.5), c: [.1, .3, .45, .5] }); }
    GRAFFE.forEach((g, i) => { if (!graffe().includes(i) && Math.hypot(g.x - vista.occhio[0], g.z - vista.occhio[2]) < 90) etichette.push({ t: '{ }', x: g.x, y: quota(g.x, g.z) + g.h - .4 + (calmo ? 0 : Math.sin(tempo * 2.4 + i) * .1), z: g.z, h: .85, fondo: '', ink: '#ffd257' }); });
    for (let i = 0; i < 7; i++) { // gabbiani in cerchio sopra il porto e la spiaggia
      const cx = [70, 95, 40, 10, -60, -95, 100][i], cz = [85, 55, 95, 88, 85, -40, 20][i], a = (calmo ? 0 : tempo * (.16 + i * .013)) + i * 2, r = 14 + i * 2, gx = cx + Math.sin(a) * r, gz = cz + Math.cos(a) * r, gy = 13 + i * 1.3 + Math.sin(a * 3) * 1.5, d = a + Math.PI / 2, ali = calmo ? .2 : Math.sin(tempo * 5 + i) * .45 * (Math.sin(tempo * .6 + i * 2) > -.2 ? 1 : .15);
      mobili.push({ maglia: P.pallina, tinta: colore('#f4efe8'), m: M.oggetto(gx, gy, gz, d, .13, .12, .36) });
      for (const q of [-1, 1]) { const w = d + q * Math.PI / 2, l = Math.cos(ali) * .5; mobili.push({ maglia: P.pallina, tinta: colore('#dfe0e6'), m: M.oggetto(gx + Math.sin(w) * l, gy + Math.sin(ali) * .5 + .04, gz + Math.cos(w) * l, w, .14, .025, .55, -ali) }); }
    }
    abitanti(mobili); if (!partita && !bozza) segreti.disegna(mobili, etichette);
    if (!partita && !recita) for (const g of presenti()) { // sopra la testa: il saluto o le chiacchiere, poi il nome di chi ti sta vicino
      if (discorso) break; const p = dove(g), y = quota(p.x, p.z) + (g.aspetto?.k < .8 ? 1.85 : g.siede ? 2.1 : 2.4), detto = [g.saluto, g.battuta].find((q) => q && tempo < q.fino);
      if (detto) etichette.push({ t: detto.t, x: p.x, y: y + (g.battuta === detto && COPPIE.some((c) => c.b === g) ? .6 : 0), z: p.z, h: .5, fondo: '#f2f5fa', ink: '#14233a' });
      else if (g.fermo) etichette.push({ t: g.nome, x: p.x, y, z: p.z, h: .4, fondo: '#14233a', ink: '#f2f5fa' });
      if (favori.attende(g) && Math.hypot(p.x - vista.occhio[0], p.z - vista.occhio[2]) < 70) etichette.push({ t: '!', x: p.x, y: y + (detto || g.fermo ? .62 : 0) + (calmo ? 0 : Math.sin(tempo * 3) * .05), z: p.z, h: .55, fondo: '#ffd257', ink: '#14233a' }); }
    if (!partita && !recita) favori.disegna(etichette, vista);
    if (!partita) for (const c of CASI) { // le stelle sopra chi hai già aiutato
      const p = postiDi.get(c).racconto, x = p.sx ?? 28, z = p.sz ?? 9.4; if (!completato(c) || Math.hypot(x - vista.occhio[0], z - vista.occhio[2]) > 60) continue;
      etichette.push({ t: '★'.repeat(stelleDi(c)), x, y: quota(x, z) + 2.35, z, h: .42, fondo: '#17222f', ink: '#ffd257' }); }
    if (!partita && caso !== ADA && fase(caso) !== 'chiuso' && iniziato(caso)) etichette.push({ t: caso.file, x: posti.codice.sx, y: quota(posti.codice.sx, posti.codice.sz) + 2.15, z: posti.codice.sz, h: .38, fondo: '#17222f', ink: '#ffd257' });
    if (!partita && !recita) for (const q of segnali()) {
      const p = posti[q.id], y = quota(p.x, p.z), d = Math.hypot(p.x - vista.occhio[0], p.z - vista.occhio[2]);
      mobili.push({ maglia: P.gemma, senzaOmbra: true, tinta: colore(q.id === 'accusa' ? '#ff8a5c' : '#ffd257'), brilla: .55, m: M.oggetto(p.x, y + 3.1 + (calmo ? 0 : Math.sin(tempo * 2.2 + p.x) * .16), p.z, calmo ? 0 : tempo * 1.6, .42) });
      const f = (q.forte ? .42 : .26) * sfuma(7, 34, d);
      raggi.push({ m: M.oggetto(p.x, y, p.z, 0, .75, q.forte ? 48 : 26, .75), c: [1 * f, .68 * f, .22 * f, 1] }, { m: M.oggetto(p.x, y + .06, p.z, 0, 1.5, .6, 1.5), c: [.5, .33, .1, .5] });
    }
    const qui = giocando && !recita && !partita && guida?.meta(); // la strada da fare nel tutorial
    if (qui && !discorso) puntini(qui, mobili);
    if (qui && caso !== LIVELLI[0]) { const y = quota(qui.x, qui.z); raggi.push({ m: M.oggetto(qui.x, y, qui.z, 0, .75, 30, .75), c: [.42, .28, .09, 1] }, { m: M.oggetto(qui.x, y + .06, qui.z, 0, 1.5, .6, 1.5), c: [.5, .33, .1, .5] }); }
    if (luce.acceso > .25) for (const k of [0, Math.PI]) raggi.push({ m: M.per(M.oggetto(104, 17.2, 77, (calmo ? .6 : tempo * .45) + k, 1), M.oggetto(0, 0, 0, 0, 1.7, 70, 1.7, Math.PI / 2 + .03)), c: [.5, .4, .22, 1].map((q, i) => (i < 3 ? q * luce.acceso : q)) });
    const fuoco = recita ? scene.centro() : giocando ? [io.x, io.y, io.z] : [10, 0, 0];
    grafica.fotogramma({ ...vista, giorno: luce, casa: citta.casa, spento: bozza && !giocando ? 0 : scene.spento(fuoco[0], fuoco[2], recita ? 0 : dt), centro: recita ? fuoco : giocando ? [io.x, io.y, io.z] : bozza ? [POSA.x, 0, POSA.z] : [10, 0, 0], terra: citta.terra, fissi: citta.fissi, verde: citta.verde, eroe: giocando && !recita ? [io.x, io.y + 1.2, io.z] : null, mare: citta.mare, mobili, raggi, etichette: recita ? scene.scritte : bozza && !giocando ? [] : etichette, raggio: citta.raggio, aloni: citta.aloni, luci: citta.luci, classi: citta.classi, piazze: citta.piazze, vento: !calmo, piedi: giocando ? [io.x, io.y, io.z] : bozza ? [POSA.x, 0, POSA.z] : null,
      immagineTerra: citta.immagineTerra, immagineScritte: citta.immagineScritte, scritte: [citta.scritte.fisso, completato(ADA) ? citta.scritte.dopo : citta.scritte.prima], lato: LATO, tempo });
  }
  function mappaSu(c, w, h, cx, cz, scala) { // scala: pixel per metro
    c.save(); c.translate(w / 2, h / 2); c.scale(scala, scala); c.translate(-cx, -cz);
    c.drawImage(citta.telaTerra, -LATO / 2, -LATO / 2, LATO, LATO);
    c.fillStyle = '#3f4a68'; for (const m of citta.muri) c.fillRect(m.x0, m.z0, m.x1 - m.x0, m.z1 - m.z0);
    c.restore();
  }
  function sagomaIsola(c, w, h, cx, cz, scala) { c.beginPath(); c.roundRect(w / 2 + (-106 - cx) * scala, h / 2 + (-98 - cz) * scala, 222 * scala, 190 * scala, 30 * scala); c.clip(); }
  const freccia = (c, x, y, k) => { c.save(); c.translate(x, y); c.rotate(Math.PI - io.dir); c.beginPath(); c.moveTo(0, -k); c.lineTo(k * .7, k * .8); c.lineTo(0, k * .4); c.lineTo(-k * .7, k * .8); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = '#14233a'; c.lineWidth = k * .22; c.stroke(); c.fill(); c.restore(); };
  const mini = el('mini').getContext('2d');
  function minimappa() {
    const k = 3.1, w = 320; mini.clearRect(0, 0, w, w); mini.save(); sagomaIsola(mini, w, w, io.x, io.z, k); mappaSu(mini, w, w, io.x, io.z, k); mini.restore();
    const meta = caso !== LIVELLI[0] && guida?.meta();
    for (const q of [...segnali(), ...(meta ? [{ forte: true, meta }] : [])]) { const p = q.meta || posti[q.id]; let dx = (p.x - io.x) * k, dz = (p.z - io.z) * k; const l = Math.hypot(dx, dz), f = l > 138 ? 138 / l : 1;
      mini.beginPath(); mini.arc(160 + dx * f, 160 + dz * f, q.forte ? 12 : 8.5, 0, 7); mini.fillStyle = q.id === 'accusa' ? '#ff8a5c' : '#ffd257'; mini.strokeStyle = '#14233a'; mini.lineWidth = 3.5; mini.stroke(); mini.fill(); }
    for (const g of mini3.giochi) { const dx = (g.posto.x - io.x) * k, dz = (g.posto.z - io.z) * k, l = Math.hypot(dx, dz), f = l > 138 ? 138 / l : 1; mini.fillStyle = MINI_COLORI.azzurro; mini.strokeStyle = '#14233a'; mini.lineWidth = 3.5; mini.beginPath(); mini.rect(152 + dx * f, 152 + dz * f, 16, 16); mini.stroke(); mini.fill(); }
    mini.lineWidth = 3; mini.strokeStyle = '#14233a'; mini.fillStyle = '#f2f5fa'; for (const g of presenti()) { const p = dove(g), dx = (p.x - io.x) * k, dz = (p.z - io.z) * k; if (Math.hypot(dx, dz) > 146) continue; mini.fillStyle = favori.attende(g) ? '#ffd257' : '#f2f5fa'; mini.beginPath(); mini.arc(160 + dx, 160 + dz, favori.attende(g) ? 8 : 6, 0, 7); mini.stroke(); mini.fill(); }
    freccia(mini, 160, 160, 15);
  }

  // ---------- Mappa grande ----------
  const mappa = el('mappa');
  function vaiA(x, z, gx, gz) { aPiedi(); io.x = x; io.z = z; urta(io, .45); io.y = quota(io.x, io.z); io.vel = io.vy = 0; io.aTerra = true; cam.y = io.y; if (gx !== undefined) { io.dir = cam.yaw = Math.atan2(gx - io.x, gz - io.z); } cam.d = cam.dist; mappa.close(); }
  const DAVANTI = { racconto: [28, 11], giornale: [21, -11], codice: [35, 11], microfoni: [21, 11], console: [66, 0], network: [81, 51], fornitore: [74, 60], commit: [104, 77], elements: [-47, 66], accusa: [-95, 0] };
  const guardo = (p, id) => (p.sx === undefined ? DAVANTI[id] : [p.sx, p.sz]);
  function apriMappa() {
    ferma(); mappa.showModal();
    const c = el('mappa-tela').getContext('2d'), k = 3.9, w = 900, h = 790, X = (x) => w / 2 + (x - 5) * k, Z = (z) => h / 2 + (z + 3) * k;
    c.clearRect(0, 0, w, h); c.save(); sagomaIsola(c, w, h, 5, -3, k); mappaSu(c, w, h, 5, -3, k); c.restore();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '600 17px "Avenir Next",sans-serif'; c.fillStyle = '#fff';
    for (const [n, [x, z]] of Object.entries(PALAZZI)) { const q = CASI.find((k) => k.capitolo === Number(n)); c.fillStyle = q && completato(q) ? '#7ee2a8' : q && q === caso ? '#ffd257' : '#9aa5bf'; c.fillText(n, X(x), Z(z) + 1); } c.fillStyle = '#fff';
    c.font = '700 25px "Avenir Next Condensed","Arial Narrow",sans-serif'; c.lineWidth = 6; c.strokeStyle = '#14233a'; c.lineJoin = 'round';
    for (const q of ZONE) { const y = Z(q.z) + (q.z > 50 ? -62 : q.z < -50 ? 4 : q.x < -60 ? 62 : 4); c.strokeText(q.nome, X(q.x), y); c.fillText(q.nome, X(q.x), y); }
    for (const q of segnali()) { const p = posti[q.id]; c.beginPath(); c.arc(X(p.x), Z(p.z), 9, 0, 7); c.lineWidth = 3; c.fillStyle = q.id === 'accusa' ? '#ff8a5c' : '#ffd257'; c.stroke(); c.fill(); }
    for (const g of mini3.giochi) { c.fillStyle = MINI_COLORI.azzurro; c.lineWidth = 3; c.beginPath(); c.rect(X(g.posto.x) - 8, Z(g.posto.z) - 8, 16, 16); c.stroke(); c.fill(); }
    c.fillStyle = '#f2f5fa'; c.lineWidth = 2.5; for (const g of presenti()) { const p = dove(g); c.fillStyle = favori.attende(g) ? '#ffd257' : '#f2f5fa'; c.beginPath(); c.arc(X(p.x), Z(p.z), favori.attende(g) ? 7 : 4.5, 0, 7); c.stroke(); c.fill(); }
    freccia(c, X(io.x), Z(io.z), 15);
    const da = new Set(segnali().map((q) => q.id));
    const pronto = iniziato(caso) && fase(caso) !== 'chiuso';
    el('mete').innerHTML = `${!pronto ? '' : `<h3>Luoghi del caso: ${caso.titolo}</h3>${Object.entries(posti).filter(([id]) => id !== 'riparazione').map(([id, p]) => `<button type="button" data-id="${id}">${p.nome}${da.has(id) ? '<small>da vedere</small>' : ''}</button>`).join('')}`}
      <button type="button" id="mappa-casi">Vai ai livelli<small>${risolti()} di ${ULTIMO} completati</small></button>
      <h3>Minigiochi</h3>${mini3.giochi.map((g) => `<button type="button" data-gioco="${g.id}">${g.nome}${record(g) ? `<small>record ${tempoBello(record(g))}</small>` : ''}</button>`).join('')}
      <p class="piccolo">Graffe trovate: ${graffe().length} di ${GRAFFE.length}</p>
      <p class="piccolo">Persone aiutate: ${favori.fatti()} di ${RICHIESTE.length}${favori.pronti() ? `. Aspettano una mano: ${favori.pronti()} (punto giallo)` : ''}</p>
      <p class="piccolo">Segreti trovati: ${segreti.trovati().length} di ${SEGRETI.length}</p>${segreti.trovati().length ? `<ul class="segreti">${SEGRETI.filter((s) => segreti.trovati().includes(s.id)).map((s) => `<li>${s.nome}</li>`).join('')}</ul>` : ''}${segreti.tutti() ? '' : `<details class="segreti"><summary>Un indizio sul prossimo segreto</summary><p>${segreti.indizio()}</p></details>`}
      <h3><label for="meta-capitolo">Capitoli</label></h3><select id="meta-capitolo"><option value="">Scegli un capitolo…</option>${CAPITOLI.map((q) => `<option value="${q.n}">${q.n}. ${sicuro(q.titolo)}</option>`).join('')}</select>`;
    $$('#mete [data-gioco]').forEach((b) => { b.onclick = () => { const g = mini3.giochi.find((q) => q.id === b.dataset.gioco); vaiA(g.posto.x, g.posto.z, ...g.guarda); }; });
    $$('#mete [data-id]').forEach((b) => { b.onclick = () => { const p = posti[b.dataset.id]; vaiA(p.x, p.z, ...guardo(p, b.dataset.id)); }; });
    el('mappa-casi').onclick = () => { mappa.close(); apriCasi(); };
    el('meta-capitolo').onchange = (e) => { const q = citta.ingressi.find((i) => i.n === Number(e.target.value)); if (q) vaiA(q.x, q.z, PALAZZI[q.n][0], PALAZZI[q.n][1]); };
  }
  el('apri-mappa').onclick = () => (partita ? avvisa('Prima finisci il minigioco, o esci.') : apriMappa()); el('mini').onclick = () => { if (!inPausa() && !scene.attiva) el('apri-mappa').click(); }; el('chiudi-mappa').onclick = () => mappa.close();
  mappa.addEventListener('click', (e) => { if (e.target === mappa) mappa.close(); });
  mappa.addEventListener('close', () => tela.focus());

  // ---------- Elenco dei casi ----------
  const quadro = el('casi');
  function apriCasi() {
    if (partita) return avvisa('Prima finisci il minigioco, o esci.');
    if (discorso) finisci(); ferma(); quadro.showModal(); suono.suona('apri');
    el('casi-conto').textContent = `Completati ${risolti()} su ${ULTIMO}. Stelle: ${stelleTotali()} su ${stelleMassime}. Grado: ${gradoOra()}.`;
    const a = casoAperto(), f = frontiera();
    const riga = (c) => { const n = livelloDi(c), fatto = completato(c), chiuso = !sbloccato(c), v = versioniDi(c.capitolo), sf = SFIDE.filter((x) => x.capitolo === c.capitolo), suo = a && casoDi(a) === c;
      return `<li class="${c === caso ? 'attivo' : ''} ${chiuso ? 'chiuso' : ''}"><div><strong>${n}. ${c.titolo}</strong> ${fatto ? disegnaStelle(stelleDi(c)) : ''}<span>${c.cliente.nome}. ${c.argomenti}</span>
        <span class="stato">${suo ? `Aperto${a !== c ? `. ${nomeDi(a)}: ${a.titolo}` : ''}` : chiuso ? `Si apre dopo il livello ${n - 1}` : fatto && !v.length ? 'Livello di prova' : fatto ? `Allenamenti: ${quantiFatti(v)} su ${v.length}.${sf.map((x) => ` ${x.progetto ? 'Progetto' : 'Sfida'}: ${stelleDi(x) ? disegnaStelle(stelleDi(x)) : 'da fare'}${stelleDi(x) ? '' : '.'}`).join('')}` : a ? 'Il prossimo' : 'Da giocare adesso'}</span></div>
        ${chiuso ? '' : `<div class="azioni">${suo ? '<button type="button" id="abbandona-caso">Abbandona</button>' : ''}<button type="button" data-caso="${c.id}" class="${c === caso ? 'primario' : ''}" ${a && !suo ? 'disabled' : ''}>${suo ? 'Riprendi' : fatto ? 'Torna qui' : 'Vai'}</button></div>`}</li>`; };
    el('casi-elenco').innerHTML = ATTI.map((z, i) => `<h3>Parte ${i + 1}: ${z.nome}</h3>${f && livelloDi(f) < z.da ? '' : `<details class="atto"><summary>Che cosa è successo</summary>${z.apertura}${i ? `<button type="button" data-scena="${i}">Rivedi la scena</button>` : ''}</details>`}<ul>${LIVELLI.slice(z.da, z.a + 1).map(riga).join('')}</ul>`).join('')
      + `<h3>Come si prendono le stelle</h3><p>${REGOLE_STELLE}</p>${risolti() ? `<h3>Il diario di Zero</h3><ol class="diario">${diario()}</ol><button type="button" id="da-capo">Ricomincia la storia da capo</button>` : ''} <button type="button" id="rifai-tutorial">Rifai il tutorial (livello 0)</button> <button type="button" id="rivedi-arrivo">Rivedi l'arrivo in città</button>`;
    $$('#casi-elenco [data-scena]').forEach((b) => { b.onclick = () => { const i = Number(b.dataset.scena); quadro.close(); aPiedi(); scene.parte(ATTI[i], i + 1, LIVELLI[ATTI[i].da], () => tela.focus()); }; });
    $('#rivedi-arrivo').onclick = () => { quadro.close(); arriva(); };
    $('#rifai-tutorial').onclick = () => { quadro.close(); const a = casoAperto(); if (!a || a === LIVELLI[0]) { const p = postiDi.get(LIVELLI[0]).racconto; vaiA(PARTENZA.x, PARTENZA.z, p.x, p.z); } guida.ricomincia(); };
    quadro.scrollTop = 0; const qui = $('#casi-elenco .attivo'); if (qui && livelloDi(caso) > 3) quadro.scrollTop = qui.getBoundingClientRect().top - quadro.getBoundingClientRect().top - 170;
    $$('#casi-elenco [data-caso]').forEach((b) => { b.onclick = () => { const c = CASI.find((k) => k.id === b.dataset.caso); quadro.close(); raggiungi(c); if (completato(c)) parlaCliente(c); }; });
    if ($('#abbandona-caso')) $('#abbandona-caso').onclick = async () => { if (await chiedi(`Vuoi abbandonare «${a.titolo}»? Quello che hai fatto in questo caso si perde.`)) { abbandona(a); attiva(attuale()); quadro.close(); apriCasi(); } };
    if ($('#da-capo')) $('#da-capo').onclick = async () => { if (await chiedi('Vuoi ricominciare la storia? Livelli, stelle e pagine del diario si cancellano. Graffe, segreti e record dei minigiochi restano.')) { daCapo(); attiva(attuale()); quadro.close(); vaiA(-78, 0, -60, 0); arriva(raccontaAtto); } };
  }
  const raggiungi = (c) => { const p = postiDi.get(c).racconto; vaiA(p.x, p.z, ...guardo(p, 'racconto')); };
  // Il livello dopo: se comincia una parte nuova della storia, prima la si racconta
  function prossimo(c) { attiva(c); if (!raccontaAtto(() => raggiungi(c))) raggiungi(c); }
  function raccontaAtto(poi) {
    const f = frontiera(), i = f ? ATTI.indexOf(attoDi(f)) : -1; const riapre = i >= 0 && daRiaprire(), nuova = i >= 0 && (salvati._atto || 0) <= i; if (!riapre && !nuova) return false;
    salvati._atto = Math.max(i + 1, salvati._atto || 0); if (riapre) salvati._ritorno = ULTIMO; salva(); ferma();
    if (i > 0 && !riapre) { aPiedi(); scene.parte(ATTI[i], i + 1, f, () => { tela.focus(); poi?.(); }); return true; } // dalla seconda parte in poi si guarda, invece di leggere
    suono.suona('indizio');
    el('scheda-titolo').textContent = `Parte ${i + 1}: ${ATTI[i].nome}`; el('scheda-testo').innerHTML = `${i === 0 && salvati._eroe ? `<p><strong>${genere('Benvenuto', 'Benvenuta')}, ${sicuro(eroe().nome)}.</strong></p>` : ''}${riapre ? RIAPERTA : ''}${nuova ? ATTI[i].apertura : ''}<p class="piccolo">Livelli ${ATTI[i].da}-${ATTI[i].a}. Grado: ${gradoOra()}. 🤖 GENERATO: la storia è inventata.</p>`;
    el('scheda-si').textContent = f === LIVELLI[0] ? 'Comincia il livello 0' : 'Avanti'; if (f === LIVELLI[0]) el('scheda-testo').insertAdjacentHTML('beforeend', `<p><strong>Il primo incarico è il livello 0: «${f.titolo}».</strong> È una prova guidata, in sei passi. ${f.cliente.nome} ti aspetta qui accanto.</p>`); el('scheda-si').onclick = () => { scheda.close(); if (f === LIVELLI[0]) { const q = postiDi.get(f).racconto; cam.yaw = io.dir = Math.atan2(q.x - io.x, q.z - io.z); } /* si parte guardando verso il cliente */ poi?.(); }; scheda.classList.add('storia'); scheda.showModal(); el('scheda-si').focus(); return true;
  }
  el('apri-casi').onclick = apriCasi; el('chiudi-casi').onclick = () => quadro.close(); quadro.addEventListener('click', (e) => { if (e.target === quadro) quadro.close(); }); quadro.addEventListener('close', () => tela.focus());

  // ---------- Dialoghi ----------
  let discorso = null, scrivo = null;
  const finisci = () => { if (!discorso) return; clearInterval(scrivo); discorso = null; el('dialogo').hidden = true; el('hud').classList.remove('parla'); suono.suona('clic'); tela.focus(); };
  // scelte: [testo, funzione]. Il testo compare lettera per lettera, e la voce fa il verso.
  function dice(testo, scelte) {
    clearInterval(scrivo); const p = el('dialogo-testo'); p.innerHTML = testo; suono.suona('voce', discorso.tono);
    if (!calmo) { const nodi = [], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while (w.nextNode()) nodi.push([w.currentNode, w.currentNode.data]); nodi.forEach(([n]) => { n.data = ''; }); p.style.minHeight = ''; let i = 0, k = 0;
      scrivo = setInterval(() => { for (let z = 0; z < 2 && i < nodi.length; z++) { nodi[i][0].data = nodi[i][1].slice(0, ++k); if (k >= nodi[i][1].length) { i++; k = 0; } } if (i >= nodi.length) clearInterval(scrivo); }, 16); }
    el('dialogo-scelte').innerHTML = scelte.map(([t], i) => `<button type="button"><kbd>${i + 1}</kbd> ${t}</button>`).join('');
    $$('#dialogo-scelte button').forEach((b, i) => { b.onclick = () => { suono.suona('clic'); scelte[i][1](); }; }); $('#dialogo-scelte button')?.focus({ preventScroll: true });
  }
  function comincia(nome, tono, persona) { aPiedi(); ferma(); cam.yaw = io.dir + .7; io.vel = 0; discorso = { tono, persona }; el('dialogo-nome').textContent = nome; el('dialogo').hidden = false; el('hud').classList.add('parla'); el('azione').hidden = true; vicino = null; }
  const ciao = ['Ciao, a dopo', finisci];

  function parlaCliente(c) {
    const p = postiDi.get(c).racconto, s = salvati[c.id] || {}, f = s.fase, a = casoAperto(), suo = a && casoDi(a) === c, n = livelloDi(c);
    io.dir = Math.atan2((p.sx ?? 28) - io.x, (p.sz ?? 9.4) - io.z); comincia(c.cliente.nome, 52 + (c.capitolo * 5) % 19);
    const indaga = (luogo) => () => { finisci(); attiva(c); apri(luogo); };
    let detto, scelte;
    if (!sbloccato(c) || (a && !suo)) { // si lavora in ordine, e a un caso solo
      const q = a ? casoDi(a) : frontiera();
      detto = a ? `Stai già lavorando a «${a.titolo}», e ${q.cliente.nome} ti aspetta. Un caso alla volta!` : `Il mio è il livello ${n}, e non è ancora il momento. Prima aiuta ${q.cliente.nome}: livello ${livelloDi(q)}, «${q.titolo}».`;
      scelte = [[`Portami da ${q.cliente.nome}`, () => { finisci(); attiva(q); raggiungi(q); }]];
    } else if (suo && a !== c) { detto = 'Avevamo lasciato un lavoro a metà. Lo finiamo?'; scelte = [[`Riprendi: ${a.titolo}`, () => { finisci(); apriVersione(a); }]]; }
    else if (suo) { detto = f === 'riparazione' ? 'Allora hai capito chi è stato! Adesso si può riparare?' : 'Novità? Io resto qui, non mi muovo.'; scelte = [[f === 'riparazione' ? 'Ripariamo il codice' : 'Riguardiamo il problema', indaga(f === 'riparazione' ? 'riparazione' : null)]]; }
    else if (completato(c)) {
      const st = stelleDi(c); detto = st === 3 ? 'Tre stelle! Qui funziona tutto, e so a chi lo devo.' : 'Eccoti di nuovo! Qui funziona tutto. Se vuoi puntare a 3 stelle, possiamo rifare il giro.';
      scelte = [['Rivediamo la soluzione', indaga('soluzione')], [`Rigioca il livello ${disegnaStelle(st)}`, () => { finisci(); rigioca(c); attiva(c); apri(null); }],
        ...eserciziDi(c.capitolo).map((x) => [`${nomeDi(x)}: ${x.titolo} ${stelleDi(x) ? disegnaStelle(stelleDi(x)) : ''}`, () => { finisci(); apriVersione(x); }])];
    } else { detto = `Meno male che sei qui. ${c.sommario}`; scelte = [['Raccontami il problema', indaga(null)]]; }
    const menu = (testo) => dice(testo, [...scelte, ['Come va?', () => menu(completato(c) ? c.finale : c.chiacchiera || CHIACCHIERE[c.capitolo])], ciao]);
    menu(detto);
  }

  // Ci si ferma a due passi dalla persona, dalla parte dove c'è posto
  function raggiungiPersona(g) {
    const p = dove(g), punto = (a, r) => [p.x + Math.sin(a) * r, p.z + Math.cos(a) * r], altri = presenti().filter((h) => h !== g).map(dove), libero = ([x, z], r) => altri.every((h) => Math.hypot(h.x - x, h.z - z) > Math.max(1.6, r + .3)), da = p.dir + (g.con ? rad(90) : 0); // chi è in coppia si prende di lato
    for (const largo of [true, false]) for (const r of [2.4, 3.2, 1.8]) for (let i = 0; i < 12; i++) { // alle spalle serve spazio anche per la telecamera
      const a = da + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * rad(30), q = punto(a, r); if (sgombro(...q) && libero(q, r) && (!largo || [2, 4, 6].every((s) => sgombro(...punto(a, r + s))))) return vaiA(...q, p.x, p.z); }
    vaiA(p.x, p.z);
  }
  // ---------- I favori degli abitanti (mondo/richieste.js) ----------
  const favori = (() => {
    const st = () => (salvati._aiuti ||= {}), di = (r) => st()[r.id], suo = (g) => RICHIESTE.find((r) => r.chi === g.nome), persona_ = (nome) => GENTE.find((g) => g.nome === nome);
    const pronta = (r) => !di(r) && (!r.cap || LIVELLI.some((c) => c.capitolo === r.cap && completato(c))) && persona_(r.chi)?.qui;
    const codice = (l) => `<pre class="codice-dialogo"><code>${l.map((x, i) => `<span>${i + 1}</span>${sicuro(x)}`).join('\n')}</code></pre>`;
    const sezione = (r) => SEZIONI[r.sez];
    function grazie(g, r, menu) {
      st()[r.id] = 'fatto'; salvati._favori = (salvati._favori || 0) + 1; salva(); g.salto = 1.6; suono.suona('giusto');
      const tutti = fatti() === RICHIESTE.length; if (tutti) { salvati._favori += 2; salva(); }
      const leggi = r.sez ? [['Rileggi nel manuale', () => { finisci(); apriManuale(r.cap, sezione(r)?.[0]); }]] : [];
      dice(`${r.perche ? `Esatto! ${r.perche}` : r.consegna}<br><strong>Ti devo un favore: vale un aiuto gratis quando ripari un codice.</strong>${tutti ? '<br><strong>Hai aiutato tutta l\'isola! Altri due favori, da parte di tutti.</strong>' : ''}<small>Persone aiutate: ${fatti()} di ${RICHIESTE.length}</small>`, [...leggi, ['Di niente', () => menu('Grazie ancora. Torna quando vuoi.')]]);
    }
    const sbagliato = (r, riprova, menu) => { suono.suona('sbagliato'); dice(`Mmh, non mi torna. ${r.sez ? `Se vuoi ripassare, è la sezione ${r.sez} del manuale.` : ''}`, [['Riprova', riprova], ...(r.sez ? [['Rileggi nel manuale', () => { finisci(); apriManuale(r.cap, sezione(r)?.[0]); }]] : []), ['Ci penso e torno', () => menu('Va bene, io sono qui.')]]); };
    function domanda(g, r, menu, testo = r.chiede) {
      const sopra = r.codice ? codice(r.codice) : '';
      if (r.tipo === 'scegli') return dice(`${testo}${sopra}`, mescola(r.opzioni).map((o) => [sicuro(o), () => (o === r.opzioni[0] ? grazie(g, r, menu) : sbagliato(r, () => domanda(g, r, menu), menu))]));
      if (r.tipo === 'riga' || r.tipo === 'trova') return dice(`${testo}${sopra}`, r.codice.map((x, i) => [`Riga ${i + 1}`, () => (i + 1 === r.giusta ? grazie(g, r, menu) : sbagliato(r, () => domanda(g, r, menu, testo), menu))]));
      if (r.tipo === 'ordina') { const presi = []; const passo = () => { const resto = r.passi.filter((x) => !presi.includes(x)); if (!resto.length) return grazie(g, r, menu);
        dice(`${presi.length ? '' : testo}${sopra}${presi.length ? `<ol class="in-fila">${presi.map((x) => `<li>${sicuro(x)}</li>`).join('')}</ol>E dopo?` : '<br>Che cosa viene per primo?'}`, mescola(resto).map((x) => [sicuro(x), () => { if (x === resto[0]) { presi.push(x); suono.suona('clic'); passo(); } else sbagliato(r, () => domanda(g, r, menu), menu); }])); }; return passo(); }
    }
    function fatti() { return RICHIESTE.filter((r) => di(r) === 'fatto').length; }
    return {
      fatti, pronti: () => RICHIESTE.filter(pronta).length,
      // il punto esclamativo: chi ha una richiesta nuova, chi aspetta una consegna, chi aspetta il pezzo ritrovato
      attende: (g) => RICHIESTE.some((r) => (r.chi === g.nome && (pronta(r) || di(r) === 'trovato')) || (r.tipo === 'porta' && r.a === g.nome && di(r) === 'porta')),
      voci(g, menu) {
        const v = [], r = suo(g);
        for (const q of RICHIESTE) if (q.tipo === 'porta' && q.a === g.nome && di(q) === 'porta') v.push([`Ti porto ${q.cosa}, da parte di ${q.chi}`, () => grazie(g, q, menu)]);
        if (r && pronta(r)) v.push(['Ti serve una mano?', () => {
          if (r.tipo === 'porta') return dice(r.chiede, [['Ci penso io', () => { st()[r.id] = 'porta'; salva(); suono.suona('indizio'); menu(`Grazie! ${r.a} è quello con il berretto bianco. Sulla mappa lo trovi con il punto giallo.`); }], ['Adesso no', () => menu('Va bene, non c\'è fretta.')]]);
          if (r.tipo === 'trova') return dice(r.chiede, [['Lo cerco io', () => { st()[r.id] = 'cerca'; salva(); suono.suona('indizio'); menu('Grazie! Era da queste parti, brilla un po\'. Guarda per terra.'); }], ['Adesso no', () => menu('Va bene, lo cerco io. Cioè, ci provo.')]]);
          domanda(g, r, menu); }]);
        if (r && di(r) === 'cerca') v.push(['Lo sto ancora cercando', () => menu('Era da queste parti. Brilla un po\', lo vedi da lontano.')]);
        if (r && di(r) === 'trovato') v.push([`Ecco ${sicuro(r.cosa)}`, () => domanda(g, r, menu, r.torna)]);
        if (r && r.tipo === 'porta' && di(r) === 'porta') v.push([`Ho ancora ${r.cosa}`, () => menu(`${r.a} è all'incrocio del Centro. Le aspetta, ma non ha fretta: non passa nessuno.`)]);
        return v;
      },
      aggiorna() { for (const r of RICHIESTE) if (r.tipo === 'trova' && di(r) === 'cerca' && Math.hypot(r.dove[0] - io.x, r.dove[1] - io.z) < 1.6) { st()[r.id] = 'trovato'; salva(); suono.suona('graffa'); avvisa(`Hai trovato ${r.cosa}! Riportalo a ${r.chi}.`); } },
      disegna(etichette, vista) { for (const r of RICHIESTE) if (r.tipo === 'trova' && di(r) === 'cerca' && Math.hypot(r.dove[0] - vista.occhio[0], r.dove[1] - vista.occhio[2]) < 60) { const [x, z] = r.dove; etichette.push({ t: r.cosa, x, y: quota(x, z) + .9 + (calmo ? 0 : Math.sin(tempo * 2.4) * .12), z, h: .75, fondo: '#14233a', ink: '#ffd257' }); } }
    };
  })();
  // Gli abitanti: un indizio sul caso, una domanda di ripasso, quattro chiacchiere
  const giuste = () => (salvati._quiz ||= { giuste: [], sbagliate: [] });
  function parlaAbitante(g) {
    const p = dove(g); io.dir = Math.atan2(p.x - io.x, p.z - io.z); comincia(`${g.nome}, ${g.mestiere}`, g.tono, g); g.saluto = { fino: 0 }; g.frase ??= Math.floor(Math.random() * g.frasi.length); const battute = g.mogio ? g.prima : g.frasi;
    const menu = (testo) => dice(testo, [...favori.voci(g, menu), ['Hai sentito qualcosa in giro?', () => menu(voceDiCitta())], ['Mettimi alla prova', () => quiz()], ['Come va?', () => menu(battute[g.frase++ % battute.length])], ...(daAiutare() ? [['Chi ha bisogno di me?', chiamata]] : []), ['Chi altro c\'è in giro?', altri], ciao]);
    const altri = () => { // le tre persone più vicine, e ci si arriva con un tasto
      const l = presenti().filter((q) => q !== g).map((q) => ({ q, ...dove(q) })).map((q) => ({ ...q, d: Math.hypot(q.x - p.x, q.z - p.z) })).filter((q) => q.d > 4).sort((a, b) => a.d - b.d).slice(0, 3);
      dice(`Qui vicino trovi ${l.map(({ q }) => `<strong>${q.nome}</strong>, ${q.mestiere}`).join('; ')}. Da chi ti porto?`, [...l.map(({ q }) => [q.nome, () => { finisci(); raggiungiPersona(q); }]), ['Da nessuno, grazie', () => menu('Allora restiamo qui. Si sta bene.')]]); };
    const daAiutare = () => (casoAperto() ? null : frontiera());
    const chiamata = () => { const c = daAiutare(); dice(`${c.cliente.nome}, livello ${livelloDi(c)}. ${c.sommario} Ti faccio strada?`, [['Sì, andiamo', () => { finisci(); attiva(c); raggiungi(c); }], ['Non adesso', () => menu('Come vuoi. La città non scappa.')]]); };
    function voceDiCitta() { // parla del caso aperto: manda in un luogo utile che non hai ancora visto, senza dire il colpevole
      const s = stato(), a = casoAperto(); if (ESERCIZI.includes(a)) return `${caso.cliente.nome} dice che avete lasciato qualcosa a metà: «${a.titolo}».`;
      if (s.fase === 'chiuso') return 'Non c\'è più un guasto in tutta l\'isola. Al faro, la sera, c\'è la luce accesa.';
      if (!iniziato(caso)) return `Dicono che ${caso.cliente.nome} cerchi un detective, e che abbia trovato una pagina di diario. Livello ${livelloDi(caso)}.`;
      if (s.fase === 'riparazione') return `Il colpevole l'hai trovato, lo sanno tutti. ${caso.cliente.nome} aspetta solo che ripari il codice.`;
      const sospetto = caso.sospettati.find((x) => x.id === s.sospetti.at(-1)), prova = caso.proveValide.find((id) => !s.visitati.includes(id));
      if (sospetto && sospetto.id !== caso.colpevole && !s.visitati.includes(sospetto.luogo)) return `Sospetti ${sospetto.nome.toLowerCase()}? Mah. Io prima andrei a vedere qui: <strong>${posti[sospetto.luogo].nome}</strong>.`;
      if (prova) return `Qualcuno ha visto una luce strana qui: <strong>${posti[prova].nome}</strong>. Io ci passerei.`;
      return 'Ormai hai visto tutto quello che conta. Rileggi gli appunti e vai in agenzia a fare l\'accusa.';
    }
    function quiz() {
      const q = giuste(), fatti = LIVELLI.filter(completato).map((c) => c.capitolo || 1), suoi = zoneDi(g).filter((n) => fatti.includes(n));
      // solo argomenti già incontrati. All'inizio, quelli del capitolo 1
      const tutte = domandeDi(suoi.length ? suoi : fatti.length ? fatti : [1]), nuove = tutte.filter((d) => !q.giuste.includes(d.id)), l = nuove.length ? nuove : tutte;
      // una domanda sbagliata torna dopo un po', le altre sono a caso
      const ripasso = l.filter((d) => q.sbagliate.includes(d.id) && d.id !== g.ultima), scelta = ripasso.length && Math.random() < .4 ? ripasso : l.filter((d) => d.id !== g.ultima), d = scelta[Math.floor(Math.random() * scelta.length)] || l[0]; g.ultima = d.id;
      dice(`<small>Capitolo ${d.cap}</small>${sicuro(d.testo)}`, mescola(d.opzioni).map((o) => [sicuro(o.testo), () => {
        const ok = o.id === d.giusta; q.sbagliate = q.sbagliate.filter((x) => x !== d.id); if (!ok) q.sbagliate.push(d.id); ricorda(d.id, ok); let premio = '';
        if (ok) { g.salto = 1; if (!q.giuste.includes(d.id)) { q.giuste.push(d.id); if (q.giuste.length % 3 === 0) { salvati._favori = (salvati._favori || 0) + 1; premio = '<br><strong>Ti devo un favore: vale un aiuto gratis quando ripari un codice.</strong>'; } } }
        salva(); dice(`${ok ? 'Esatto!' : `No: «${sicuro(d.opzioni.find((x) => x.id === d.giusta).testo)}».`} ${d.perche}${premio}`, [['Un\'altra domanda', quiz], ['Rileggi nel manuale', () => { finisci(); apriManuale(d.cap, d.ancora); }], ['Basta così', () => menu('Quando vuoi. Le domande non mi mancano.')]]); suono.suona(ok ? 'giusto' : 'sbagliato');
      }]));
    }
    const strano = { zero: 'Zero? Come chi ha fondato l\'agenzia? Che coincidenza.', undefined: 'undefined? Ti hanno dichiarato, ma nessuno ti ha dato un valore.', null: 'null? Un nome vuoto, ma messo apposta.', nan: 'NaN? Un nome che non è un numero. Come tutti i nomi, no?' }[eroe().nome.toLowerCase()];
    // la prima volta racconta che cosa è cambiato qui; dopo ogni palazzo riparato, gli altri commentano la novità
    const ultimo = LIVELLI.filter((c) => c.capitolo && completato(c)).at(-1), nuova = ultimo && g.visto !== ultimo.capitolo && !g.cap; if (ultimo) g.visto = ultimo.capitolo;
    if (g.cap && !g.detto) { g.detto = true; return menu(g.frasi[0]); }
    if (nuova && !(strano && !g.strano)) { const r = ritornoDi(ultimo); return menu(acaso(NOTIZIE).replaceAll('{chi}', ultimo.cliente.nome).replaceAll('{torna}', `${r[0]}, ${r[1]}`)); }
    if (g.mogio && !(strano && !g.strano)) return menu(g.prima[g.frase++ % g.prima.length]);
    menu(strano && !g.strano ? (g.strano = strano) : `${Math.random() < .5 ? `Ehi, ${sicuro(eroe().nome)}!` : 'Oh, buonasera!'} ${risolti() ? `${risolti() === 1 ? 'Un livello completato' : `${risolti()} livelli completati`}, eh?` : 'È la prima volta da queste parti?'}`);
  }

  function parlaSegreto(s) {
    io.dir = Math.atan2((s.px ?? s.x) - io.x, s.z - io.z); comincia(s.chi, s.tono);
    const menu = (testo) => dice(testo, [...(s.frasi.length > 1 ? [[s.id === 'zero' ? 'Continua a parlare' : 'E poi?', () => menu(segreti.frase(s))]] : []), ...(s.id === 'zero' ? [['Rileggiamo la lettera', () => menu(lettera().replace('</p><p>', '<br>'))]] : []), ciao]);
    menu(segreti.frase(s)); segreti.trova(s);
  }

  // ---------- Opzioni: audio e grafica ----------
  const mostraGrafica = () => { const s = sceltaGrafica() || 'auto'; $$('[name=grafica]').forEach((q) => { q.checked = q.value === s; }); el('grafica-nota').textContent = s === 'auto' ? `Ora è ${grafica.livello}. Se il gioco va a scatti, scende da sola.` : { alta: 'Tutti gli effetti. Adatta a un computer recente.', media: 'Ombre morbide e bagliore, con meno dettagli.', leggera: 'Niente erba, riflessi del sole e bagliore. La più veloce.' }[s]; };
  $$('[name=grafica]').forEach((q) => { q.onchange = () => { scrivi(CHIAVE + ':grafica', q.value === 'auto' ? {} : { livello: q.value }); grafica.scegli(q.value === 'auto' ? (matchMedia('(pointer:coarse)').matches ? 'media' : 'alta') : q.value); mostraGrafica(); disegna(0); suono.suona('clic'); }; });
  const mostraTempo = () => $$('[name=tempo]').forEach((q) => { q.checked = q.value === String(fermo_ ?? 'scorre'); });
  $$('[name=tempo]').forEach((q) => { q.onchange = () => { fermo_ = q.value === 'scorre' ? null : Number(q.value); scrivi(CHIAVE + ':tempo', { ora: fermo_ }); disegna(0); suono.suona('clic'); }; });
  suono.regola(leggi(CHIAVE + ':audio') || salvati._audio || {}); // l'audio vale per tutte le partite
  const audio = el('audio'); const mostraVolumi = () => { const p = suono.preferenze; el('vol-musica').value = p.musica; el('vol-suoni').value = p.suoni; el('vol-muto').checked = p.muto; el('apri-audio').setAttribute('aria-pressed', !p.muto); };
  for (const [id, k] of [['vol-musica', 'musica'], ['vol-suoni', 'suoni'], ['vol-muto', 'muto']]) el(id).oninput = (e) => { suono.regola({ [k]: k === 'muto' ? e.target.checked : Number(e.target.value) }); scrivi(CHIAVE + ':audio', suono.preferenze); if (k !== 'musica') suono.suona('clic'); };
  el('apri-audio').onclick = () => { ferma(); mostraVolumi(); mostraGrafica(); mostraTempo(); audio.showModal(); }; el('chiudi-audio').onclick = () => audio.close(); el('apri-segnala').onclick = () => { audio.close(); apriSegnala(); }; audio.addEventListener('close', () => tela.focus()); audio.addEventListener('click', (e) => { if (e.target === audio) audio.close(); });
  for (const tipo of ['pointerdown', 'touchend', 'click', 'keydown']) addEventListener(tipo, () => suono.contesto && suono.accendi(), true); // su iPhone l'audio si sblocca solo dentro un tocco

  // ---------- Minigiochi ----------
  const graffe = () => (salvati._graffe ||= []), record = (g) => salvati._giochi?.[g.id];
  const tempoBello = (s) => (s < 60 ? `${Math.round(s)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`);
  const mini3 = creaMinigiochi({ io, cam, pezzi: P, finito: vinto, scrivi(domanda, nota) { el('domanda').innerHTML = domanda; el('nota').innerHTML = nota; } });
  const scheda = el('scheda'); let dopoScheda = null;
  function mostraScheda(g, titolo, testo, si) {
    ferma(); el('scheda-titolo').textContent = titolo; el('scheda-testo').innerHTML = testo; el('scheda-si').textContent = si; dopoScheda = null;
    scheda.classList.remove('storia'); el('scheda-si').onclick = () => { scheda.close(); gioca(g); }; el('scheda-manuale').textContent = g.misto ? `Ripassa il capitolo ${g.cap}` : 'Ripassa nel manuale'; el('scheda-manuale').onclick = () => apriManuale(g.cap, g.ancora); scheda.showModal(); el('scheda-si').focus();
  }
  el('scheda-no').onclick = () => scheda.close(); scheda.addEventListener('close', () => tela.focus());
  const presenta = (g) => mostraScheda(g, g.nome, `<p>${g.regole}</p><p>Conta il tempo, più 5 secondi per ogni errore (${g.errore}).</p>${record(g) ? `<p>Il tuo record: <strong>${tempoBello(record(g))}</strong>.</p>` : ''}<p class="piccolo">${g.misto ? 'Ripassa i capitoli dei livelli completati.' : `Ripassa il capitolo ${g.cap}.`} 🤖 GENERATO: il gioco è inventato, le regole sono quelle del manuale.</p>`, 'Gioca');
  function gioca(g) { aPiedi(); cam.prima = { alto: cam.alto, dist: cam.dist }; g.errori = 0; g.tempo = 0; partita = g; g.prepara(); suono.suona('apri'); { const lontano = g.lontano || 1.4; cam.dist *= innerHeight > innerWidth ? lontano : innerWidth < innerHeight * 1.35 ? (1 + lontano) / 2 : 1; } /* più la finestra è stretta, più serve distanza */ cam.y = io.y; { const testa = [io.x, io.y + 1.75, io.z]; let a = cam.alto; while (a < rad(74) && spazio(testa, dietro(a)) < cam.dist) a += rad(3); if (a < rad(74)) cam.alto = a; } /* un palazzo alle spalle? si guarda più dall'alto */ cam.d = cam.dist; el('zona').classList.remove('su'); el('obiettivo').hidden = true; el('partita').hidden = false; el('avviso').classList.remove('su'); tela.focus(); }
  function esci() { if (!partita) return; const g = partita; partita = null; Object.assign(cam, cam.prima); el('obiettivo').hidden = false; el('partita').hidden = true; vaiA(g.posto.x, g.posto.z, ...g.guarda); }
  function vinto() {
    const g = partita, totale = g.tempo + g.errori * 5, vecchio = record(g), nuovo = !vecchio || totale < vecchio; esci(); suono.suona(nuovo ? 'record' : 'risolto');
    if (nuovo) { (salvati._giochi ||= {})[g.id] = totale; salva(); }
    mostraScheda(g, g.errori ? 'Ce l’hai fatta!' : 'Perfetto, nessun errore!', `<p class="tempo">${tempoBello(totale)}</p><p>${tempoBello(g.tempo)} di gioco${g.errori ? `, più ${g.errori * 5} secondi per ${g.errori === 1 ? '1 errore' : `${g.errori} errori`}` : ''}.</p><p>${nuovo ? (vecchio ? `Nuovo record: prima era ${tempoBello(vecchio)}.` : 'È il tuo primo record.') : `Il tuo record resta ${tempoBello(vecchio)}.`}</p>`, 'Gioca ancora');
  }
  el('abbandona').onclick = () => { esci(); tela.focus(); };
  function aggiornaGiochi(dt) {
    GRAFFE.forEach((g, i) => { if (graffe().includes(i) || Math.hypot(g.x - io.x, g.z - io.z) > 1.3 || Math.abs(quota(g.x, g.z) + g.h - io.y - 1) > 1.15) return;
      graffe().push(i); salva(); suono.suona('graffa'); const n = graffe().length; avvisa(n === GRAFFE.length ? 'Tutte le graffe sono tue! Da oggi porti il cappello d’oro.' : `Graffa trovata: ${n} di ${GRAFFE.length}.`); });
    if (!partita) return;
    if (!partita.lento || io.vel > .5 || !io.aTerra) partita.tempo += dt; const [cx, cz, r] = partita.centro;
    if (Math.hypot(io.x - cx, io.z - cz) > r) { esci(); avvisa('Fuori dal campo: partita annullata.'); return; }
    partita.aggiorna(dt); if (partita) el('orologio').textContent = `${tempoBello(partita.tempo)} · errori: ${partita.errori}`;
  }
  el('salta').onpointerdown = (e) => { e.preventDefault(); salta(); }; el('salta').onclick = (e) => { if (e.detail === 0) salta(); };
  el('corri').onclick = () => { corsaTocco = !corsaTocco; el('corri').setAttribute('aria-pressed', corsaTocco); };

  // ---------- Che cosa c'è qui vicino ----------
  function cercaVicino() {
    if (partita || discorso) { el('azione').hidden = true; vicino = null; return; }
    let meglio = null, dm = 4.6;
    for (const g of mini3.giochi) { const d = Math.hypot(g.posto.x - io.x, g.posto.z - io.z); if (d < 3.6) { dm = d; meglio = { gioco: g, id: 'gioco-' + g.id, testo: `Gioca: ${g.nome}` }; } }
    for (const [id, p] of Object.entries(posti)) { if (id === 'riparazione') continue; const d = Math.hypot(p.x - io.x, p.z - io.z); if (d < dm) { dm = d; meglio = { id, testo: p.testo, caso }; } }
    for (const c of CASI) { if (c === caso) continue; const p = postiDi.get(c).racconto, d = Math.hypot(p.x - io.x, p.z - io.z); if (d < Math.min(dm, 3.8)) { dm = d; meglio = { id: 'racconto', caso: c, testo: p.testo }; } }
    { for (const q of citta.ingressi) { if (q.n === 28 || !q.n) continue; const d = Math.hypot(q.x - io.x, q.z - io.z); if (d < Math.min(dm, 3.4)) { dm = d; meglio = { n: q.n, testo: `Leggi il capitolo ${q.n}` }; } } }
    // Le persone vincono sulle porte, e su tutto il resto se sono più vicine. Solo il luogo del caso aperto, quando ci sei sopra, resta primo. Fra due persone conta anche chi hai davanti
    { const p = posti[meglio?.id], sopra = meglio?.caso === caso && p && dm < 1.7 && segnali().some((q) => q.id === meglio.id); let chi = null, voto = meglio && !meglio.n ? dm : 9;
      if (!sopra) for (const g of presenti()) { if (!g.fermo) continue; const p = dove(g), d = Math.hypot(p.x - io.x, p.z - io.z), q = d - Math.cos(Math.atan2(p.x - io.x, p.z - io.z) - io.dir) * .9; if (d < 4.4 && q < voto) { voto = q; chi = g; dm = d; } }
      if (chi) meglio = { persona: chi, id: 'p' + chi.nome, testo: `Parla con ${chi.nome}` }; }
    if (meglio?.id === 'racconto') { if (meglio.caso === caso && fase(caso) === 'riparazione') meglio.testo = `Ripara il codice di ${caso.cliente.nome}`; }
    if (!meglio && bici.vicina()) meglio = { bici: true, id: 'bici', testo: 'Sali in bici' };
    const nascosto = segreti.vicino(); if (nascosto && (!meglio || dm > 1.6)) meglio = { segreto: nascosto, id: 's' + nascosto.id, testo: nascosto.testo };
    const chiave = (q) => q && `${q.caso?.id}${q.id}${q.n}${q.testo}`;
    if (chiave(meglio) !== chiave(vicino)) { const b = el('azione'); b.hidden = !meglio; if (meglio) b.innerHTML = `${meglio.testo} <kbd>E</kbd>`; }
    vicino = meglio;
    const z = !scene.attiva && ZONE.find((q) => Math.hypot(q.x - io.x, q.z - io.z) < (q.x === -14 && q.z === 0 ? 52 : 24));
    if (z && z.nome !== zona) { zona = z.nome; suono.quartiere(zona); el('zona').textContent = zona; el('zona').classList.add('su'); clearTimeout(cercaVicino.t); cercaVicino.t = setTimeout(() => el('zona').classList.remove('su'), 2400); }
  }

  // ---------- Ciclo ----------
  let prima = 0, fotogrammi = 0;
  function passo(dt) {
    tempo += dt;
    parla += ((discorso ? 1 : 0) - parla) * (calmo ? 1 : Math.min(1, dt * 6)); muoviAbitanti(dt); suono.stanza(scene.attiva ? stanzaScena : partita ? 'minigioco' : 'citta');
    if (giocando && scene.attiva) scene.passo(dt);
    else if (giocando) { if (!discorso) muovi(dt); aggiornaGiochi(dt); if (!partita) { segreti.aggiorna(dt); favori.aggiorna(); } cercaVicino(); if (fotogrammi % 2 === 0) minimappa(); if (fotogrammi % 30 === 0) suono.mare(sfumaMare());  }
    disegna(dt); fotogrammi++;
  }
  const terra = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); terra.canvas.width = terra.canvas.height = LATO; terra.drawImage(citta.telaTerra, 0, 0, LATO, LATO); // copia piccola del terreno dipinto: dice se sotto i piedi c'è erba
  const suErba = () => { const [r, g, b] = terra.getImageData(io.x + LATO / 2, io.z + LATO / 2, 1, 1).data; return g > r + 12 && g > b + 12; };
  const sfumaMare = () => .18 + .82 * Math.max(0, Math.min(1, 1 + (bordo(io.x, io.z) + 4) / 45)); // più forte vicino alla riva
  // Se il computer fatica si tolgono prima gli effetti, quasi mai la nitidezza. Se nemmeno il disegno più leggero va più veloce, il limite non è la grafica
  // (per esempio il risparmio energetico, che ferma tutto a 30 fotogrammi al secondo): allora si torna alla qualità scelta e non si tocca più.
  const tempi = []; let partenza = null, gradino = 0, lente = 0, primaMedia = 0, bloccata = false;
  function regolaGrafica(ms) {
    if (!document.hasFocus()) { tempi.length = 0; return; }
    if (ms > 200) return; tempi.push(ms); if (tempi.length < 70) return;
    const scelto = sceltaGrafica(), chiave = scelto || 'auto'; if (partenza?.chiave !== chiave) { partenza = { chiave, livello: grafica.livello }; gradino = lente = 0; bloccata = false; tempi.length = 0; return; }
    if (bloccata) { tempi.length = 0; return; }
    const media = tempi.slice(10).sort((a, b) => a - b)[30]; tempi.length = 0; // il valore di mezzo: uno scatto isolato non conta
    if (media <= 24) { lente = 0; return; } if (++lente < 2) return; lente = 0;
    const tutti = ['alta', 'media', 'leggera'], scala = scelto ? [[scelto, 1], [scelto, .85]] : tutti.slice(tutti.indexOf(partenza.livello)).map((l) => [l, 1]).concat([['leggera', .85]]);
    if (!gradino) primaMedia = media;
    if (++gradino >= scala.length) { bloccata = true; if (media < primaMedia * .85) return; gradino = 0; }
    const [l, q] = scala[gradino]; if (grafica.livello !== l) grafica.scegli(l); grafica.qualita = q;
  }
  function ciclo(t) {
    requestAnimationFrame(ciclo);
    const vero = t - prima; prima = t;
    if (giocando && inPausa()) { suono.stanza('indagine'); return; }
    passo(Math.min(vero / 1000, .05));
    regolaGrafica(vero);
  }
  // Entra nella partita aperta (salvati): rimette al suo posto il personaggio e il caso
  function entra(nuova) {
    if (partita) esci(); finisci(); bozza = null;
    Object.assign(io, PARTENZA, salvati._posizione, { vel: 0, vy: 0, aTerra: true, passo: 0 }); Object.assign(cam, { yaw: io.dir, alto: rad(17), dist: 8.5, d: 8.5, y: undefined });
    bici.entra(); aPiedi(); rientri = 0; for (const g of GENTE) Object.assign(g, { visto: undefined, detto: undefined, frase: undefined, saluto: null, battuta: null, salto: 0 }); // un'altra partita, gente che non ti conosce
    giocando = true; mostraScadenze(); vicino = null; zona = ''; el('azione').hidden = true; el('inizio').hidden = true; el('hud').hidden = false; el('avviso').classList.remove('su');
    urta(io, .45); io.y = quota(io.x, io.z); attiva(attuale()); tela.focus();
    if (!salvati._arrivo && !CASI.some(completato) && !casoAperto()) return arriva(raccontaAtto);
    if (!casoAperto() && !raccontaAtto() && !nuova) avvisa(`Bentornat${genere('o', 'a')}, ${eroe().nome}.`);
  }
  function arriva(poi) { aPiedi(); const p = { ...io }; scene.arrivo(sicuro(eroe().nome), () => { Object.assign(cam, { yaw: io.dir, alto: rad(17), dist: 8.5, d: 8.5, y: undefined }); if (salvati._arrivo) vaiA(p.x, p.z); salvati._arrivo = 1; salva(); tela.focus(); poi?.(); }); }
  const salvaPosizione = () => { if (!giocando || scene.attiva) return; const p = partita ? partita.posto : io; salvati._posizione = { x: p.x, z: p.z, dir: io.dir }; salva(); };
  addEventListener('pagehide', salvaPosizione); document.addEventListener('visibilitychange', () => { if (document.hidden) salvaPosizione(); }); setInterval(() => { if (!inPausa()) salvaPosizione(); }, 15000);
  const menuGioco = el('menu-gioco'), conDita = () => matchMedia('(pointer:coarse)').matches;
  $$('#menu-gioco [data-apri]').forEach((b) => { b.onclick = () => { menuGioco.close(); el(b.dataset.apri).click(); }; });
  el('chiudi-menu-gioco').onclick = () => menuGioco.close(); menuGioco.addEventListener('click', (e) => { if (e.target === menuGioco) menuGioco.close(); });
  el('menu-principale').onclick = () => { menuGioco.close(); tornaAlMenu(); };
  el('apri-menu').onclick = () => { if (conDita()) { if (scene.attiva) return; ferma(); menuGioco.showModal(); } else tornaAlMenu(); };
  const tornaAlMenu = () => { if (scene.attiva) return; if (partita) esci(); finisci(); ferma(); salvaPosizione(); giocando = false; el('hud').hidden = true; el('inizio').hidden = false; menu.principale(); };
  guida = creaTutorial({ io, gesti, avvisa, saltato: () => attiva(attuale()), posto: (c, id) => postiDi.get(c)[id], vicino: () => vicino?.id, giochi: () => mini3.giochi.map((g) => g.posto), giocando: () => giocando && !scheda.open && !scene.attiva, partita: () => partita, discorso: () => discorso, graffe: () => graffe().length,
    graffaVicina: () => GRAFFE.filter((g, i) => g.h < 1.5 && !graffe().includes(i)).sort((a, b) => Math.hypot(a.x - io.x, a.z - io.z) - Math.hypot(b.x - io.x, b.z - io.z))[0],
    personaVicina: () => presenti().map(dove).sort((a, b) => Math.hypot(a.x - io.x, a.z - io.z) - Math.hypot(b.x - io.x, b.z - io.z))[0],
    vicinoA: (c, id) => { const p = postiDi.get(c)[id]; return Math.hypot(p.x - io.x, p.z - io.z) < 4.5; } });
  menu = creaConMenu(entra); menu.pronto();
  splash.passo(95); await splash.respiro(); disegna(0); splash.via(); // il primo disegno è il più lento: si fa a schermo ancora coperto
  // trascinando lo sfondo si gira il personaggio che si sta creando
  let presa = null; const sfondo = el('inizio');
  sfondo.addEventListener('pointerdown', (e) => { if (bozza && !e.target.closest('#inizio-corpo')) { presa = e.clientX; sfondo.setPointerCapture(e.pointerId); } });
  sfondo.addEventListener('pointermove', (e) => { if (presa !== null) { giraEroe += (e.clientX - presa) * .011; presa = e.clientX; } });
  for (const t of ['pointerup', 'pointercancel']) sfondo.addEventListener(t, () => { presa = null; });
  window.mondo = { regolaGrafica, persona, io, cam, passo, disegna, salta, mini3, gioca, get partita() { return partita; }, citta, grafica, vaiA, segreti, postiDi, attiva, sgombro, get caso() { return caso; }, GENTE, dove, raggiungiPersona, favori, get discorso() { return discorso; }, finisci, apriCasi, suErba, get vicino() { return vicino; }, guida, scene, bici, suBici, get luce() { return luce; } }; // per le prove
  requestAnimationFrame(ciclo);
})();
