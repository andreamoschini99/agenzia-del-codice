// Le scene animate: l'arrivo nella città in rovina, l'inizio di ogni parte della storia, il palazzo che rinasce a fine livello, la festa quando è tutto riparato.
// Una scena è una fila di quadri. Quadro: { dura, testo, piccolo, vista(k, t) -> { occhio, mira }, centro, entra(), ogni(t, dt) }. k va da 0 a 1, t sono i secondi.


function creaScene({ io, citta, calmo, suona, stanza, curato, partenza, dietroEroe }) {
  const box = document.getElementById('cinema'), testo = document.getElementById('cinema-testo'), stelle = document.getElementById('cinema-stelle'), K = citta.casa;
  let s = null, scintille = [], scritte = [], attori = [], festeggia = false;
  const liscio = (k) => k * k * (3 - 2 * k), fra = (a, b, k) => a.map((q, i) => q + (b[i] - q) * k), volo = (o1, o2, m1, m2) => (k) => { const q = calmo ? .5 : liscio(k); return { occhio: fra(o1, o2, q), mira: fra(m1, m2 || m1, q) }; };

  // ---------- Lo stato dei palazzi ----------
  const rovina = (i, si) => { K[i * 4 + 3] = si ? 1 : 0; K[i * 4] = si ? K[i * 4 + 1] - 50 : -999; };
  let forzati = new Set(); // i palazzi che adesso sta muovendo una scena
  function aggiornaCase() { for (const [i] of citta.luoghiCase) if (!forzati.has(i)) rovina(i, !curato(i === citta.AGENZIA ? -1 : i - 1)); }
  // Quanto è spenta la città attorno a un punto, da 0 a 1: un po' conta tutta l'isola, molto i palazzi vicini
  let tono = null;
  function spento(x, z, dt) {
    let a = 0, b = 0, c = 0; for (const [i, px, pz] of citta.luoghiCase) { const w = Math.exp(-((Math.hypot(px - x, pz - z) / 30) ** 2)), q = K[i * 4 + 3] > .5 ? 1 - limita((K[i * 4] - K[i * 4 + 1]) / (K[i * 4 + 2] - K[i * 4 + 1]), 0, 1) : 0; a += w; b += w * q; c += q; }
    const v = (.35 * c / citta.luoghiCase.length + .65 * (a > .02 ? b / a : c / citta.luoghiCase.length)) * .8; tono = tono === null || !dt ? v : tono + (v - tono) * Math.min(1, dt * 1.6); return tono;
  }

  // ---------- Il regista ----------
  function avvia(quadri, fine, tocco = true, ora = null) { if (s) chiudi(false); box.classList.remove('voto'); s = { quadri, fine, tocco, ora, i: -1, t: 0 }; stelle.hidden = true; box.hidden = false; document.body.classList.add('in-scena'); avanti(); }
  function avanti() {
    if (!s) return; s.i++; s.t = 0; const q = s.quadri[s.i]; if (!q) return chiudi();
    testo.innerHTML = `${q.testo || ''}${q.piccolo ? `<small>${q.piccolo}</small>` : ''}`; testo.hidden = !q.testo;
    for (const e of [testo, box]) { e.classList.remove('entra'); void e.offsetWidth; } testo.classList.add('entra'); if (q.stacco !== false) box.classList.add('entra'); q.entra?.();
  }
  function chiudi(segue = true) { const f = s?.fine; s = null; scintille = []; scritte = []; attori = []; festeggia = false; forzati.clear(); aggiornaCase(); box.hidden = true; document.body.classList.remove('in-scena'); stanza(); if (segue) f?.(); }
  function passo(dt) { if (!s) return; s.t += dt; const q = s.quadri[s.i]; q.ogni?.(s.t, dt); for (const p of scintille) { p.t += dt; p.v[1] -= p.g * dt; for (let i = 0; i < 3; i++) p.p[i] += p.v[i] * dt; } scintille = scintille.filter((p) => p.t < p.dura); if (s && s.t >= q.dura) avanti(); }
  function vista() { const q = s.quadri[s.i]; return q.vista(Math.min(1, s.t / q.dura), s.t); }
  const centro = () => s.quadri[s.i].centro?.() || [0, 0, 0];
  const COLORI = ['#ffd257', '#ff8a5c', '#5fe3ff', '#7ee2a8', '#f5ede4', '#e88fd0'];
  const scintilla = (p, v, dura, g, hex, r) => { if (scintille.length < 420) scintille.push({ p, v, dura, g, hex, r, t: 0 }); };
  // Zero da lontano: lo stesso cappotto di quando, alla fine, lo si incontra al faro
  const figura = (mobili, persona, { x, z, dir, passo = 0, vel = 0 }) => persona(mobili, { x, y: quota(x, z), z, dir, passo, vel, abito: '#6d5a48', testa: '#d9dde4', pelle: '#e2b48f', cappello: '#3a3f52', k: 1.02 });
  const busta = (mobili, a) => { const y = quota(a.x, a.z); for (const [hex, su, w, h, d] of [['#f4ead4', .06, .95, .05, .62], ['#c8402f', .1, .14, .03, .14]]) mobili.push({ maglia: citta.pezzi.cubo, tinta: colore(hex), m: M.oggetto(a.x, y + su, a.z, a.dir, w, h, d) }); };
  function disegna(mobili, persona) { for (const a of attori) (a.busta ? busta(mobili, a) : figura(mobili, persona, a)); for (const p of scintille) { const k = 1 - p.t / p.dura; mobili.push({ maglia: citta.pezzi.pallina, senzaOmbra: true, tinta: colore(p.hex), brilla: 2.2 * k + .4, m: M.oggetto(...p.p, 0, p.r * Math.sqrt(k)) }); } }

  // ---------- L'arrivo ----------
  function arrivo(nome, poi) {
    const eroeQui = (x, dir = rad(90)) => Object.assign(io, { x, z: 0, y: quota(x, 0), dir, vel: 0, vy: 0, aTerra: true }), testa = () => [io.x, io.y + 1.55, io.z], T = ARRIVO.map((t) => t.replace('{nome}', nome));
    const cammina = (v) => (t, dt) => { if (io.x >= partenza.x) { io.vel = 0; return; } io.vel = v; io.x += v * dt; io.passo += v * dt * 1.5; if (Math.floor(io.passo / Math.PI) !== s.piede) { s.piede = Math.floor(io.passo / Math.PI); suona('passo', 'strada'); } };
    for (const [i] of citta.luoghiCase) { forzati.add(i); rovina(i, true); } // anche se si rivede a partita avanzata
    avvia([
      { dura: 6.5, testo: T[0], vista: volo([-10, 62, 150], [10, 40, 112], [2, 4, 10], [4, 5, 0]), centro: () => [0, 0, 20], entra() { stanza('filmato'); suona('colonna', 'arrivo', 0); eroeQui(partenza.x - 8); io.y = -60; /* non è ancora in scena */ } },
      { dura: 6, testo: T[1], vista: volo([-66, 8.2, -66], [-48, 7.8, -66.4], [-20, 8.4, -67], [0, 8.4, -67]), centro: () => [-30, 5, -66], entra() { suona('colonna', 'arrivo', 1); } },
      { dura: 6.5, testo: T[2], vista: volo([52, 2.2, 1.5], [26, 2.6, -.5], [-10, 8, 0], [-40, 7, 0]), centro: () => [10, 0, 0], entra() { suona('crollo'); suona('colonna', 'arrivo', 2); } },
      { dura: 5.5, testo: T[3], vista: volo([-70, 2.2, 10], [-76, 2, 6.5], [-95, 5, 0], [-95, 4.2, 0]), centro: () => [-86, 0, 0], entra() { suona('colonna', 'arrivo', 3); } },
      { dura: 5, testo: T[4], centro: () => [io.x, 0, 0], entra() { eroeQui(partenza.x - 7.5); suona('colonna', 'arrivo', 4); }, ogni: cammina(1.5), vista: (k) => { const h = testa(), q = calmo ? .5 : k; return { occhio: [h[0] + 3.6 - q * .5, h[1] - .25 + q * .25, 1.5 - q * .5], mira: [h[0], h[1] - .12, h[2]] }; } },
      { dura: 5.5, testo: T[5], piccolo: 'Ogni caso risolto riaccende un palazzo.', stacco: false, centro: () => [io.x, 0, 0], entra() { suona('colonna', 'arrivo', 5); }, ogni: cammina(1.7), vista: (k) => { const h = testa(), f = dietroEroe(), q = calmo ? 1 : liscio(k), a = rad(67) - q * rad(247), r = 3.4 + (f.dist - 3.4) * q; /* gira attorno e finisce alle spalle, dove comincia il gioco */
        return { occhio: [h[0] + Math.cos(a) * r * (1 - .04 * q), h[1] + (f.occhio[1] - h[1]) * q, Math.sin(a) * r * (1 - q ** 6)], mira: fra([h[0], h[1] - .12, 0], f.mira, q) }; } }
    ], () => { Object.assign(io, partenza, { y: quota(partenza.x, partenza.z), vel: 0 }); poi?.(); }, true, TRAMONTO);
  }

  // ---------- La rinascita ----------
  // Cerca da dove si vede bene un palazzo: davanti, un po' di lato, senza muri o alberi in mezzo
  function puntoDiVista(i, x, z, gradi) {
    const base = K[i * 4 + 1], cima = K[i * 4 + 2], h = cima - base, suo = (m) => x > m.x0 - 1 && x < m.x1 + 1 && z > m.z0 - 1 && z < m.z1 + 1, stretto = innerWidth < innerHeight;
    const altri = citta.muri.filter((m) => !suo(m) && Math.hypot((m.x0 + m.x1) / 2 - x, (m.z0 + m.z1) / 2 - z) < 60).map((m) => [m.x0 - .8, m.x1 + .8, m.z0 - .8, m.z1 + .8, m.h + .6]);
    const tondi = citta.tondi.filter(([a, b, r]) => r > .4 && Math.hypot(a - x, b - z) < 45).map(([a, b, r]) => (r < .5 ? [a, b, 2.7 ** 2, quota(a, b) + 6.5, 1.5] : [a, b, (r + 1.1) ** 2, quota(a, b) + 4.8, 1])); // .45 è un albero: conta la chioma
    const coperto = (o, m) => { let n = 0; for (let k = .02; k < .9; k += .035) { const px = o[0] + (m[0] - o[0]) * k, py = o[1] + (m[1] - o[1]) * k, pz = o[2] + (m[2] - o[2]) * k; if ((px - x) ** 2 + (pz - z) ** 2 < 56) break; for (const q of altri) if (px > q[0] && px < q[1] && pz > q[2] && pz < q[3] && py < q[4]) { n += 7; break; } for (const q of tondi) if ((px - q[0]) ** 2 + (pz - q[1]) ** 2 < q[2] && py < q[3]) n += q[4] * 1.75; } return n; };
    const da = (gr, dd, alto) => { const g = rad(gradi + gr), q = [x + Math.sin(g) * dd, 0, z + Math.cos(g) * dd]; q[1] = Math.max(base, quota(q[0], q[2])) + alto; return q; }, mira = (f) => [x, base + h * f, z];
    const largo = stretto ? 1.25 : 1.1, giusta = h * 1.15 + 7, lato = (q) => [x + Math.cos(rad(gradi)) * q, base + h * .3, z - Math.sin(rad(gradi)) * q], visto = (o) => coperto(o, mira(.55)) + coperto(o, mira(.15)) * .6 + coperto(o, mira(1)) * .5 + (coperto(o, lato(5)) + coperto(o, lato(-5))) * .4 + (bordo(o[0], o[2]) > -1 ? .5 : 0);
    let meglio = null; // si prova anche il punto d'arrivo: mentre si guarda la telecamera scivola di lato
    for (const a of [34, -34, 48, -48, 20, -20, 62, -62, 8, -8]) for (const d of [giusta, h + 4, h * .85 + 4, h * .7 + 4].map((q) => Math.max(13, q) * largo)) for (const su of [3.2, 8, 15]) {
      const o1 = da(a, d * .96, su), o2 = da(a - Math.sign(a) * 11, d * 1.04, su + 1.8), n = visto(o1) + visto(o2) + Math.abs(a) * .004 + su * .05 + Math.abs(d - giusta * largo) * .05; if (!meglio || n < meglio.n) meglio = { n, o1, o2 }; }
    return { vista: volo(meglio.o1, meglio.o2, mira(.42), mira(.60)), base, cima, n: meglio.n };
  }
  // voto: le stelle prese. nuovo: false se il palazzo era già a posto (si rigioca)
  function rinascita(c, voto, nuovo, poi) {
    const i = c.capitolo + 1, [x, z, gradi] = PALAZZI[c.capitolo], { vista: occhi, base, cima } = puntoDiVista(i, x, z, gradi), case_ = c.capitolo ? [i] : [i, citta.AGENZIA], INIZIO = 1.5, SALE = calmo ? .6 : 2.9, FINE = INIZIO + SALE, r = 6.4;
    for (const q of case_) { forzati.add(q); rovina(q, nuovo); } let colpi = 0, luci = 0, via = false;
    avvia([{ dura: FINE + 1.1 + voto * .62 + 2.4, centro: () => [x, base, z], vista: occhi, testo: `Livello ${livelloDi(c)} completato`, piccolo: nuovo ? c.titolo : `${c.titolo}. Qui era già tutto riparato.`,
      entra() { stanza('indagine'); stelle.innerHTML = '<i>★</i>'.repeat(3); stelle.setAttribute('aria-label', `${voto === 1 ? '1 stella' : `${voto} stelle`} su 3`); stelle.hidden = false; box.classList.add('voto'); },
      ogni(t, dt) {
        if (t < INIZIO) return; if (!via) { via = true; suona('rinasce', SALE); }
        const k = limita((t - INIZIO) / SALE, 0, 1), fronte = base - 1 + (cima - base + 8) * (k < 1 ? k * k * (2 - k) : 1);
        for (const q of case_) { const b = K[q * 4 + 1], a = K[q * 4 + 2]; K[q * 4] = k < 1 ? b - 1 + (a - b + 8) * k * k * (2 - k) : -999; if (k === 1) K[q * 4 + 3] = 0; }
        if (k < 1 && !calmo) for (let n = 0; n < dt * 130; n++) { const g = Math.random() * 6.283, q = r * (.85 + Math.random() * .35); if (fronte < cima + 1) scintilla([x + Math.sin(g) * q, fronte + Math.random() * .6, z + Math.cos(g) * q], [Math.sin(g) * 1.6, 1.5 + Math.random() * 3, Math.cos(g) * 1.6], .7 + Math.random() * .8, 4, Math.random() < .7 ? '#ffd257' : '#ff8a5c', .05 + Math.random() * .08); }
        if (k === 1 && !luci) { luci = 1; suona('risolto'); if (!calmo) for (let n = 0; n < 110; n++) { const g = Math.random() * 6.283, v = 2 + Math.random() * 5; scintilla([x, cima + .5, z], [Math.sin(g) * v, 4 + Math.random() * 6, Math.cos(g) * v], 1.6 + Math.random() * 1.5, 5, COLORI[n % 6], .09 + Math.random() * .09); } }
        const n = Math.floor((t - FINE - .7) / .62) + 1; while (colpi < Math.min(voto, n)) { stelle.children[colpi].classList.add('accesa'); suona('stella', colpi); colpi++; }
        if (colpi === voto && n > voto && luci === 1) { luci = 2; testo.querySelector('small').textContent = nuovo && c.capitolo ? `Palazzi riaccesi: ${risolti()} su ${ULTIMO}` : nuovo ? 'Il primo palazzo è di nuovo acceso, e anche la tua agenzia.' : 'Il voto migliore resta.'; if (voto === 3) stelle.classList.add('tutte'); }
      } }], () => { stelle.classList.remove('tutte'); poi?.(); }, false);
  }

  // ---------- Una parte nuova della storia ----------
  // Quattro quadri: il quartiere dall'alto, la strada, un indizio su Zero, il palazzo del prossimo caso.
  // largo, strada, indizio: [da dove si comincia, dove si arriva, mira, mira finale]
  const cartello = (t, x, y, z, h, altro) => ({ t, x, y, z, h, fondo: '#f4ead4', ink: '#8f2f24', ...altro });
  const cammina = (a, v, dt) => { a.x += Math.sin(a.dir) * v * dt; a.z += Math.cos(a.dir) * v * dt; a.passo += v * dt * 1.5; };
  // Le altezze partono dal terreno, tranne in "largo". Chi passa davanti all'obiettivo non si disegna (abitanti, in gioco3d.js)
  const PARTI = {
    muro: { largo: [[-62, 34, -22], [6, 27, -26], [-20, 6, -68]], strada: [[34, 3, -67.5], [16, 3.6, -67], [-20, 4.5, -67]],
      indizio: [[-8, 1.9, -64.5], [-7, 1.8, -66.6], [-6.4, 1.9, -71.6]], entra() { scritte = [cartello('Tanto funziona', -6.4, quota(-6.4, -71) + 1.75, -71.3, .42)]; } },
    corsa: { largo: [[46, 30, -22], [60, 25, -18], [90, 12, -68]], strada: [[84, 4, -40], [86, 3, -46], [91, 6, -74]],
      indizio: [[88, 1.5, -48.5], [89, 1.5, -49], [78, 1.3, -57], [98, 1.3, -57.5]], entra() { attori = [{ x: 74, z: -56.5, dir: rad(91), passo: 0, vel: 13 }]; }, ogni(t, dt) { cammina(attori[0], 4.4, dt); } },
    zeta: { largo: [[34, 36, 44], [-6, 30, 46], [-14, 2, -8]], strada: [[52, 2.6, 3], [34, 3, 2], [-10, 7, -4]],
      indizio: [[-9.5, 2.1, -11], [-12, 2, -12.6], [-22.5, 2.1, -15]], entra() { scritte = [cartello('Z', -22.1, .9, -15, 2.3, { fondo: '', ink: '#c8402f' })]; } },
    faro: { largo: [[20, 30, 64], [-18, 28, 58], [-10, 2, 4]], strada: [[-60, 2.6, -3], [-40, 3, -2], [0, 7, 4]],
      indizio: [[84, 1.7, 66], [86.5, 1.7, 67.5], [103, 9, 77], [101, 6.5, 76.4]], entra() { attori = [{ x: 95, z: 74, dir: rad(60), passo: 0, vel: 0 }]; } },
    busta: { largo: [[56, 34, -26], [70, 30, -20], [98, 11, -60]], strada: [[91, 2.6, -41], [90, 2.6, -46], [100, 7, -66]],
      indizio: [[90.8, 1, -49.6], [90.9, .9, -50.4], [90.2, .7, -56]], entra() { attori = [{ busta: 1, x: 90.4, z: -53, dir: rad(25) }, { x: 88.8, z: -57, dir: rad(202), passo: 0, vel: 2.6 }]; }, ogni(t, dt) { cammina(attori[1], 1.3, dt); } },
    riva: { largo: [[58, 34, 42], [66, 28, 30], [96, 3, 6]], strada: [[96, 3, 50], [96, 3.4, 38], [96, 5, 0]],
      indizio: [[94.2, 1.3, -6], [94.5, 1.1, -5], [96, .3, -1.6]], entra() { attori = [{ busta: 1, x: 96, z: -2, dir: rad(20) }]; } }
  };
  const daTerra = (l) => l.map(([x, y, z]) => [x, y + quota(x, z), z]);
  function parte(atto, n, c, poi) {
    const p = PARTI[atto.scena[0]], q = PALAZZI[c.capitolo], suo = puntoDiVista(c.capitolo + 1, ...q), va = ([a, b, m, m2]) => volo(a, b, m, m2), qui = ([, , m, m2]) => () => { const f = m2 || m; return [f[0], 0, f[2]]; };
    avvia([
      { dura: 5, testo: atto.nome, piccolo: `Parte ${n}. ${atto.da === atto.a ? `Livello ${atto.da}` : `Livelli ${atto.da}-${atto.a}`}`, vista: va(p.largo), centro: qui(p.largo), entra() { stanza('indagine'); suona('spento'); } },
      { dura: 6.5, testo: atto.scena[1], vista: va(daTerra(p.strada)), centro: qui(p.strada) },
      { dura: 6.5, testo: atto.scena[2], vista: va(daTerra(p.indizio)), centro: qui(p.indizio), entra() { p.entra?.(); suona('indizio'); }, ogni: p.ogni },
      { dura: 5, testo: `Si comincia da ${c.cliente.nome}.`, piccolo: `Livello ${livelloDi(c)}: ${c.titolo}`, vista: suo.vista, centro: () => [q[0], 0, q[1]], entra() { scritte = []; attori = []; } }
    ], poi, true, TRAMONTO);
  }

  // ---------- La festa: tutti i palazzi riaccesi ----------
  function festa(poi) {
    const fuochi = (t) => { if (calmo || t < s.fuoco) return; s.fuoco = t + .45; const x = -50 + Math.random() * 110, z = -60 + Math.random() * 90, y = 34 + Math.random() * 16, hex = COLORI[Math.floor(Math.random() * 6)]; suona('botto'); for (let n = 0; n < 46; n++) { const a = Math.random() * 6.283, b = Math.acos(Math.random() * 2 - 1), v = 8 + Math.random() * 3; scintilla([x, y, z], [Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v], 1.5 + Math.random() * .7, 5, hex, .3); } };
    avvia([
      { dura: 6.5, testo: FESTA[0], vista: volo([46, 2.4, 0], [14, 6, 0], [0, 8, 0], [-40, 9, 0]), centro: () => [0, 0, 0], entra() { s.fuoco = 1; festeggia = true; suona('record'); }, ogni: fuochi },
      { dura: 8, testo: FESTA[1], vista: volo([30, 34, 92], [-20, 58, 128], [0, 14, 0], [0, 16, -6]), centro: () => [0, 0, 20], entra() { s.fuoco = 0; }, ogni: fuochi }
    ], poi, true, 21.8); // i fuochi si vedono meglio di notte
  }
  // ---------- I titoli di coda: un giro lento sopra l'isola, finché non si chiudono (titoli.js) ----------
  function titoli() {
    avvia([{ dura: 1e9, centro: () => [10, 0, 0], entra() { box.hidden = true; suona('record'); }, vista: (k, t) => { const a = rad(140) + (calmo ? 0 : t * .03); return { occhio: [8 + Math.sin(a) * 96, 34, Math.cos(a) * 88], mira: [4, 6, 0] }; } }], null, false, 19.2);
  }
  document.getElementById('cinema-salta').onclick = () => chiudi();
  box.addEventListener('click', (e) => { if (s?.tocco && e.target.id !== 'cinema-salta') avanti(); });
  return { get attiva() { return !!s; }, get tocco() { return !!s?.tocco; }, avanti, salta: () => chiudi(), passo, vista, centro, disegna, aggiornaCase, spento, arrivo, rinascita, parte, festa, titoli, puntoDiVista, PARTI, get ora() { return s?.ora ?? null; }, get scritte() { return scritte; }, get festeggia() { return festeggia; } };
}
