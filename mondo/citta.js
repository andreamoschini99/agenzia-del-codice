// Costruisce l'isola: terreno, strade, quartieri, palazzi (uno per capitolo) e i luoghi del caso.
// Asse x: ovest-est. Asse z: nord (negativo)-sud. Unità: metri.

const LATO = 260; // lato del quadrato dipinto come terreno
const NOMI_BREVI = { 0: 'Da Gino', 1: 'Il web', 2: 'HTML', 3: 'Git e GitHub', 4: 'Box model', 5: 'Position', 6: 'Selettori', 7: 'Flexbox', 8: 'Layout', 9: 'Media query',
  10: 'Grid', 11: 'Grid: aree', 12: 'Bootstrap', 13: "L'AI", 14: 'Prompt', 15: 'MCP e skill', 16: 'Variabili', 17: 'Condizioni', 18: 'Cicli', 19: 'Array',
  20: 'Funzioni', 21: 'Scope', 22: 'Metodi array', 23: 'DOM', 24: 'Liste e form', 25: 'Oggetti', 26: 'Destructuring', 27: 'localStorage', 28: 'HTTP e API',
  29: 'Async', 30: 'Custom agent', 31: 'Boolzapp AI' };

// capitolo: [x, z, direzione della facciata in gradi (0 sud, 90 est, 180 nord, 270 ovest)]
const PALAZZI = {
  16: [-56, -16, 0], 17: [-42, -16, 0], 18: [-28, -16, 0], 19: [0, -16, 0], 20: [14, -16, 0], 21: [28, -16, 0], 22: [42, -16, 0],
  23: [-56, 16, 180], 24: [-42, 16, 180], 25: [-28, 16, 180], 26: [0, 16, 180], 27: [14, 16, 180], 28: [28, 16, 180], 29: [42, 16, 180],
  4: [-58, -77, 0], 5: [-42, -77, 0], 6: [-26, -77, 0], 7: [-10, -77, 0], 8: [6, -77, 0], 9: [22, -77, 0],
  10: [-46, -55, 180], 11: [6, -55, 180], 12: [22, -55, 180],
  13: [72, -83, 0], 14: [90, -86, 0], 15: [104, -79, 0], 30: [107, -61, 270], 31: [104, -43, 270],
  1: [44, 82, 180], 3: [64, 82, 180], 2: [-30, 82, 180],
  0: [-78, -21, 0] // la pizzeria del tutorial, accanto all'agenzia
};
// Riva Nuova: i posti già pronti per i prossimi capitoli. Chi non ha un posto suo prende il primo libero. controlla.py avvisa quando stanno per finire.
const LOTTI = [[88, 14, 90], [104, 18, 270], [88, 28, 90], [104, 4, 270], [88, -10, 90], [104, -10, 270], [104, 32, 270], [88, -23, 90], [104, -24, 270], [104, 46, 270]];
const LOTTI_LIBERI = [...LOTTI];
for (const c of CAPITOLI) if (!PALAZZI[c.n] && LOTTI_LIBERI.length) PALAZZI[c.n] = LOTTI_LIBERI.shift();
const ZONE = [
  { nome: 'Centro JavaScript', x: -14, z: 0 }, { nome: 'Colline CSS', x: -14, z: -66 }, { nome: 'Alture AI', x: 90, z: -64 },
  { nome: 'Porto Web e Git', x: 60, z: 67 }, { nome: 'Borgo HTML', x: -30, z: 65 }, { nome: 'La tua agenzia', x: -78, z: 0 }, { nome: 'Riva Nuova', x: 96, z: 8 }
];
const STRADE = [
  { w: 12, p: [[-80, 0], [66, 0]] }, { w: 8, p: [[-14, 0], [-14, -66]] }, { w: 8, p: [[-64, -66], [34, -66], [80, -64]] },
  { w: 8, p: [[-14, 0], [-14, 56], [-24, 65]] }, { w: 8, p: [[66, 0], [78, -22], [88, -54]] }, { w: 8, p: [[66, 0], [73, 34], [66, 66]] },
  { w: 8, p: [[-24, 65], [20, 68], [66, 66], [88, 68]] },
  { w: 8, p: [[66, 0], [96, 2]] }, { w: 8, p: [[91, -52], [96, -30], [96, 48], [97, 60], [88, 68]] }
];
const PIAZZE = [[-78, 0, 13], [66, 0, 13], [-30, 65, 12], [90, -64, 14], [66, 66, 9]];

// Luoghi del caso 1: dove sono, dove ti fermi, che cosa dice il pulsante
const POSTI = {
  'menu-fantasma': {
    racconto: { x: 28, z: 7.6, testo: 'Parla con Ada', nome: 'Bar di Ada' },
    giornale: { x: 21, z: -7, testo: 'Leggi il Corriere del Codice', nome: 'Edicola' },
    codice: { x: 35, z: 8.2, testo: 'Leggi script.js', nome: 'Quadro del codice' },
    microfoni: { x: 21, z: 8.2, testo: 'Usa i microfoni', nome: 'Due microfoni' },
    console: { x: 61.5, z: 0, testo: 'Guarda la console', nome: 'Torre della Console' },
    network: { x: 81, z: 58, testo: 'Controlla le consegne', nome: 'Deposito Network' },
    fornitore: { x: 74, z: 63, testo: 'Interroga il fornitore', nome: 'Il fornitore' },
    commit: { x: 99.5, z: 74, testo: "Consulta l'archivio dei commit", nome: 'Faro dei Commit' },
    elements: { x: -42, z: 66, testo: 'Esamina lo scheletro della pagina', nome: 'Cantiere Elements' },
    accusa: { x: -83.5, z: 0, testo: "Fai l'accusa", nome: 'La tua agenzia' },
    riparazione: { x: 31, z: 7.8, testo: 'Ripara il codice', nome: 'Bar di Ada' }
  }
};

// Prati lasciati liberi per i minigiochi: [x0, x1, z0, z1]
const AREE_GIOCO = [[-99, -69, 15, 70], [5, 39, 26, 61], [-100, -66, -88, -61], [78, 112, -32, 54], [-57, -20, 22, 43], [41, 63, 25, 54], [-10, 8, 24, 52], [32, 57, -95, -70], [33, 47, -45, -31]];

// distanza con segno dal bordo dell'isola (negativa = a terra)
function bordo(x, z) {
  const qx = Math.abs(x - 5) - 111 + 30, qz = Math.abs(z + 3) - 95 + 30;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - 30;
}
function quota(x, z) {
  const h = 5 * sfuma(-26, -46, z * 1) + 5 * (1 - sfuma(26, 47, Math.hypot(x - 90, z + 64)));
  const s = bordo(x, z);
  return s < -1 ? h : h + (-7 - h) * sfuma(-1, 9, s);
}

