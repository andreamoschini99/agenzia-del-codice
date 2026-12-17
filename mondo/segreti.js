// I segreti dell'isola. 🤖 GENERATO: scherzi e personaggi sono inventati; il codice 418 e la papera di gomma sono tradizioni vere degli sviluppatori, fuori dal manuale.
// Si contano in salvati._segreti. Chi li trova tutti ha un compagno di viaggio: il gatto.
// (Altri, che non si contano, stanno in gioco3d.js: una sequenza di tasti, la console del browser, certi nomi.)
const SEGRETI = [
  { id: 'gatto', nome: 'Il colpevole del gatto', x: -62, z: -90, testo: 'Accarezza il gatto', chi: 'Gatto', tono: 78, indizio: 'Una macchina molto sicura di sé lo ha accusato. Lui dorme dietro le colline.',
    frasi: ['Miao. <em>(Ha un alibi: dormiva. Dorme sempre.)</em>', 'Una macchina ha detto a Zero che il colpevole ero io. Nessuna prova, solo un bel tono. Miao.', 'Prrr. <em>(Traduzione: controlla le fonti.)</em>'] },
  { id: '404', nome: '404', x: -92, z: -36, testo: 'Leggi il cartello', chi: 'Cartello', tono: 48, indizio: 'C\'è un prato dove non c\'è niente. Proprio niente.',
    frasi: ['<strong>404 Not Found.</strong> A quest\'indirizzo non c\'è niente. Però il cartello che lo dice c\'è.', 'Se trovi quello che cercavi, probabilmente sei altrove.'] },
  { id: 'papera', nome: 'La papera di gomma', x: -69.4, z: 62, px: -73.4, testo: 'Parla con la papera', chi: 'Papera di gomma', tono: 74, indizio: 'Galleggia, è gialla, e sa ascoltare meglio di chiunque.',
    frasi: ['… <em>(Ti guarda. Le spieghi il tuo codice riga per riga. Alla terza riga l\'errore salta fuori.)</em>', '… <em>(Molti sviluppatori ne tengono una sulla scrivania. Si chiama «rubber duck debugging»: spiegare il problema ad alta voce aiuta a vederlo.)</em>', 'Qua.'] },
  { id: 'teiera', nome: '418', x: 84, z: 43, testo: 'Chiedi un caffè', chi: 'Teiera', tono: 60, indizio: 'Vicino alle consegne c\'è chi risponde a ogni richiesta. Ma il caffè non lo fa.',
    frasi: ['<strong>418 I\'m a teapot.</strong> Mi hai chiesto un caffè, ma io sono una teiera.', 'Il 418 esiste davvero: è nato come pesce d\'aprile nel 1998. Nel manuale non c\'è, e non ti serve. Però adesso lo sai.'] },
  { id: 'bottiglia', nome: 'Messaggio nella bottiglia', x: -72, z: 87.5, testo: 'Apri la bottiglia', chi: 'Un foglietto umido', tono: 55, indizio: 'Il mare riporta a riva quello che qualcuno ha rimandato. Cerca oltre il Borgo.',
    frasi: ['<code>// TODO: sistemare domani</code><br>La data è di molti anni fa.', '<code>// non toccare: non so perché, ma funziona</code>'] },
  { id: 'insetto', nome: 'Un bug, in carne e ossa', x: 40, z: -38, indizio: 'Non tutti i bug stanno nel codice. Uno corre tra il centro e le colline, e va preso al volo.' },
  { id: 'zero', nome: 'Zero', x: 93, z: 83, testo: 'Parla con Zero', chi: 'Zero', tono: 57, indizio: 'Qualcuno ti aspetta al faro, ma solo alla fine della storia.', quando: () => finali().length > 0,
    frasi: ['Sei qui. E ci hai messo il tempo che serviva. Io non l\'ho mai fatto.', 'Lo sai qual è il commit più difficile da scrivere? «Avevo torto io».', 'Adesso controllo tutto due volte. Anche il caffè.', 'L\'isola crescerà ancora. Io allungo la lettera, tu allunghi la strada.', 'Il cappello? Tienilo. A me, qui, vola via.'] }
];

