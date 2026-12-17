// I primi tre minigiochi dell'isola (gli altri sono in minigiochi2.js). Domande e regole vengono dai capitoli 3, 7 e 16; la messa in gioco è inventata (GENERATO).
// Ogni gioco ha: centro, posto (dove parte), prepara(), aggiorna(dt), disegna(liste).

const MINI_COLORI = { azzurro: '#5fd0ff', verde: '#57c98a', rosso: '#e2604a', giallo: '#ffd257', scuro: '#1d2c45' };

// [espressione, tipo giusto, perché, eventuali opzioni diverse]. Le risposte sono controllate da controlla.py eseguendo il codice.
const DOMANDE_TIPI = [
  ["'42'", 'string', 'È tra apici: per JavaScript è un testo, anche se contiene cifre.'],
  ['42', 'number', 'Senza apici è un numero.'],
  ['4.2', 'number', 'Interi e decimali hanno lo stesso tipo.'],
  ['false', 'boolean', 'true e false, senza apici, sono booleani.'],
  ["'false'", 'string', 'Gli apici lo trasformano in un testo.'],
  ['`ciao`', 'string', 'Anche i backtick racchiudono una stringa.'],
  ['0', 'number', '0 e 1 sono numeri, non booleani.'],
  ["'8' + 2", 'string', 'Il + con una stringa concatena: il risultato è "82".'],
  ["'8' * 2", 'number', 'Il * converte la stringa in numero: il risultato è 16.'],
  ['(9.5).toFixed(2)', 'string', 'toFixed restituisce un testo, "9.50".'],
  ['typeof 30', 'string', 'typeof risponde sempre con una stringa.'],
  ['undefined', 'undefined', 'È il valore di una variabile dichiarata ma ancora vuota.', ['undefined', 'string', 'boolean']]
];
const PASSI_GIT = [
  ['git init', 'La cartella non è ancora un repository.'],
  ['git add .', 'I file sono cambiati: mettili nella staging area.'],
  ['git commit -m', 'Il pacco è pronto: salvalo nella storia.'],
  ['git remote add', 'Collega il repository a GitHub.'],
  ['git push', 'Invia i tuoi commit su GitHub.']
];
const TRAPPOLE_GIT = [['git clone', 'copia sul tuo computer un repository che esiste già'], ['git reset', 'serve a tornare indietro']];
const GRAFFE = [[-70, 4, 1.1], [-49, -9.4, 3.1], [7, -9.4, 3.1], [33, 7.2, 3], [-35, 22.5, 1.1], [49.5, -20, 1.1], [66, 8, 2.9], [-14, 34, 1.1], [-38, 73, 1.1], [-28, 62.5, 2.9],
  [3, 74, 1.1], [58, 89.5, 1.1], [86, 63.5, 1.1], [90, 74, 2.9], [73, 20, 1.1], [86, -30, 2.9], [90, -71, 1.1], [98, -55, 2.9], [34, -66, 1.1], [-14, -86, 2.9]]
  .map(([x, z, h]) => ({ x, z, h }));

const mescola = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Posizioni dei centri lungo un asse, come le calcola Flexbox (contenitore da 0 a L, n elementi larghi w)
function posizioniFlex(valore, n, w, L) {
  const resto = L - n * w, [inizio, tra] = { 'flex-start': [0, 0], 'flex-end': [resto, 0], center: [resto / 2, 0], 'space-between': [0, resto / (n - 1)], 'space-around': [resto / n / 2, resto / n], 'space-evenly': [resto / (n + 1), resto / (n + 1)] }[valore];
  return Array.from({ length: n }, (_, i) => inizio + i * (w + tra) + w / 2);
}