function costruisciCitta(grafica) {
  let seme = 7;
  const caso = () => { seme = (seme * 16807) % 2147483647; return seme / 2147483647; };
  const scegli = (a) => a[Math.floor(caso() * a.length)];
  const f = new Forme(MATERIA.intonaco), verde = new Forme(); // verde: alberi e lampioni, che svaniscono se coprono il personaggio
  const muri = [], tondi = [], luci = [], aloni = [];
  const muro = (x, z, w, d, h) => muri.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h: quota(x, z) + h });
  const alone = (x, y, z, hex, forza, grandezza) => aloni.push(x, y, z, ...colore(hex).map((c) => c * forza), grandezza, f.casa);
  const luce = (x, y, z) => luci.push([x, y, z, f.casa]);
  // Le case: ogni palazzo ha un numero (capitolo + 1, l'agenzia 47) scritto nei suoi vertici. Finché il livello non è completato è in rovina: crepe, vetri rotti e luci spente le disegna la scheda grafica.
  // Alberi, lampioni e case senza livello seguono il palazzo più vicino.
  const AGENZIA = 47, luoghiCase = [...Object.entries(PALAZZI).map(([n, p]) => [Number(n) + 1, p[0], p[1]]), [AGENZIA, -95, 0]], casa = new Float32Array(48 * 4);
  for (let i = 0; i < 48; i++) casa.set([-999, 0, 10, 0], i * 4);
  const di = (i, fn) => { const prima = f.casa; f.casa = verde.casa = i; fn(); f.casa = verde.casa = prima; };
  const vicina = (x, z, max = 999) => { const [i, d] = luoghiCase.map(([n, a, b]) => [n, Math.hypot(a - x, b - z)]).sort((a, b) => a[1] - b[1])[0]; return d < max ? i : 0; };
  const misure = (i, base, cima) => { casa[i * 4 + 1] = base; casa[i * 4 + 2] = cima; };

  // ---------- Terreno dipinto (è anche la mappa) ----------
  const K = 2048, KC = matchMedia('(pointer:coarse)').matches ? 2048 : 4096;
  const tela = document.createElement('canvas'); tela.width = tela.height = K;
  const t = tela.getContext('2d');
  t.scale(K / LATO, K / LATO); t.translate(LATO / 2, LATO / 2);
  // Un secondo foglio dice di che cosa è fatto il terreno. Lo legge la scheda grafica, che disegna i dettagli: nero erba, rosso asfalto, verde lastre, blu sabbia, bianco vernice, giallo superfici dipinte
  const foglioClassi = document.createElement('canvas'); foglioClassi.width = foglioClassi.height = KC;
  const m = foglioClassi.getContext('2d'), ASFALTO = '#f00', LASTRE = '#0f0', SABBIA = '#00f', VERNICE = '#fff', DIPINTO = '#ff0';
  m.scale(KC / LATO, KC / LATO); m.translate(LATO / 2, LATO / 2); m.fillStyle = '#000'; m.fillRect(-130, -130, 260, 260);
  const cerchio = (x, z, r, hex, classe) => { for (const [c, q] of [[t, hex], [m, classe]]) if (q) { c.fillStyle = q; c.beginPath(); c.arc(x, z, r, 0, 7); c.fill(); } };
  const anello = (x, z, r, hex, w) => { for (const [c, q] of [[t, hex], [m, VERNICE]]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.arc(x, z, r, 0, 7); c.stroke(); } };
  const campo = (x, z, w, d, r, hex, classe) => { for (const [c, q] of [[t, hex], [m, classe]]) { c.fillStyle = q; c.beginPath(); c.roundRect(x, z, w, d, r); c.fill(); } };
  t.fillStyle = '#5d8a55'; t.fillRect(-130, -130, 260, 260);
  for (let i = 0; i < 2600; i++) { t.fillStyle = scegli(['#54804e', '#67955b', '#5a8756', '#6f9c5e']); t.globalAlpha = .35; t.beginPath(); t.ellipse(caso() * 260 - 130, caso() * 260 - 130, 1 + caso() * 5, 1 + caso() * 4, caso() * 3, 0, 7); t.fill(); }
  t.globalAlpha = 1;
  for (const [c, stile] of [[t, '#d9c08c'], [m, SABBIA]]) { c.beginPath(); c.roundRect(-109, -101, 228, 196, 33); c.strokeStyle = stile; c.lineWidth = 14; c.stroke(); }
  campo(26, 60, 66, 36, 0, '#8d8f96', LASTRE); cerchio(100, 76, 11, '#8d8f96', LASTRE); // banchine del porto
  campo(-66, -24, 132, 48, 0, '#9a96a0', LASTRE); // centro lastricato
  t.lineJoin = t.lineCap = m.lineJoin = m.lineCap = 'round';
  const traccia = (q, w, stile, classe, tratti = []) => { for (const [c, x] of [[t, stile], [m, classe]]) { c.beginPath(); q.p.forEach((k, i) => (i ? c.lineTo(...k) : c.moveTo(...k))); c.strokeStyle = x; c.lineWidth = w; c.setLineDash(tratti); c.stroke(); c.setLineDash([]); } };
  STRADE.forEach((q) => traccia(q, q.w + 5, '#b3adb0', LASTRE));
  PIAZZE.forEach(([x, z, r]) => cerchio(x, z, r, '#b3adb0', LASTRE));
  STRADE.forEach((q) => traccia(q, q.w + .36, '#d8d4d2', VERNICE)); STRADE.forEach((q) => traccia(q, q.w, '#4a4d5c', ASFALTO));
  t.lineCap = m.lineCap = 'butt'; STRADE.forEach((q) => traccia(q, .2, '#e6d9b0', VERNICE, [2.2, 2.6]));
  PIAZZE.forEach(([x, z, r]) => { cerchio(x, z, r - 1.5, '#b9a99c', LASTRE); anello(x, z, r - 1.5, '#d8d4d2', .2); });
  // campi dei minigiochi: pista dei commit e contenitore di Flexbox
  cerchio(22, 42, 14, '#c98f6a', DIPINTO); cerchio(22, 42, 8, '#6f9c5e', '#000'); for (const r of [8, 11, 14]) anello(22, 42, r, '#f2e4d0', .18);
  campo(-96, 24, 24, 41, 0, '#3f7f95', DIPINTO); // la vasca del salto dei tipi
  campo(-97.5, -86, 30.5, 23, 0, '#b3adb0', LASTRE); campo(-93, -82, 18, 8, 0, '#e8e2da', DIPINTO);
  campo(-54.5, 31.6, 25, 10.8, 3, '#7d9a5c', DIPINTO); // giardino dei cicli
  cerchio(52, 42, 9.5, '#7f8ea6', DIPINTO); for (const r of [3, 6, 9.2]) anello(52, 42, r, '#dfe6f2', .18); // pioggia di status
  campo(-8, 27, 14, 23, 2, '#c9b28e', DIPINTO); // torre dei tag
  campo(34, -92, 20, 17, 2, '#b3adb0', LASTRE); // tre porte
  for (const x of [-20.5, 21]) for (let k = -5.2; k < 5.4; k += 1.3) campo(x - 1.5, k, 3, .65, 0, '#e9e5df', VERNICE); // strisce pedonali

  // ---------- Terreno in rilievo ----------
  const terra = new Forme(MATERIA.terreno), P = 2.5, bianco = '#ffffff', pt = (x, z) => [x, quota(x, z), z];
  for (let x = -120; x < 130; x += P) for (let z = -112; z < 108; z += P) {
    if (bordo(x, z) > 14) continue;
    const [a, b, c, d] = [pt(x, z), pt(x, z + P), pt(x + P, z + P), pt(x + P, z)];
    if (a[1] === b[1] && b[1] === c[1] && c[1] === d[1]) terra.faccia([a, b, c, d], [1, 1, 1]);
    else { // normali morbide sui pendii
      const n = (q) => norma([quota(q[0] - 1, q[2]) - quota(q[0] + 1, q[2]), 2, quota(q[0], q[2] - 1) - quota(q[0], q[2] + 1)]);
      for (const q of [a, b, c, a, c, d]) terra.v.push(...q, ...n(q), 1, 1, 1, 0, MATERIA.terreno, 0, 0);
    }
  }
  const mare = new Forme(); mare.v.length = 0;
  for (const q of [[-600, -600], [-600, 600], [600, 600], [-600, -600], [600, 600], [600, -600]]) mare.v.push(q[0], -1.5, q[1]);

  // ---------- Scritte ----------
  const foglio = document.createElement('canvas'); foglio.width = foglio.height = 2048;
  const s = foglio.getContext('2d'); let sx = 0, sy = 0, riga = 0;
  const TIT = '"Avenir Next Condensed","Arial Narrow","Roboto Condensed",sans-serif';
  function cartello(gruppo, x, y, z, w, h, gradi, pw, ph, disegna) {
    if (sx + pw > 2048) { sx = 0; sy += riga + 4; riga = 0; }
    s.save(); s.beginPath(); s.rect(sx, sy, pw, ph); s.clip(); s.translate(sx, sy); disegna(s, pw, ph); s.restore();
    const g = f.gira(x, z, rad(gradi)), u0 = (sx + 1) / 2048, u1 = (sx + pw - 1) / 2048, v0 = (sy + 1) / 2048, v1 = (sy + ph - 1) / 2048, a = w / 2;
    const q = [[...g(-a, y, 0), u0, v1], [...g(a, y, 0), u1, v1], [...g(a, y + h, 0), u1, v0], [...g(-a, y + h, 0), u0, v0]];
    for (const i of [0, 1, 2, 0, 2, 3]) gruppo.push(...q[i], f.casa);
    sx += pw + 4; riga = Math.max(riga, ph);
  }
  const fisso = [], prima = [], dopo = [];
  const scritta = (testo, fondo, inchiostro, px = 62) => (c, w, h) => {
    c.fillStyle = fondo; c.fillRect(0, 0, w, h); c.fillStyle = inchiostro; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `700 ${px}px ${TIT}`; c.fillText(testo, w / 2, h / 2 + 3, w - 24);
  };
  const righe = (testi, fondo, px, font, x0 = 20) => (c, w, h) => {
    c.fillStyle = fondo; c.fillRect(0, 0, w, h); c.textBaseline = 'top';
    testi.forEach(([testo, col], i) => { c.font = `${px}px ${font}`; c.fillStyle = col; c.fillText(testo, x0, 16 + i * px * 1.3); });
  };

  // ---------- Pezzi ----------
  const con = (mat, fn, q = mat === MATERIA.foglie || mat === MATERIA.ringhiera ? verde : f) => { const prima = q.mat; q.mat = mat; fn(); q.mat = prima; }; // foglie e ringhiere hanno buchi: stanno tutte in verde
  // un pannello appoggiato alla facciata g. lato: 0 davanti, 90 a destra, 180 dietro, 270 a sinistra. Le coordinate sulla faccia vanno da 0 a 1
  let vetri = 0; // ogni vetro ha un numero da 0 a 15, nascosto nella coordinata: decide come si rompe
  const pannello = (q, g, lato, lx, y, lz, w, h, col, brilla = 0, uMax = 1) => { const u0 = q.mat === MATERIA.vetro ? 2 * ((vetri += 7) % 16) : 0, a = w / 2, k = lato === 180 || lato === 270 ? -1 : 1, p = (dx, yy) => g(lx + (lato % 180 ? 0 : dx), yy, lz + (lato % 180 ? -dx : 0));
    q.faccia([p(-a * k, y), p(a * k, y), p(a * k, y + h), p(-a * k, y + h)], col, brilla, [[u0, 0], [u0 + uMax, 0], [u0 + uMax, 1], [u0, 1]]); };
  const ACCESE = ['#f7b65e', '#f2a24c', '#f9c77a', '#ffd9a0'], SPENTE = ['#2b3656', '#34426a', '#3d4c74'];
  // persiane: colore delle ante, se ci sono
  const finestra = (g, lato, lx, y, lz, w, h, accesa, persiane) => {
    const fuori = (k) => (lato === 0 ? [0, k] : lato === 180 ? [0, -k] : lato === 90 ? [k, 0] : [-k, 0]), in2 = (k, dx = 0) => { const [a, b] = fuori(k), s1 = lato % 180 ? [0, -dx] : [dx, 0]; return [lx + a + s1[0], lz + b + s1[1]]; };
    con(MATERIA.vetro, () => pannello(f, g, lato, lx, y, lz, w, h, colore(scegli(accesa ? ACCESE : SPENTE)), accesa ? .25 + caso() * .3 : 0));
    // davanzale e architrave: solo le facce che si vedono
    for (const [yy, hh, sp, hex, largo] of [[y - .14, .14, .24, '#d8cdbf', w + .3], [y + h, .16, .13, '#cbbfb2', w + .24]]) {
      const [ax, az] = in2(sp), [bx, bz] = in2(0); pannello(f, g, lato, ax, yy, az, largo, hh, colore(hex));
      const k = largo / 2, p = (x0, z0, dx, q) => g(x0 + (lato % 180 ? 0 : dx), q, z0 + (lato % 180 ? -dx : 0)), s1 = lato === 180 || lato === 270 ? -1 : 1;
      f.faccia([p(ax, az, -k * s1, yy + hh), p(ax, az, k * s1, yy + hh), p(bx, bz, k * s1, yy + hh), p(bx, bz, -k * s1, yy + hh)], colore(hex)); f.faccia([p(bx, bz, -k * s1, yy), p(bx, bz, k * s1, yy), p(ax, az, k * s1, yy), p(ax, az, -k * s1, yy)], colore(hex));
    }
    if (persiane) con(MATERIA.legno, () => { for (const q of [-1, 1]) { const [ax, az] = in2(.07, q * (w / 2 + .24)); pannello(f, g, lato, ax, y - .02, az, .44, h + .04, colore(persiane)); } });
  };
  function facciate(x, z, gradi, w, d, y0, y1, accese, { passo = 2.3, persiane, balconi = 0, fiori = 0 } = {}) {
    const g = f.gira(x, z, rad(gradi)); let piano = 0;
    for (let y = y0; y + 1.7 < y1; y += 3, piano++) {
      for (let lx = -w / 2 + 1.4; lx <= w / 2 - 1.3; lx += passo) {
        const balcone = piano % 2 === 0 && y + 3 < y1 && caso() < balconi; finestra(g, 0, lx, y, d / 2 + .06, 1.2, 1.6, caso() < accese, balcone ? null : persiane); finestra(g, 180, lx, y, -d / 2 - .06, 1.2, 1.6, caso() < accese, persiane);
        if (balcone) { const [a, , b] = g(lx, 0, d / 2 + .5); con(MATERIA.pietra, () => f.scatola(a, y - .34, b, 2, .18, 1, '#d8cdbf', { gira: rad(gradi) }));
          const nero = colore('#2a3142'); con(MATERIA.ringhiera, () => { pannello(verde, g, 0, lx, y - .16, d / 2 + .97, 1.96, .95, nero, 0, 1.96); for (const q of [-1, 1]) pannello(verde, g, 90, lx + q * .97, y - .16, d / 2 + .5, .94, .95, nero, 0, .94); });
          if (caso() < .6) { const [c, , e] = g(lx + .55, 0, d / 2 + .6); f.tondo(c, y - .16, e, .13, .18, .3, '#a8583c', { lati: 7 }); con(MATERIA.foglie, () => verde.sfera(c, y + .35, e, .32, '#4f9158', { lati: 7, anelli: 5 })); } }
        else if (caso() < fiori) { const [a, , b] = g(lx, 0, d / 2 + .26); f.scatola(a, y - .02, b, 1.2, .2, .26, '#a8583c', { gira: rad(gradi) }); const hex = scegli(['#e8607a', '#ffd257', '#f5ede4', '#c86bd0']); con(MATERIA.foglie, () => { for (const q of [-.38, 0, .38]) { const [c, , e] = g(lx + q, 0, d / 2 + .27); verde.sfera(c, y + .27, e, .2, q ? '#4f9158' : hex, { lati: 6, anelli: 4 }); } }); }
      }
      for (let lz = -d / 2 + 1.4; lz <= d / 2 - 1.3; lz += passo) { finestra(g, 90, w / 2 + .06, y, lz, 1.2, 1.6, caso() < accese, persiane); finestra(g, 270, -w / 2 - .06, y, lz, 1.2, 1.6, caso() < accese, persiane); }
    }
  }
  function ingresso(x, z, gradi, d, y, n, colPorta, insegna = '#1d2c45', tenda = true) {
    const g = f.gira(x, z, rad(gradi)), avanti = (k, lx = 0) => g(lx, 0, d / 2 + k), r = { gira: rad(gradi) };
    let [a, , b] = avanti(.04); con(MATERIA.pietra, () => f.scatola(a, y, b, 2.4, 2.86, .2, '#d8cdbf', r));
    [a, , b] = avanti(.1); con(MATERIA.legno, () => f.scatola(a, y, b, 1.9, 2.6, .2, colPorta, r));
    con(MATERIA.vetro, () => { for (const q of [-.45, .45]) pannello(f, g, 0, q, y + 1.25, d / 2 + .21, .66, 1.1, colore('#f7c67e'), .35); }); for (const q of [-.12, .12]) { [a, , b] = avanti(.26, q); f.sfera(a, y + 1.05, b, .05, '#e0a93a', { lati: 6, anelli: 4, brilla: .2 }); }
    [a, , b] = avanti(.5); con(MATERIA.pietra, () => { f.scatola(a, y - .02, b, 3, .16, 1.1, '#c9c2bb', r); });
    for (const lx of [-3.2, 3.2]) { [a, , b] = avanti(.06, lx); con(MATERIA.legno, () => f.scatola(a, y + .55, b, 2.6, 2.2, .14, colPorta, r)); con(MATERIA.vetro, () => pannello(f, g, 0, lx, y + .8, d / 2 + .15, 2.4, 1.8, colore('#f4b565'), .34)); [a, , b] = avanti(.22, lx); con(MATERIA.pietra, () => f.scatola(a, y + .42, b, 2.8, .14, .42, '#d8cdbf', r)); }
    if (tenda) for (const lx of [-3.2, 3.2]) for (let i = 0; i < 6; i++) con(MATERIA.stoffa, () => { // tende a righe sopra le vetrine
      const c = colore(i % 2 ? '#f3e9da' : colPorta), x0 = lx - 1.41 + i * .47, x1 = x0 + .47, A = g(x0, y + 2.98, d / 2 + .1), B = g(x1, y + 2.98, d / 2 + .1), C = g(x1, y + 2.5, d / 2 + 1.15), D = g(x0, y + 2.5, d / 2 + 1.15), giu = ([p, q, k]) => [p, q - .22, k];
      verde.faccia([D, C, B, A], c); verde.faccia([giu(D), giu(C), C, D], c); }, verde);
    [a, , b] = avanti(.12); f.scatola(a, y + 3, b, 7.2, 1.15, .24, insegna, r);
    [a, , b] = avanti(.26); cartello(fisso, a, y + 3.05, b, 7, 1.05, gradi, 420, 63, (c, w, h) => {
      c.fillStyle = insegna; c.fillRect(0, 0, w, h); c.textBaseline = 'middle'; c.font = `700 46px ${TIT}`;
      c.fillStyle = '#ffd257'; c.textAlign = 'left'; c.fillText(n, 14, h / 2 + 2);
      c.fillStyle = '#f2f5fa'; c.fillText(NOMI_BREVI[n] || CASI.find((q) => q.capitolo === n)?.breve || CAPITOLI.find((q) => q.n === n).titolo, 78, h / 2 + 2, w - 92);
    });
  }
  const albero = (...a) => di(vicina(a[0], a[1], 34), () => pianta1(...a)), lampione = (x, z) => di(vicina(x, z), () => lampione1(x, z));
  function pianta1(x, z, k = 1) {
    const y = quota(x, z), c = scegli(['#3f7d4f', '#4c8a4c', '#5b9350', '#39714f', '#7d9a4a']);
    con(MATERIA.legno, () => { verde.tornito(x, y - .2, z, [[0, .42 * k], [.35 * k, .24 * k], [1.4 * k, .17 * k], [2.5 * k, .13 * k]], '#6b4a35', { lati: 7 }); }, verde);
    const chiaro = scegli(['#64924a', '#6f9a4c', '#5d8f4c']);
    con(MATERIA.foglie, () => {
      if (caso() < .3) for (const [h, r, a] of [[1.1, 1.65, 2], [2.3, 1.3, 1.8], [3.5, .9, 1.7]]) verde.tornito(x, y + h * k, z, [[0, 0], [.02, r * .6 * k], [.12 * k, r * k], [a * .5 * k, r * .52 * k], [a * k, 0]], h > 3 ? chiaro : c, { lati: 11 });
      else { verde.sfera(x, y + 3.1 * k, z, 1.45 * k, c, { lati: 11, anelli: 7, ruga: .22 });
        for (let i = 0, g0 = caso() * 6; i < 4; i++) { const a = g0 + i * 1.57, r = (.8 + caso() * .35) * k; verde.sfera(x + Math.sin(a) * 1.05 * k, y + (2.5 + caso() * .8) * k, z + Math.cos(a) * 1.05 * k, r, i % 2 ? c : chiaro, { lati: 8, anelli: 5, ruga: .2 }); }
        verde.sfera(x + .2 * k, y + 4.1 * k, z, .85 * k, chiaro, { lati: 8, anelli: 5, ruga: .2 }); }
    }, verde);
    tondi.push([x, z, .45]);
  }
  function lampione1(x, z) {
    const y = quota(x, z);
    con(MATERIA.metallo, () => { verde.tornito(x, y, z, [[0, .3], [.12, .3], [.2, .2], [.5, .17], [.6, .11], [2.2, .07], [2.26, .12], [2.32, .07], [3.9, .055], [4, .16], [4.08, .2]], '#2a3142', { lati: 9 });
      verde.tornito(x, y + 4.72, z, [[0, .36], [.06, .34], [.22, .12], [.3, .04], [.42, .03]], '#2a3142', { lati: 9 }); }, verde);
    verde.tornito(x, y + 4.08, z, [[0, .17], [.3, .28], [.64, .31]], '#ffdf9e', { lati: 9, brilla: 1.7 });
    luce(x, y + 4.2, z); alone(x, y + 4.4, z, '#ffb45c', .5, 3.4); tondi.push([x, z, .3]);
  }
  const cassa = (x, z, w = 1, hex = '#a9794c', y = 0) => { con(MATERIA.legno, () => f.scatola(x, quota(x, z) + y, z, w, w, w, hex, { gira: caso() })); if (!y) tondi.push([x, z, w * .6]); };

  // ---------- I palazzi ----------
  const altezza = (n) => 6 + ((CAPITOLI.find((c) => c.n === n)?.parole || 0) / 19000) * 20;
  const ingressi = [];
  // Macerie davanti a un palazzo in rovina: spariscono quando rinasce. Non fermano chi cammina, quindi stanno basse e ai lati
  function macerie(x, z, gradi, w, d, hex) {
    let seme2 = Math.abs(x * 31 + z * 17) + 5; const k = () => { seme2 = (seme2 * 16807 + 11) % 2147483647; return seme2 / 2147483647; }; // un caso tutto suo: il resto della città non si sposta
    const g = f.gira(x, z, rad(gradi)), prima = f.casa; f.casa += 64; // 64 × 16 = 1024: il segno delle macerie
    const pezzo = (lx, lz, h0, a, b, c, col, mat) => { const [px, , pz] = g(lx, 0, lz), y = quota(px, pz); con(mat, () => f.scatola(px, y + h0 - .06, pz, a, b, c, col, { gira: k() * 6 }), f); };
    for (const q of [-1, 1]) for (let i = 0; i < 26; i++) { // due mucchi agli angoli
      const r = k(), an = k() * 6.28, lx = q * (w / 2 + .35) + Math.sin(an) * r * 1.5, lz = d / 2 - .9 + Math.cos(an) * r * 1.7, l = .22 + k() * .5; pezzo(lx, lz, (1 - r) * .85 * k(), l, l * (.4 + k() * .5), l * (.5 + k() * .5), k() < .5 ? hex : ['#8d857e', '#6b4236', '#5a5560'][Math.floor(k() * 3)], k() < .5 ? MATERIA.pietra : MATERIA.mattoni); }
    for (let i = 0; i < 22; i++) { const l = .08 + k() * .16; pezzo((k() - .5) * (w + 3), d / 2 + .5 + k() * 2.6, 0, l, l * .7, l, k() < .5 ? hex : '#77706c', MATERIA.pietra); }
    for (let i = 0; i < 5; i++) pezzo((k() - .5) * (w + 2), d / 2 + .7 + k() * 1.6, .02, 1.1 + k() * .9, .07, .2, '#6b4a35', MATERIA.legno);
    for (const q of [-1, 1]) { const [px, , pz] = g(q * (w / 2 + 1.5), 0, d / 2 + 1.3), y = quota(px, pz), r = { gira: rad(gradi) + q * .35 }; // transenne a righe
      for (const h of [.55, .9]) for (let i = 0; i < 6; i++) { const [a, , b] = f.gira(px, pz, r.gira)(-.8 + i * .32, 0, 0); f.scatola(a, y + h, b, .32, .2, .05, i % 2 ? '#e8e2da' : '#c8402f', r); }
      for (const e of [-.75, .75]) { const [a, , b] = f.gira(px, pz, r.gira)(e, 0, 0); f.scatola(a, y, b, .07, 1.15, .4, '#4a4d5c', r); } }
    f.casa = prima;
  }
  // Due superfici non stanno mai alla stessa altezza, nemmeno se una copre l'altra: quando il tetto è rotto si vedono tutte e due, e sfarfallano
  for (const [chiave, [x, z, gradi]] of Object.entries(PALAZZI).sort(([a], [b]) => (a > 0 ? a : 99) - (b > 0 ? b : 99))) {
    const n = Number(chiave), y = quota(x, z), h = altezza(n), r = { gira: rad(gradi) };
    f.casa = verde.casa = n + 1; let tinta = '#8d857e';
    const js = (n >= 16 && n <= 29) || n > 31, css = n >= 4 && n <= 12, ai = [13, 14, 15, 30, 31].includes(n);
    if (js) {
      const c = ['#b8604a', '#7f86a8', '#c99b6b', '#8a6f8f', '#5f8a94', '#a6545c', '#9aa0b5'][n % 7], w = 11, d = 10; tinta = c; misure(n + 1, y, y + h);
      con(n % 3 ? MATERIA.mattoni : MATERIA.intonaco, () => f.scatola(x, y - 2, z, w, h + 1.9, d, c, r)); con(MATERIA.pietra, () => f.scatola(x, y, z, w + .3, 4.35, d + .3, '#6a6474', r));
      con(MATERIA.pietra, () => { f.scatola(x, y + 4.4, z, w + .6, .22, d + .6, '#d8cdbf', r); f.scatola(x, y + h - .3, z, w + .3, .25, d + .3, '#cbbfb2', r); f.scatola(x, y + h, z, w + .8, .28, d + .8, '#e3d8cb', r);
        for (const [a, b, e, g1] of [[0, d / 2 + .1, w + .5, .25], [0, -d / 2 - .1, w + .5, .25], [w / 2 + .1, 0, .25, d + .5], [-w / 2 - .1, 0, .25, d + .5]]) { const [p, , q] = f.gira(x, z, rad(gradi))(a, 0, b); f.scatola(p, y + h + .2, q, e, .63, g1, '#d8cdbf', r); } });
      con(MATERIA.metallo, () => { for (const [a, b] of [[3.6, -2.6], [2.1, -3]]) { f.scatola(x + a, y + h + .2, z + b, 1.1, .88, .9, '#aab0bd'); f.tondo(x + a, y + h + 1.05, z + b, .34, .34, .09, '#3b4257', { lati: 10 }); } });
      f.scatola(x, y + h + .15, z, w * .5, 2.4, d * .45, c, r); f.scatola(x, y + h + 2.6, z, w * .5 + .4, .2, d * .45 + .4, '#cbbfb2', r);
      con(MATERIA.legno, () => { f.tondo(x + 3.4, y + h + .9, z + 2.4, 1, 1, 1.65, '#8a6248', { lati: 14 }); for (const [a, b] of [[.6, .6], [-.6, .6], [.6, -.6], [-.6, -.6]]) f.scatola(x + 3.4 + a, y + h + .2, z + 2.4 + b, .14, .8, .14, '#4a372c'); }); con(MATERIA.metallo, () => f.tondo(x + 3.4, y + h + 2.6, z + 2.4, 1.2, 0, .8, '#5c4438', { lati: 14 }));
      f.tondo(x - 3.6, y + h + .5, z - 2, .07, .05, 4, '#3b4257', { lati: 5 }); alone(x - 3.6, y + h + 4.6, z - 2, '#ff5a4a', .5, 1.2);
      facciate(x, z, gradi, w, d, y + 5.4, y + h, n === 28 ? .75 : .38, { balconi: .34, fiori: .1 }); muro(x, z, w, d, h);
    } else if (css) {
      const c = ['#e58f7b', '#f0c36a', '#8fc0a9', '#7fa8d9', '#d88fb0', '#b7a1dc', '#f2a65a', '#9ccf7e', '#e9b9a0'][n - 4], w = 10, d = 9, k = h * .7; tinta = c; misure(n + 1, y, y + k + (n % 3 ? 3.4 : .4));
      f.scatola(x, y - 2, z, w, k + 1.94, d, c, r); con(MATERIA.pietra, () => { f.scatola(x, y, z, w + .3, .9, d + .3, '#e6dccf', r); f.scatola(x, y + 4.35, z, w + .24, .2, d + .24, '#f4ece2', r); });
      if (n % 3 === 0) { f.scatola(x, y + k, z, w + .6, .5, d + .6, '#f4ece2', r); con(MATERIA.foglie, () => { for (const q of [-3.4, -1.7, 0, 1.7, 3.4]) verde.sfera(x + q, y + k + .8, z + (q % 2 ? 1 : -1), .85, '#4c8a4c', { lati: 9, anelli: 6, ruga: .2 }); }); }
      else f.tetto(x, y + k, z, w + 1.2, 3.4, d + 1.2, scegli(['#8c4a44', '#4b5f86', '#7a4f6b']), rad(gradi));
      facciate(x, z, gradi, w, d, y + 4.9, y + k, .45, { persiane: ['#3f6f63', '#4b5f86', '#7a4f6b', '#8a5a3c'][n % 4], fiori: .4 }); muro(x, z, w + .8, d + .8, k + 3);
      const g = f.gira(x, z, rad(gradi)); for (const q of [-4.2, 4.2]) { const [a, , b] = g(q, 0, d / 2 + 1); con(MATERIA.foglie, () => { verde.sfera(a, y + .4, b, .7, '#4f9158', { lati: 9, anelli: 6, ruga: .15 }); for (let i = 0; i < 5; i++) verde.sfera(a + Math.sin(i * 2.4) * .45, y + .75 + (i % 2) * .22, b + Math.cos(i * 2.4) * .4, .12, scegli(['#ff8fa8', '#ffe07a', '#ffffff']), { lati: 5, anelli: 3 }); }); }
    } else if (ai) {
      const k = h + 4, w = 10; misure(n + 1, y, y + k + 2.9);
      con(MATERIA.pannelli, () => f.tondo(x, y - 2, z, 5, 4.2, k + 2, '#cfd8e8', { lati: 28 }));
      for (let q = 6; q < k; q += 3) f.tondo(x, y + q, z, 5.02 - .8 * (q / k) + .12, 5.02 - .8 * (q / k) + .1, .3, '#5fe3ff', { lati: 28, brilla: .8 });
      con(MATERIA.metallo, () => f.sfera(x, y + k, z, 4.2, '#a9bbdc', { lati: 28, anelli: 14, schiaccia: .7 })); f.tondo(x, y + k + 2.6, z, .12, .04, 4, '#dfe6f2', { lati: 5 });
      f.sfera(x, y + k + 6.6, z, .3, '#5fe3ff', { brilla: 2 }); alone(x, y + k + 6.6, z, '#48c8ff', .8, 3.5);
      con(MATERIA.pannelli, () => f.scatola(x, y, z, 8, 4.3, w + .1, '#b9c5da', r)); muro(x, z, w, w, k);
    } else {
      const borgo = n === 2, c = !n ? '#c98a5a' : borgo ? '#efdfc4' : n === 1 ? '#a4503f' : '#8f4b45', w = borgo ? 11 : 13, d = 10, k = borgo ? 8 : 9.5; tinta = c; misure(n + 1, y, y + k + 4);
      con(borgo || !n ? MATERIA.intonaco : MATERIA.mattoni, () => f.scatola(x, y - 2, z, w, k + 1.94, d, c, r)); con(MATERIA.pietra, () => f.scatola(x, y, z, w + .3, .9, d + .3, '#a89c92', r)); f.tetto(x, y + k, z, w + 1.2, 4, d + 1.4, borgo ? '#a2503c' : '#3e4a63', rad(gradi));
      facciate(x, z, gradi, w, d, y + 5, y + k, .5, { persiane: borgo ? '#4f7a5a' : '#39465f', fiori: .4 }); muro(x, z, w + .8, d + 1, k + 3.6);
    }
    ingresso(x, z, gradi, ai ? 10.2 : css ? 9 : 10.3, y, n, ai ? '#37517a' : scegli(['#7a3b34', '#2f5d62', '#564079', '#3c5a3a']), undefined, !ai && n !== 28);
    const [ix, , iz] = f.gira(x, z, rad(gradi))(0, 0, 6.9);
    ingressi.push({ n, x: ix, z: iz }); macerie(x, z, gradi, js ? 11 : css || ai ? 10 : n === 2 ? 11 : 13, css ? 9 : 10, tinta);
  }
  f.casa = verde.casa = 0;

  // Riva Nuova: un cantiere sul prossimo posto libero, alberi sugli altri
  LOTTI_LIBERI.forEach(([x, z, gradi], i) => {
    const y = quota(x, z), g = f.gira(x, z, rad(gradi));
    if (i) { for (const q of [-3.5, 3.5]) { const [a, , b] = g(q, 0, 1); albero(a, b, .9 + caso() * .5); } return; }
    f.scatola(x, y - 1, z, 9, 1.25, 10, '#b3adb0'); for (const a of [-3.8, 3.8]) for (const b of [-4.2, 4.2]) f.scatola(x + a, y, z + b, .35, 5, .35, '#d9a441');
    for (const h of [2.4, 4.8]) { for (const b of [-4.2, 4.2]) f.scatola(x, y + h, z + b, 7.9, .2, .25, '#d9a441'); for (const a of [-3.8, 3.8]) f.scatola(x + a, y + h, z, .25, .2, 8.7, '#d9a441'); }
    f.scatola(x, y + .25, z, .5, 12, .5, '#e0a93a'); f.scatola(x, y + 12, z + 1.5, .4, .4, 10, '#e0a93a'); f.scatola(x, y + 8.2, z + 5.6, .06, 3.9, .06, '#2a3142'); f.scatola(x, y + 7.4, z + 5.6, 1.3, .8, 1.3, '#b5493a');
    muro(x, z, 8.4, 9.4, 5); const [a, , b] = g(0, 0, 5.5), [a1, , b1] = g(0, 0, 5.62);
    f.scatola(a, y + 1.1, b, 6.4, 1.7, .16, '#1d2c45', { gira: rad(gradi) }); for (const q of [-2.8, 2.8]) { const [c, , d] = g(q, 0, 5.5); f.scatola(c, y, d, .18, 1.2, .18, '#2a3142'); }
    cartello(fisso, a1, y + 1.2, b1, 6.2, 1.5, gradi, 420, 102, scritta('Qui il capitolo ' + (Math.max(...CAPITOLI.map((q) => q.n)) + 1), '#1d2c45', '#ffd257', 58));
  });

  // ---------- Arredo del centro: il bar di Ada ----------
  di(29, () => { // tenda a righe, tavolini, lavagna. Segue il palazzo 28
    f.mat = MATERIA.stoffa; for (let i = 0; i < 10; i++) { const x = 23.6 + i * .98, c = colore(i % 2 ? '#f7efe2' : '#c8402f');
      f.faccia([[x, 4.15, 10.8], [x + .98, 4.15, 10.8], [x + .98, 3.3, 8.7], [x, 3.3, 8.7]], c, .12); f.faccia([[x, 3.3, 8.7], [x + .98, 3.3, 8.7], [x + .98, 2.95, 8.7], [x, 2.95, 8.7]], c, .12); }
    f.mat = MATERIA.intonaco; cartello(fisso, 28, 4.35, 10.5, 7, 1.15, 180, 420, 69, scritta('BAR DI ADA', '#a72f22', '#fff3dc', 52)); f.scatola(28, 4.3, 10.65, 7.3, 1.25, .2, '#7d2219');
    for (const [x, z] of [[24.2, 7.3], [33, 7.2]]) {
      f.tondo(x, 0, z, .07, .07, .75, '#3b4257', { lati: 5 }); f.tondo(x, .75, z, .6, .6, .07, '#f2e6d0'); tondi.push([x, z, .7]);
      for (const q of [-1.05, 1.05]) { f.tondo(x + q, 0, z, .25, .28, .48, '#b5493a', { lati: 8 }); f.scatola(x + q * 1.22, .48, z, .07, .55, .5, '#b5493a'); }
    }
    f.scatola(30.4, .35, 9.55, 1.75, 2.15, .12, '#6b4a35'); tondi.push([30.4, 9.5, .6]);
    const lavagna = (v) => righe(v, '#20302b', 40, TIT);
    cartello(prima, 30.4, .45, 9.46, 1.55, 1.95, 180, 256, 322, lavagna([['MENU DI OGGI', '#ffd257'], ['', ''], ['', ''], ['Piatti: 0', '#e9efe9']]));
    cartello(dopo, 30.4, .45, 9.46, 1.55, 1.95, 180, 256, 322, lavagna([['MENU DI OGGI', '#ffd257'], ['Lasagne  9 €', '#fff'], ['Farro  8 €', '#fff'], ['Toast  5 €', '#fff'], ['Crostata  4 €', '#fff'], ['Piatti: 4', '#8fe3a8']]));
    luce(28, 2.8, 8.4);
  });
  // edicola
  f.scatola(21, 0, -9.6, 3.4, 2.6, 2, '#2f6b57'); f.scatola(21, 2.6, -9.4, 4, .25, 2.9, '#24503f'); f.scatola(21, .9, -8.5, 2.9, .12, .7, '#d9c9a8'); f.scatola(21, 1.1, -8.58, 2.8, 1.3, .06, '#ffdca0', { brilla: .5 });
  for (let i = 0; i < 5; i++) f.scatola(19.9 + i * .55, 1.02, -8.45, .42, .05, .5, scegli(['#f7f2e6', '#e8e0cf', '#f0d7c8'])); muro(21, -9.5, 3.6, 2.4, 2.8);
  cartello(fisso, 21, 2.75, -7.93, 3.8, .62, 0, 420, 69, scritta('CORRIERE DEL CODICE', '#24503f', '#fff3dc', 46)); f.scatola(21, 2.7, -8.05, 4, .74, .18, '#1b3d30'); luci.push([21, 2.2, -7.6]);
  // quadro con script.js
  f.scatola(35, .5, 10, 3.1, 2.7, .25, '#141c2b'); for (const q of [-1.2, 1.2]) f.scatola(35 + q, 0, 10, .16, .6, .16, '#141c2b'); muro(35, 10, 3.1, .5, 3);
  cartello(fisso, 35, .6, 9.85, 2.9, 2.5, 180, 480, 414, righe([['script.js', '#ffd257'], ['let piatti = [];', '#e6edf5'], ['', ''], ['fetch(indirizzoMenu)', '#9fd0ff'], ['  .then(...)', '#9fd0ff'], ['  .then(...);', '#9fd0ff'], ['', ''], ['piatti.forEach(...)', '#e6edf5'], ['contatore...', '#e6edf5']], '#17222f', 33, 'ui-monospace,Menlo,monospace'));
  luci.push([35, 2.4, 8.6]);
  // microfoni
  for (const [x, l, c] of [[20.3, 'A', '#d95b43'], [21.8, 'B', '#3f8fc4']]) {
    f.tondo(x, 0, 9.8, .4, .34, .12, '#1d2434'); f.tondo(x, 0, 9.8, .05, .05, 1.75, '#aab3c4', { lati: 6 }); f.tondo(x, 1.7, 9.8, .13, .2, .45, '#2a3142'); f.sfera(x, 2.3, 9.8, .27, '#c9d1de', { lati: 9, anelli: 6 });
    f.scatola(x, .85, 9.66, .55, .55, .06, c); cartello(fisso, x, .87, 9.62, .5, .5, 180, 64, 64, scritta(l, c, '#fff', 56)); tondi.push([x, 9.8, .4]);
  }
  // torre della console, nella piazza a est
  f.tondo(66, 0, 0, 3.4, 3.4, .35, '#8b7f86', { lati: 16 }); f.tondo(66, .3, 0, 1.9, 1.2, 13, '#3a4363', { lati: 8 }); f.tondo(66, 13.3, 0, 2.2, 1.6, 1.2, '#55618a', { lati: 8 });
  f.tondo(66, 14.5, 0, .1, .04, 5, '#aab3c4', { lati: 5 }); alone(66, 19.6, 0, '#ff5a4a', 1, 2.5); muri.push({ x0: 63.6, x1: 68.4, z0: -2.4, z1: 2.4, h: 13 });
  f.scatola(64, 1, 0, .4, 3.3, 5, '#141c2b'); cartello(fisso, 63.76, 1.15, 0, 4.7, 3, 270, 480, 306, righe([['> console', '#ffd257'], ['', ''], ['in ascolto…', '#9fb2c8'], ['', ''], ['_', '#7ee2a8']], '#0f1824', 40, 'ui-monospace,Menlo,monospace')); luci.push([61.6, 3, 0]);

  // ---------- L'agenzia ----------
  misure(AGENZIA, 0, 8.5); f.casa = verde.casa = AGENZIA; macerie(-95, 0, 90, 15, 10, '#8a5a62');
  con(MATERIA.mattoni, () => f.scatola(-95, -1, 0, 10, 8.94, 15, '#8a5a62')); con(MATERIA.pietra, () => { f.scatola(-95, 8, 0, 10.6, .5, 15.6, '#e3d8cb'); f.scatola(-95, 0, 0, 10.3, 4, 15.3, '#6b5666'); f.scatola(-95, 4, 0, 10.6, .2, 15.6, '#d8cdbf'); }); facciate(-95, 0, 90, 15, 10, 4.9, 8.2, .6, { fiori: .5 }); muro(-95, 0, 10.3, 15.3, 9);
  con(MATERIA.legno, () => f.scatola(-89.8, 0, 0, .25, 2.9, 2.3, '#e0a93a')); con(MATERIA.vetro, () => { const g = f.gira(-95, 0, rad(90)); for (const z of [-4.4, 4.4]) pannello(f, g, 0, z, .8, 5.27, 3.4, 2, colore('#ffcf8c'), .4); for (const q of [-.55, .55]) pannello(f, g, 0, q, 1.3, 5.34, .8, 1.2, colore('#f7c67e'), .35); });
  f.scatola(-89.7, 3.2, 0, .25, 1.35, 11, '#1d2c45'); cartello(fisso, -89.54, 3.28, 0, 10.7, 1.2, 90, 600, 68, scritta('AGENZIA DEL CODICE', '#1d2c45', '#ffd257', 54));
  f.tondo(-95, 8.5, 0, .25, .25, 3, '#2a3142', { lati: 6 }); // lente gigante sul tetto
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; f.scatola(-95, 13.2 + Math.sin(a) * 2 - .3, Math.cos(a) * 2, .6, .65, .75, '#ffd257', { brilla: .35 }); }
  f.tondo(-95, 8.5, 0, .3, .3, 2.8, '#b98b3a', { lati: 8 }); luce(-87.5, 3, 0); f.casa = verde.casa = 0;

  // ---------- Porto ----------
  const MAT = ['#b5493a', '#3f7f95', '#d9a441', '#5f7f5a', '#7d5b8c'];
  for (const [x, z, y, i, g] of [[90, 60, 0, 0, 0], [90, 63, 0, 1, 0], [90, 61.5, 2.6, 2, 0], [33, 73, 0, 3, 90], [30, 73, 0, 4, 90], [31.5, 73.5, 2.6, 0, 90]]) {
    con(MATERIA.metallo, () => f.scatola(x, y, z, 6.2, 2.6, 2.5, MAT[i], { gira: rad(g) })); for (let k = -2.6; k <= 2.7; k += .65) { const [a, , b] = f.gira(x, z, rad(g))(k, 0, 0); f.scatola(a, y + .1, b, .12, 2.4, 2.62, '#2a3142', { gira: rad(g) }); }
    if (!y) muro(x, z, g ? 2.6 : 6.4, g ? 6.4 : 2.6, 2.7);
  }
  con(MATERIA.mattoni, () => f.scatola(81, 0, 51, 12, 5.34, 8, '#7d7488')); f.tetto(81, 5.4, 51, 13, 1.8, 9, '#3e4a63'); muro(81, 51, 12, 8, 6); for (const x of [78, 84]) f.scatola(x, 0, 55, 3.8, 3.4, .2, '#394561');
  f.scatola(81, 4, 55.1, 8.4, 1.2, .2, '#1d2c45'); cartello(fisso, 81, 4.05, 55.22, 8.2, 1.1, 0, 480, 64, scritta('DEPOSITO NETWORK', '#1d2c45', '#ffd257', 52)); luci.push([81, 3.8, 57]);
  { // il furgone, targa 200
    const x = 76.5, z = 58.6; f.scatola(x, .55, z, 2.2, 2.3, 3.9, '#f4ead4'); f.scatola(x, .55, z + 2.7, 2.1, 1.5, 1.6, '#c8402f'); f.scatola(x, 1.35, z + 3.1, 1.9, .75, 1, '#27324c');
    for (const a of [-1.05, 1.05]) for (const b of [-1.2, 2.6]) f.scatola(x + a, .05, z + b, .3, .85, .85, '#1b2130'); for (const a of [-.7, .7]) f.scatola(x + a, .8, z + 3.52, .35, .25, .06, '#fff0b8', { brilla: 1 });
    cartello(fisso, x - 1.13, 1.1, z, 3.2, 1.1, 270, 300, 103, scritta('NETWORK', '#f4ead4', '#2f7d4f', 84)); cartello(fisso, x + 1.13, 1.1, z, 3.2, 1.1, 90, 300, 103, scritta('RICHIESTE', '#f4ead4', '#1d2c45', 70)); muro(x, z + .8, 2.5, 5.8, 2.9);
  }
  for (const [x, z] of [[84.5, 57], [85.6, 57.6], [71, 73], [50, 73], [51.2, 73.6]]) cassa(x, z, .9 + caso() * .3); cassa(85, 57.2, .8, '#c08d58', 1.05);
  { // faro
    const x = 104, z = 77; for (let i = 0; i < 5; i++) f.tondo(x, i * 3.2, z, 3 - i * .32, 2.68 - i * .32, 3.2, i % 2 ? '#c8402f' : '#f4ead4', { lati: 28 });
    f.tondo(x, 16, z, 2, 2, .3, '#2a3142', { lati: 14 }); f.tondo(x, 16.3, z, 1, 1, 1.8, '#ffe6a3', { lati: 10, brilla: 1.6 }); f.tondo(x, 18.1, z, 1.5, 0, 1.5, '#c8402f', { lati: 12 }); tondi.push([x, z, 3.2]); alone(x, 17.2, z, '#ffcf6b', 1, 9);
    f.scatola(101.6, 0, 74.6, 1.6, 2.5, .6, '#5a3a30', { gira: rad(-135) }); f.scatola(100.6, 2.7, 73.6, 5.4, .95, .16, '#1d2c45', { gira: rad(-135) }); cartello(fisso, 100.52, 2.74, 73.52, 5.2, .87, -135, 420, 70, scritta('ARCHIVIO DEI COMMIT', '#1d2c45', '#ffd257', 48)); luci.push([99.5, 3, 72.5]);
  }
  for (const x of [38, 58]) { con(MATERIA.legno, () => f.scatola(x, -2, 99, 3, 1.9, 17, '#8a6546')); for (let z = 93; z < 108; z += 4.5) for (const q of [-1.6, 1.6]) f.tondo(x + q, -3, z, .2, .2, 3.8, '#5d4230', { lati: 6 }); }
  for (const [x, z, c] of [[44, 101, '#3f7f95'], [64.5, 103, '#b5493a'], [51, 108, '#f4ead4']]) { // scafo con la prua a punta, ponte, cabina con gli oblò
    const pianta = (k, y) => [[-.75, -3.4], [.75, -3.4], [1, -1], [.9, 1.2], [.5, 2.9], [0, 3.9], [-.5, 2.9], [-.9, 1.2], [-1, -1]].map(([a, b]) => [x + a * 1.4 * k, y, z + b * (k * .5 + .5)]), giu = pianta(.72, -2.2), bordoSu = pianta(1, -.7), riga = pianta(1.04, -.52), q = colore(c), legno = colore('#a9794c');
    for (let i = 0; i < 9; i++) { const j = (i + 1) % 9; f.faccia([giu[j], giu[i], bordoSu[i], bordoSu[j]].reverse(), q); f.faccia([bordoSu[j], bordoSu[i], riga[i], riga[j]].reverse(), colore('#f4ead4')); }
    con(MATERIA.legno, () => f.faccia([...bordoSu].reverse(), legno)); f.scatola(x, -.7, z - 1.4, 1.7, 1.35, 2.2, '#f4ead4'); f.scatola(x, .65, z - 1.4, 2, .12, 2.6, '#8a5a3c');
    const gb = f.gira(x, z - 1.4, 0); con(MATERIA.vetro, () => { for (const l of [90, 270]) for (const b of [-.5, .5]) pannello(f, gb, l, l === 90 ? .87 : -.87, -.15, b, .65, .55, colore('#f7b65e'), .3); pannello(f, gb, 0, 0, -.2, 1.12, 1.1, .6, colore('#f7b65e'), .3); });
    f.tondo(x, -.7, z + 1.4, .08, .05, 5.5, '#5d4230', { lati: 5 }); f.faccia([[x, 4.4, z + 1.5], [x, 0, z + 1.5], [x, 0, z + 3.6]], colore('#fff3dc'), .1); }

  // ---------- Campi dei minigiochi ----------
  con(MATERIA.acqua, () => f.scatola(-84, -.4, 44.5, 24, .5, 41, '#2a86a8', { brilla: .1 })); for (const [x, z, w, d] of [[-96.3, 44.5, .7, 42.4], [-71.7, 44.5, .7, 42.4], [-84, 23.7, 25.3, .7], [-84, 65.3, 25.3, .7]]) con(MATERIA.pietra, () => f.scatola(x, 0, z, w, .35, d, '#e3d8cb'));
  for (const z of [23, 64.5]) { con(MATERIA.legno, () => f.scatola(-84, .6, z, 12, .4, 4, '#a9794c')); for (const a of [-5.4, 5.4]) for (const b of [-1.6, 1.6]) f.tondo(-84 + a, -.2, z + b, .2, .2, .9, '#6b4a35', { lati: 6 }); }
  { const y = quota(-84, -78); for (const [x, z, w, d] of [[-84, -82.2, 18.8, .4], [-84, -73.8, 18.8, .4], [-93.2, -78, .4, 8.8], [-74.8, -78, .4, 8.8]]) f.scatola(x, y, z, w, .4, d, '#4b5f86'); }
  for (const [x, z] of [[-79, 18.4], [23.8, 60], [-69, -68.8], [-24, 27.4], [45, 27.4], [-7.6, 25.9], [34, -74.1]]) { const y = quota(x, z); f.tondo(x, y, z, .5, .42, 1.05, '#4b5f86', { lati: 8 }); f.tondo(x, y + 1.05, z, .62, .62, .12, '#5fd0ff', { lati: 8, brilla: .4 }); tondi.push([x, z, .7]); }

  // ---------- Borgo HTML e il cantiere Elements ----------
  for (const [x, z, g, c] of [[-50, 80, 180, '#e8cfa4'], [-12, 81, 180, '#dfb695'], [-52, 50, 0, '#f0dcc0'], [-36, 48, 0, '#d9b48c']]) di(3, () => {
    f.scatola(x, -1, z, 8, 5.34, 7, c); con(MATERIA.pietra, () => f.scatola(x, 0, z, 8.2, .7, 7.2, '#b5aaa2')); f.tetto(x, 4.4, z, 9, 3, 8, '#a2503c'); muro(x, z, 8.8, 7.8, 7); const s1 = g ? -1 : 1; con(MATERIA.legno, () => f.scatola(x, 0, z + 3.5 * s1, 1.4, 2.3, .3, '#6b4a35')); for (const q of [-2.5, 2.5]) finestra(f.gira(x, z, 0), g, q, 1.2, 3.56 * s1, 1.2, 1.4, true, '#4f7a5a'); f.scatola(x + 2.5, 6, z, .8, 2, .8, '#8d4a3b');
  });
  { // scheletro di una pagina: body, h1, p, ul vuota
    const x = -47, z = 66; for (const a of [-3.4, 3.4]) for (const b of [-1.2, 1.2]) f.tondo(x + b, 0, z + a, .1, .1, 8, '#d9a441', { lati: 6 });
    for (const y of [2.1, 4.2, 6.3, 8]) { for (const b of [-1.2, 1.2]) f.scatola(x + b, y, z, .12, .12, 7, '#d9a441'); f.scatola(x, y - .05, z, 2.3, .08, 6.9, '#9a7248'); }
    const pez = [[6.45, 1.35, '<h1>', '#3f7f95'], [4.35, 1.75, '<p id="contatore">', '#5f8a5a'], [.3, 3.65, '<ul id="menu"> vuota', '#a34a3c']];
    for (const [y, h, testo, c] of pez) { f.scatola(x + 1.3, y, z, .12, h, 6, c); cartello(fisso, x + 1.38, y + h / 2 - .45, z, 5.6, .9, 90, 430, 69, scritta(testo, 'transparent', '#fff', 46)); }
    muro(x, z, 3, 7.4, 8); luci.push([-43, 3.4, 66]);
  }
  // pozzo nella piazza del borgo
  con(MATERIA.pietra, () => f.tondo(-28, 0, 66, 1.3, 1.3, .9, '#b5aaa2', { lati: 20 })); con(MATERIA.acqua, () => f.tondo(-28, .9, 66, 1, 1, .02, '#1d5b75', { lati: 20 })); for (const q of [-1.1, 1.1]) f.scatola(-28 + q, .9, 66, .14, 2, .14, '#6b4a35'); f.tetto(-28, 2.9, 66, 3.2, 1, 2.2, '#a2503c'); tondi.push([-28, 66, 1.5]);
  // piazza AI: un nucleo luminoso
  { const y = quota(90, -64); con(MATERIA.pannelli, () => f.tondo(90, y, -64, 2.6, 2.2, .8, '#cfd8e8', { lati: 28 })); f.sfera(90, y + 3, -64, 1.2, '#5fe3ff', { lati: 24, anelli: 14, brilla: .8 }); alone(90, y + 3, -64, '#48c8ff', .9, 9); tondi.push([90, -64, 2.7]); }

  // ---------- Lampioni, alberi, panchine ----------
  const vicinoStrada = (x, z) => Math.min(...STRADE.flatMap((r) => r.p.slice(1).map((b, i) => { const a = r.p[i], dx = b[0] - a[0], dz = b[1] - a[1], k = limita(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - a[0] - k * dx, z - a[1] - k * dz) - r.w / 2; })));
  const libero = (x, z, m) => vicinoStrada(x, z) > m && muri.every((q) => x < q.x0 - m || x > q.x1 + m || z < q.z0 - m || z > q.z1 + m) && PIAZZE.every(([a, b, r]) => Math.hypot(x - a, z - b) > r + m * .6) && tondi.every(([a, b, r]) => Math.hypot(x - a, z - b) > r + m * .7);
  for (let x = -60; x <= 52; x += 14) { if (Math.abs(x + 14) > 5) { lampione(x - 7 + 7, -7.6); lampione(x, 7.6 + (x > 18 && x < 40 ? .2 : 0)); } }
  for (const r of STRADE.slice(1)) for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; let lato = 1;
    for (let d = 14; d < l - 4; d += 15) { const x = a[0] + ((b[0] - a[0]) * d) / l + nx * 5.3 * lato, z = a[1] + ((b[1] - a[1]) * d) / l + nz * 5.3 * lato; if (vicinoStrada(x, z) > .6) lampione(x, z); lato *= -1; } }
  for (const [x, z, r] of PIAZZE) for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; lampione(x + Math.cos(a) * (r - .8), z + Math.sin(a) * (r - .8)); }
  const postiCaso = Object.values(POSTI['menu-fantasma']);
  for (let i = 0, fatti = 0; i < 2500 && fatti < 190; i++) { const x = caso() * 214 - 102, z = caso() * 184 - 95; if (bordo(x, z) < -6 && libero(x, z, 3.2) && AREE_GIOCO.every(([a, b, c, d]) => x < a || x > b || z < c || z > d) && !(Math.abs(z) < 24 && Math.abs(x) < 66) && !(z > 58 && x > 24) && postiCaso.every((q) => Math.hypot(q.x - x, q.z - z) > 5) && GRAFFE.every((q) => Math.hypot(q.x - x, q.z - z) > 3)) { albero(x, z, .8 + caso() * .7); fatti++; } }
  for (const x of [-49, -35, 7, 35]) for (const z of [-9.4]) { con(MATERIA.pietra, () => f.scatola(x, 0, z, 1.5, .6, 1.5, '#b0a298')); con(MATERIA.foglie, () => verde.sfera(x, 1.1, z, .85, '#4f9158', { lati: 12, anelli: 8, ruga: .18 })); tondi.push([x, z, .9]); }
  for (const [x, z, g] of [[-50, 9.3, 0], [-35, 9.3, 0], [7, 9.3, 0], [-70, 7.5, 0], [-70, -7.5, 0]]) { con(MATERIA.legno, () => { for (const q of [-.2, 0, .2]) f.scatola(x, .42, z + q, 2.2, .07, .16, '#b9844f', { gira: g }); for (const q of [.58, .82]) f.scatola(x, q, z + (z > 0 ? .3 : -.3), 2.2, .17, .06, '#b9844f'); for (const q of [-.8, .8]) f.scatola(x + q, .4, z + (z > 0 ? .34 : -.34), .08, .64, .06, '#4a372c'); }); for (const q of [-.8, .8]) f.scatola(x + q, 0, z, .12, .42, .5, '#2a3142'); tondi.push([x, z, .8]); }
  // cartelli di direzione all'incrocio
  for (const [x, z, frecce] of [[-21, 8.4, [['Colline CSS', 'nord'], ['Borgo HTML', 'sud'], ['Porto Web e Git', 'est']]]]) {
    f.tondo(x, 0, z, .09, .09, 4, '#2a3142', { lati: 6 }); tondi.push([x, z, .3]);
    frecce.forEach(([testo], i) => { const y = 3.3 - i * .62; f.scatola(x, y, z, 3.2, .52, .1, '#1d2c45'); cartello(fisso, x, y + .02, z - .07, 3.1, .48, 180, 420, 65, scritta(['↑ ', '↓ ', '← '][i] + testo, '#1d2c45', '#f2f5fa', 50)); });
  }

  for (let i = 0; i < 160; i++) { const x = caso() * 200 - 95, z = caso() * 170 - 88; if (bordo(x, z) < -8 && libero(x, z, 2)) aloni.push(x, quota(x, z) + .8 + caso() * 1.4, z, ...colore('#ffe07a').map((c) => c * 1.6), .16, 0); }

  const g = grafica, forma = (fn) => { const q = new Forme(); fn(q); return g.maglia(q.v, VERTICE); };
  return {
    muri, tondi, luci, ingressi, telaTerra: tela, casa, luoghiCase, AGENZIA,
    terra: g.maglia(terra.v, VERTICE), fissi: g.maglia(f.v, VERTICE), verde: g.maglia(verde.v, VERTICE), mare: g.maglia(mare.v, [3]), aloni: g.maglia(aloni, [3, 4, 1]),
    scritte: { fisso: g.maglia(fisso, [3, 2, 1]), prima: g.maglia(prima, [3, 2, 1]), dopo: g.maglia(dopo, [3, 2, 1]) },
    immagineTerra: g.immagine(tela), classi: g.immagine(foglioClassi), piazze: new Float32Array(PIAZZE.flatMap(([x, z, r]) => [x, z, r - 1.5])), immagineScritte: g.immagine(foglio),
    // forme unitarie bianche, colorate al momento del disegno
    pezzi: {
      cubo: forma((q) => q.scatola(0, -.5, 0, 1, 1, 1, bianco)), palla: forma((q) => q.sfera(0, 0, 0, 1, bianco, { lati: 16, anelli: 10 })), pallina: forma((q) => q.sfera(0, 0, 0, 1, bianco, { lati: 8, anelli: 6 })),
      cono: forma((q) => q.tondo(0, 0, 0, 1, .55, 1, bianco, { lati: 20 })), disco: forma((q) => q.tondo(0, 0, 0, 1, 1, 1, bianco, { lati: 20 })),
      // parti del corpo. arto: alto 1, centrato, raggio 1. Le altre partono da y 0
      arto: forma((q) => q.tornito(0, 0, 0, [[-.5, 0], [-.48, .5], [-.42, .86], [-.3, 1], [.3, 1], [.42, .86], [.48, .5], [.5, 0]], bianco, { lati: 10 })),
      scarpa: forma((q) => { q.sfera(0, 0, 0, 1, bianco, { lati: 12, anelli: 8 }); for (let i = 1; i < q.v.length; i += 13) if (q.v[i] < -.25) { q.v[i] = -.25; } }),
      busto: forma((q) => q.tornito(0, 0, 0, [[0, .9], [.15, .86], [.4, .84], [.66, .97], [.82, 1], [.91, .9], [.97, .62], [1, .34], [1.06, .3]], bianco, { lati: 18 })),
      vitino: forma((q) => q.tornito(0, 0, 0, [[0, 1], [.12, .9], [.3, .78], [.55, .93], [.74, .97], [.88, .82], [.96, .55], [1, .32], [1.06, .28]], bianco, { lati: 18 })),
      falda: forma((q) => q.tornito(0, 0, 0, [[-1, 1.18], [-.97, 1.22], [-.5, 1.06], [0, .92]], bianco, { lati: 18 })),
      gonna: forma((q) => q.tornito(0, 0, 0, [[-1, 1.5], [-.97, 1.54], [-.6, 1.3], [-.25, 1.1], [0, .98]], bianco, { lati: 18 })),
      testa: forma((q) => q.tornito(0, 0, 0, [[-1, 0], [-.97, .26], [-.86, .52], [-.62, .78], [-.25, .97], [.15, 1], [.5, .88], [.78, .63], [.94, .33], [1, 0]], bianco, { lati: 18 })),
      feltro: forma((q) => { q.tornito(0, 0, 0, [[.02, .52], [-.015, .8], [.02, 1], [.05, 1.01], [.06, .9], [.035, .62], [.06, .6], [.34, .55], [.58, .5], [.66, .42], [.60, .2], [.54, 0]], bianco, { lati: 22 }); }),
      sorriso: forma((q) => { for (let i = 0; i < 6; i++) { const a = (k) => -1 + (k / 6) * 2, p = (k, r) => [Math.sin(a(k)) * r, 1 - Math.cos(a(k)) * r, 0], l = (k) => .10 * (1 - Math.abs(a(k)) * .7); q.faccia([p(i, 1 + l(i)), p(i + 1, 1 + l(i + 1)), p(i + 1, 1 - l(i + 1)), p(i, 1 - l(i))], [1, 1, 1]); } }),
      // la ruota della bici sta distesa: la si gira quando si disegna
      ruota: forma((q) => q.tornito(0, 0, 0, [[-.07, .86], [-.08, .97], [0, 1.02], [.08, .97], [.07, .86], [-.07, .86]], bianco, { lati: 28 })),
      gemma: forma((q) => { q.tondo(0, 0, 0, .55, 0, .8, bianco, { lati: 4 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, b = a + Math.PI / 2; q.faccia([[Math.sin(b) * .55, 0, Math.cos(b) * .55], [Math.sin(a) * .55, 0, Math.cos(a) * .55], [0, -.8, 0]], [1, 1, 1]); } })
    },
    raggio: (() => { const v = []; for (let i = 0; i < 20; i++) { const p = (k, y) => [Math.sin((k / 20) * Math.PI * 2), y, Math.cos((k / 20) * Math.PI * 2)]; v.push(...p(i, 0), ...p(i + 1, 0), ...p(i + 1, 1), ...p(i, 0), ...p(i + 1, 1), ...p(i, 1)); } return g.maglia(v, [3]); })()
  };
}