function creaSegreti({ io, pezzi, persona, avvisa, suona, calmo }) {
  const trovati = () => (salvati._segreti ||= []), ce = (s) => !s.quando || s.quando(), tutti = () => trovati().length === SEGRETI.length;
  const preso = (id) => trovati().includes(id);
  const insetto = { x: 40, z: -38, dir: 0, k: 0 }, gatto = { x: 0, z: 0, dir: 0, k: 0, vel: 0 }; let tempo = 0;
  function trova(s) {
    if (preso(s.id)) return; trovati().push(s.id); salva(); suona('graffa');
    avvisa(tutti() ? 'Hai trovato tutti i segreti! Da oggi il gatto viene con te.' : `Segreto trovato: ${s.nome}. ${trovati().length} di ${SEGRETI.length}.`);
  }
  const pezzo = (l, maglia, x, y, z, gira, w, h, d, hex, brilla = 0) => l.push({ maglia, tinta: colore(hex), brilla, m: M.oggetto(x, y, z, gira, w, h, d) });
  // pezzi attorno a un centro, girati insieme: [forma, avanti, di lato, altezza, largo, alto, lungo, colore]
  const modello = (l, x, y, z, dir, parti) => { const s = Math.sin(dir), c = Math.cos(dir); for (const [m, av, la, su, w, h, d, hex] of parti) pezzo(l, pezzi[m], x + s * av + c * la, y + su, z + c * av - s * la, dir, w, h, d, hex); };
  const GATTO = [['cubo', 0, 0, .3, .3, .3, .75, '#2c2a33'], ['palla', .48, 0, .55, .22, .2, .2, '#2c2a33'], ['cono', .46, -.12, .7, .08, .14, .06, '#2c2a33'], ['cono', .46, .12, .7, .08, .14, .06, '#2c2a33'], ['palla', .66, -.08, .6, .04, .05, .03, '#ffd257'], ['palla', .66, .08, .6, .04, .05, .03, '#ffd257'], ['cubo', -.5, 0, .62, .08, .6, .08, '#2c2a33'],
    ...[[.26, -.1], [.26, .1], [-.26, -.1], [-.26, .1]].map(([a, b]) => ['cubo', a, b, .1, .09, .3, .09, '#f2f5fa'])];
  return {
    trovati, tutti, trova,
    vicino() { // il segreto con cui si può parlare qui
      for (const s of SEGRETI) if (s.testo && ce(s) && !(s.id === 'gatto' && tutti()) && Math.hypot(s.x - io.x, s.z - io.z) < 3.4) return s;
      return null;
    },
    frase(s) { s.n = (s.n ?? -1) + 1; return s.frasi[s.n % s.frasi.length]; },
    indizio() { const l = SEGRETI.filter((s) => !preso(s.id)); return l.length ? l[0].indizio : ''; },
    aggiorna(dt) {
      tempo += dt;
      if (!preso('insetto')) { // scappa, ma resta nel suo prato
        const b = insetto, dx = b.x - io.x, dz = b.z - io.z, d = Math.hypot(dx, dz);
        if (d < 1.3 && Math.abs(quota(b.x, b.z) - io.y) < 1.4) { trova(SEGRETI.find((s) => s.id === 'insetto')); return; }
        const fuga = d < 7, cx = 40 - b.x, cz = -38 - b.z, r = Math.hypot(cx, cz); b.giro = (b.giro || 0) + dt * 1.7;
        const vx = (fuga ? dx / (d || 1) : Math.sin(b.giro)) + (r > 7 ? (cx / r) * 1.6 : 0), vz = (fuga ? dz / (d || 1) : Math.cos(b.giro)) + (r > 7 ? (cz / r) * 1.6 : 0), l = Math.hypot(vx, vz) || 1, v = fuga ? 8.6 : 1.6;
        b.x += (vx / l) * v * dt; b.z += (vz / l) * v * dt; b.dir = Math.atan2(vx, vz); b.k += v * dt;
      }
      if (tutti()) { // il gatto segue, senza fretta
        const g = gatto, dx = io.x - g.x, dz = io.z - g.z, d = Math.hypot(dx, dz);
        if (d > 25) { g.x = io.x + Math.cos(io.dir) * 2; g.z = io.z - Math.sin(io.dir) * 2; } else { g.vel = d > 2.2 ? Math.min(12, (d - 1.6) * 3) : 0; if (g.vel) { g.x += (dx / d) * g.vel * dt; g.z += (dz / d) * g.vel * dt; g.dir = Math.atan2(dx, dz); } }
        g.k += g.vel * dt;
      }
    },
    disegna(l, etichette) {
      const salta = (k, h) => (calmo ? 0 : Math.abs(Math.sin(k)) * h);
      for (const s of SEGRETI) {
        if (!ce(s) || Math.hypot(s.x - io.x, s.z - io.z) > 70) continue; const x = s.px ?? s.x, z = s.z, y = quota(x, z);
        if (s.id === 'gatto' && !tutti()) modello(l, x, y, z, rad(35), GATTO);
        if (s.id === '404') { pezzo(l, pezzi.cubo, x, y + .9, z, rad(60), .14, 1.8, .14, '#6b4a35'); pezzo(l, pezzi.cubo, x, y + 1.9, z, rad(60), 1.7, .95, .12, '#f4ead4'); if (Math.hypot(x - io.x, z - io.z) < 25) etichette.push({ t: '404', x, y: y + 2.5, z, h: .6, fondo: '', ink: '#f2f5fa' }); }
        if (s.id === 'papera') { const su = .42 + (calmo ? 0 : Math.sin(tempo * 1.8) * .06); modello(l, x, su, z, rad(70) + (calmo ? 0 : Math.sin(tempo * .4) * .5), [['palla', 0, 0, 0, .5, .36, .62, '#ffd23f'], ['palla', .38, 0, .5, .32, .32, .32, '#ffd23f'], ['cubo', .74, 0, .46, .24, .09, .24, '#f07f2e'], ['palla', .6, -.17, .6, .05, .06, .05, '#1a2635'], ['palla', .6, .17, .6, .05, .06, .05, '#1a2635'], ['cono', -.5, 0, .1, .16, .3, .16, '#ffd23f']]); }
        if (s.id === 'teiera') modello(l, x, y, z, rad(-100), [['cubo', 0, 0, .35, .9, .7, .9, '#a9794c'], ['palla', 0, 0, 1.05, .42, .36, .42, '#e8eef5'], ['palla', 0, 0, 1.42, .09, .09, .09, '#c8402f'], ['disco', 0, 0, 1.33, .24, .06, .24, '#c8402f'], ['cubo', 0, .5, 1.12, .34, .1, .1, '#e8eef5'], ['cubo', 0, .66, 1.24, .1, .26, .1, '#e8eef5'], ['cubo', 0, -.52, 1.08, .08, .34, .1, '#e8eef5'], ['cubo', 0, -.44, 1.24, .2, .07, .1, '#e8eef5'], ['cubo', 0, -.44, .94, .2, .07, .1, '#e8eef5']]);
        if (s.id === 'bottiglia') modello(l, x, y, z, rad(25), [['cubo', 0, 0, .16, .26, .26, .62, '#5fae8e'], ['cubo', .42, 0, .16, .12, .12, .26, '#5fae8e'], ['cubo', .58, 0, .16, .13, .13, .1, '#b98a5a'], ['cubo', -.02, 0, .31, .14, .06, .4, '#f4ead4']]);
        if (s.id === 'zero') persona(l, { x, y, z, dir: Math.hypot(x - io.x, z - io.z) < 8 ? Math.atan2(io.x - x, io.z - z) : rad(60), passo: 0, vel: 0, abito: '#6d5a48', testa: '#d9dde4', pelle: '#e2b48f', cappello: '#3a3f52', k: 1.02 });
      }
      if (!preso('insetto') && Math.hypot(insetto.x - io.x, insetto.z - io.z) < 70) { const b = insetto; modello(l, b.x, quota(b.x, b.z) + salta(b.k * 2, .12), b.z, b.dir, [['palla', 0, 0, .3, .42, .3, .55, '#c8402f'], ['palla', .5, 0, .3, .22, .2, .2, '#1a2635'], ['cubo', 0, 0, .58, .05, .06, .8, '#1a2635'], ...[-.25, .05, .35].flatMap((a) => [[a, -.45], [a, .45]]).map(([a, q]) => ['cubo', a, q, .12, .26, .06, .06, '#1a2635']), ['cubo', .68, -.1, .56, .04, .24, .04, '#1a2635'], ['cubo', .68, .1, .56, .04, .24, .04, '#1a2635']]); }
      if (tutti()) modello(l, gatto.x, (Math.hypot(gatto.x - io.x, gatto.z - io.z) < 3 ? Math.max(quota(gatto.x, gatto.z), Math.min(io.y, quota(gatto.x, gatto.z) + .6)) : quota(gatto.x, gatto.z)) + (gatto.vel ? salta(gatto.k * 1.6, .12) : 0), gatto.z, gatto.dir, GATTO);
    }
  };
}