function creaMinigiochi({ io, cam, pezzi, scrivi, finito }) {
  const pedane = []; // piani su cui si può salire: { x, z, w, d, y }
  const sopra = (p) => io.aTerra && Math.abs(io.x - p.x) < p.w / 2 + .25 && Math.abs(io.z - p.z) < p.d / 2 + .25 && Math.abs(io.y - p.y) < .12;
  const porta = (x, y, z, yaw, alto, dist) => { Object.assign(io, { x, y, z, vy: 0, vel: 0, aTerra: true }); if (yaw !== undefined) { io.dir = cam.yaw = yaw; cam.alto = rad(alto); cam.dist = dist; } };
  const blocco = (l, x, y, z, w, h, d, hex, brilla = 0) => l.mobili.push({ maglia: pezzi.cubo, tinta: colore(hex), brilla, m: M.oggetto(x, y - h / 2, z, 0, w, h, d) });
  const testo = (l, t, x, y, z, h, fondo = MINI_COLORI.scuro, ink = '#f2f5fa') => l.etichette.push({ t, x, y, z, h, fondo, ink });

  // ---------- 1. Il salto dei tipi ----------
  const tipi = {
    id: 'tipi', nome: 'Il salto dei tipi', cap: 16, ancora: '168-i-tipi-primitivi-number-string-boolean', posto: { x: -79, z: 20 }, guarda: [-84, 40], centro: [-84, 44, 40],
    regole: 'Un’espressione, tre pedane sull’acqua. <strong>Salta sul tipo giusto</strong>: se sbagli, la pedana affonda. Per i salti lunghi prendi la rincorsa correndo.',
    errore: 'una pedana sbagliata',
    prepara() {
      this.domande = mescola(DOMANDE_TIPI).slice(0, 7); this.riga = 0; this.file = []; this.molo = { x: -84, z: 23, w: 12, d: 4, y: 1 }; this.arrivo = { x: -84, z: 64.5, w: 12, d: 4, y: 1 };
      this.riparti = this.molo; this.nuova(); porta(-84, 1, 23, 0, 24, 11);
    },
    nuova() {
      const [, , , op = ['string', 'number', 'boolean']] = this.domande[this.riga];
      this.file.push(mescola(op).map((o, i) => ({ x: -84 + (i - 1) * 4.6, z: 29 + this.riga * 5, w: 3.4, d: 2.6, y: 1, t: o, riga: this.riga, stato: 'viva', giu: 0 }))); this.di();
    },
    di(nota = '') { const d = this.domande[this.riga]; scrivi(d ? `<code>typeof ${sicuro(d[0].startsWith('typeof') || /[+*]/.test(d[0]) ? `(${d[0]})` : d[0])}</code>` : 'Salta sul molo di arrivo!', nota || `Domanda ${Math.min(this.riga + 1, 7)} di 7`); },
    piani() { return [this.molo, this.arrivo, ...this.file.flat().filter((p) => p.giu < .3)]; },
    aggiorna(dt) {
      for (const p of this.file.flat()) if (p.stato === 'affonda') p.giu += dt;
      for (const p of this.file[this.riga] || []) if (p.stato === 'viva' && sopra(p)) {
        const d = this.domande[this.riga];
        if (p.t === d[1]) { p.stato = 'giusta'; this.riparti = p; this.file[this.riga].forEach((q) => { if (q !== p) q.stato = 'affonda'; }); this.riga++; if (this.riga < 7) this.nuova(); this.di(`Giusto, ${d[1]}. ${d[2]}`); }
        else { p.stato = 'affonda'; this.errori++; this.di(`Non è ${p.t}. ${d[2]}`); }
        break;
      }
      if (this.riga === 7 && sopra(this.arrivo)) return finito();
      if (io.aTerra && io.y < .4 && Math.abs(io.x + 84) < 13 && io.z > 20.6 && io.z < 67) porta(this.riparti.x, this.riparti.y, this.riparti.z);
    },
    disegna(l) {
      const d = this.domande[this.riga]; if (d) testo(l, d[0], -84, 5, 29 + this.riga * 5 + 1.5, 1.15, MINI_COLORI.giallo, '#1a2635');
      for (const p of this.file.flat()) { if (p.giu > 1.2) continue; const y = p.y - p.giu * 2.6; blocco(l, p.x, y, p.z, p.w, .4, p.d, p.stato === 'giusta' ? MINI_COLORI.verde : p.stato === 'affonda' ? MINI_COLORI.rosso : '#f0e4cc', .1); if (p.stato === 'viva') testo(l, p.t, p.x, y + .35, p.z + p.d / 2, .72); }
    }
  };

  // ---------- 2. La corsa dei commit ----------
  const git = {
    id: 'git', nome: 'La corsa dei commit', cap: 3, ancora: '38-github-e-i-repository-remoti', posto: { x: 22, z: 60 }, guarda: [22, 42], centro: [22, 42, 30],
    regole: 'Porta un progetto dal tuo computer a GitHub. <strong>Corri attraverso i comandi nell’ordine giusto</strong>: due sono di troppo. Al secondo giro non c’è più nessun suggerimento.',
    errore: 'un comando fuori posto',
    prepara() { this.passo = 0; this.giro = 0; this.disponi(); porta(22, 0, 42, rad(180), 30, 14); this.di(); },
    disponi() { this.archi = mescola([...PASSI_GIT.map(([t]) => t), ...TRAPPOLE_GIT.map(([t]) => t)]).map((t, i) => { const a = (i / 7) * Math.PI * 2 + .3; return { t, x: 22 + Math.sin(a) * 11, z: 42 + Math.cos(a) * 11, dentro: false, rosso: 0 }; }); },
    di(nota = '') { scrivi(this.giro ? 'Secondo giro: vai a memoria!' : PASSI_GIT[this.passo][1], nota || `Comando ${this.passo + 1} di 5, giro ${this.giro + 1} di 2`); },
    piani: () => [],
    aggiorna(dt) {
      for (const a of this.archi) {
        a.rosso = Math.max(0, a.rosso - dt); const q = Math.hypot(a.x - io.x, a.z - io.z) < 1.7, entra = q && !a.dentro; a.dentro = q; if (!entra) continue;
        const i = PASSI_GIT.findIndex(([t]) => t === a.t);
        if (i === this.passo) {
          this.passo++;
          if (this.passo === 5) { if (this.giro) return finito(); this.giro = 1; this.passo = 0; this.disponi(); this.di('I comandi hanno cambiato posto.'); } else this.di(`Giusto: ${a.t}.`);
        } else if (i < 0 || i > this.passo) { this.errori++; a.rosso = 1.2; this.di(i < 0 ? `No: ${a.t} ${TRAPPOLE_GIT.find(([t]) => t === a.t)[1]}.` : `${a.t} viene dopo. Che cosa manca prima?`); }
      }
    },
    disegna(l) {
      for (const a of this.archi) {
        const i = PASSI_GIT.findIndex(([t]) => t === a.t), fatto = i >= 0 && i < this.passo, c = a.rosso ? MINI_COLORI.rosso : fatto ? MINI_COLORI.verde : MINI_COLORI.azzurro;
        for (const s of [-1, 1]) blocco(l, a.x + s * 1.75, 3, a.z, .28, 3, .28, c, .35); blocco(l, a.x, 3.3, a.z, 3.8, .3, .32, c, .35);
        testo(l, a.t, a.x, 3.55, a.z, .85, fatto ? MINI_COLORI.verde : MINI_COLORI.scuro, fatto ? '#10251a' : '#f2f5fa');
      }
    }
  };

  // ---------- 3. Le casse di Flexbox ----------
  const GIUST = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], ALL = ['flex-start', 'center', 'flex-end'], W = 18, D = 8, CX = -84, CZ = -78, K = 2.4;
  const flex = {
    id: 'flex', nome: 'Le casse di Flexbox', cap: 7, ancora: '74-justify-content-lo-spazio-sul-main-axis', posto: { x: -69, z: -67 }, guarda: [-84, -74], centro: [-84, -75, 27],
    regole: 'Le tre casse devono finire <strong>sulle sagome gialle</strong>. Sali sui pulsanti a terra per cambiare il CSS: quelli davanti decidono <code>justify-content</code>, quelli a destra <code>align-items</code>.',
    errore: 'un pulsante inutile',
    prepara() {
      const g = mescola(GIUST.slice(2)); // l'ultima prova è sempre il centro perfetto
      this.prove = [['center', 'flex-start'], [g[0], 'flex-start'], [g[1], 'center'], [g[2], 'flex-end'], [g[3], mescola(ALL)[0]], ['center', 'center']];
      this.j = 'flex-start'; this.a = 'flex-start'; this.n = 0; this.attesa = 0; this.casse = this.dove('flex-start', 'flex-start');
      const y = quota(CX, CZ); this.y = y;
      this.tasti = [...GIUST.map((v, i) => ({ tipo: 'j', v, x: CX - 10 + i * 4, z: -69.5, w: 3.3, d: 2.2, y: y + .22 })), ...ALL.map((v, i) => ({ tipo: 'a', v, x: -71, z: -81.5 + i * 3.4, w: 3.3, d: 2.2, y: y + .22 }))];
      this.su = null; porta(CX, y, -65, rad(180), 33, 15); this.di();
    },
    dove(j, a) { const z = { 'flex-start': K / 2, center: D / 2, 'flex-end': D - K / 2 }[a]; return posizioniFlex(j, 3, K, W).map((x) => [CX - W / 2 + x, CZ - D / 2 + z]); },
    di(nota = '') { scrivi(`<code>justify-content: ${this.j};</code><br><code>align-items: ${this.a};</code>`, nota || `Prova ${this.n + 1} di 6: porta le casse sulle sagome`); },
    piani() { return this.tasti; },
    aggiorna(dt) {
      const meta = this.dove(this.j, this.a); this.casse.forEach((c, i) => { c[0] += (meta[i][0] - c[0]) * Math.min(1, dt * 7); c[1] += (meta[i][1] - c[1]) * Math.min(1, dt * 7); });
      if (this.attesa > 0) { this.attesa -= dt; if (this.attesa <= 0) { if (++this.n === 6) return finito(); this.di(); } return; }
      const t = this.tasti.find(sopra) || null;
      if (t && t !== this.su) {
        const [pj, pa] = this.prove[this.n], serviva = t.tipo === 'j' ? this.j !== pj && t.v === pj : this.a !== pa && t.v === pa;
        if (t.tipo === 'j') this.j = t.v; else this.a = t.v;
        if (!serviva) this.errori++;
        if (this.j === pj && this.a === pa) { this.attesa = 1.3; this.di('Perfetto, combaciano!'); } else this.di(serviva ? 'Questa è giusta. Ora manca l’altra proprietà.' : this.spiega(t));
      }
      this.su = t;
    },
    spiega: (t) => t.tipo === 'a' ? `align-items sposta le casse ${{ 'flex-start': 'in alto', center: 'al centro', 'flex-end': 'in basso' }[t.v]}.`
      : { 'flex-start': 'flex-start: tutte all’inizio.', center: 'center: tutte al centro.', 'flex-end': 'flex-end: tutte alla fine.', 'space-between': 'space-between: spazio solo tra le casse.', 'space-around': 'space-around: ai bordi c’è metà dello spazio che sta in mezzo.', 'space-evenly': 'space-evenly: spazi tutti uguali, bordi compresi.' }[t.v],
    disegna(l) {
      const y = this.y, ok = this.attesa > 0;
      if (this.n < 6) for (const [x, z] of this.dove(...this.prove[this.n])) blocco(l, x, y + .12, z, K + .5, .1, K + .5, ok ? MINI_COLORI.verde : MINI_COLORI.giallo, .5);
      this.casse.forEach(([x, z], i) => { blocco(l, x, y + .14 + K * .7, z, K, K * .7, K, ['#e58f7b', '#7fa8d9', '#8fc0a9'][i]); testo(l, String(i + 1), x, y + 1.95, z, .8); });
      for (const t of this.tasti) { const att = (t.tipo === 'j' ? this.j : this.a) === t.v; blocco(l, t.x, t.y, t.z, t.w, .3, t.d, att ? MINI_COLORI.verde : t.tipo === 'j' ? MINI_COLORI.azzurro : '#c79bf0', att ? .4 : .1); testo(l, t.v, t.x, t.y + .25, t.z - t.d / 2, .62); }
      testo(l, 'align-items', -71, y + 2.6, -84, .72, '#c79bf0', '#1a2635'); testo(l, 'justify-content', CX - 10, y + 2, -71.6, .72, MINI_COLORI.azzurro, '#1a2635');
    }
  };
  return { giochi: [tipi, git, flex, ...altriMinigiochi({ io, cam, scrivi, finito, sopra, porta, blocco, testo })], pedane };
}
