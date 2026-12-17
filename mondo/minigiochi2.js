// Altri quattro minigiochi: il giardino dei cicli, la pioggia di status, la torre dei tag e le tre porte.
// Le regole vengono dai capitoli 2, 18 e 28; le tre porte usano le domande dei casi completati, quindi crescono con il manuale. La messa in gioco è inventata (GENERATO).

// [il ciclo, che cosa stampa, i numeri nell'ordine giusto]. controlla.py esegue davvero ogni ciclo e confronta i numeri.
const CICLI = [
  ['for (let i = 0; i < 4; i++)', 'i', [0, 1, 2, 3]],
  ['for (let i = 1; i <= 4; i++)', 'i', [1, 2, 3, 4]],
  ['for (let i = 5; i > 2; i--)', 'i', [5, 4, 3]],
  ['for (let i = 0; i < 8; i = i + 2)', 'i', [0, 2, 4, 6]],
  ['for (let i = 1; i < 4; i++)', 'i * 2', [2, 4, 6]],
  ['for (let i = 9; i >= 5; i = i - 2)', 'i', [9, 7, 5]],
  ['for (let i = 0; i <= 2; i++)', 'i + 3', [3, 4, 5]],
  ['for (let i = 3; i >= 0; i--)', 'i * 2', [6, 4, 2, 0]]
];
// I codici della tabella 28.3 del manuale
const STATUS = {
  200: 'OK: tutto bene, i dati sono nella risposta', 201: 'Created: creato, tipico dopo un POST', 204: 'No Content: fatto, ma la risposta non ha dati',
  301: 'Moved Permanently: la risorsa si è trasferita', 400: 'Bad Request: la richiesta è scritta male', 401: 'Unauthorized: non sei riconosciuto, manca la chiave o è sbagliata',
  403: 'Forbidden: sei riconosciuto, ma non hai il permesso', 404: 'Not Found: a quell\'indirizzo non c\'è niente', 500: 'Internal Server Error: il server si è rotto mentre lavorava', 503: 'Service Unavailable: il server ora non è disponibile'
};
const RACCOLTE = [['4', 'gli errori del client'], ['2', 'i successi'], ['5', 'gli errori del server']];
// Tag aperti, dal più esterno al più interno
const TORRI = [['ul', 'li', 'a'], ['main', 'section', 'p', 'strong'], ['body', 'main', 'article', 'h2', 'em']];

function altriMinigiochi({ io, cam, scrivi, finito, sopra, porta, blocco, testo }) {
  const C = MINI_COLORI;

  // ---------- 4. Il giardino dei cicli ----------
  const ciclo = {
    id: 'ciclo', nome: 'Il giardino dei cicli', cap: 18, ancora: '183-il-for-passo-per-passo-la-tabella-dei-giri', posto: { x: -24, z: 29 }, guarda: [-42, 36], centro: [-40, 36, 22], lontano: 1.85,
    regole: 'Dieci pietre, numerate da 0 a 9. Leggi il ciclo e <strong>calpesta i numeri che stampa, nell’ordine giusto</strong>. Sulle pietre sbagliate si salta, oppure ci si gira intorno.',
    errore: 'una pietra sbagliata',
    prepara() { const g = mescola(CICLI.slice(2)); this.cicli = [...CICLI.slice(0, 2), ...g.slice(0, 4)]; this.n = 0; this.k = 0; this.pietre = Array.from({ length: 10 }, (_, i) => ({ i, x: -42 - ((i % 5) - 2) * 4.6, z: 34.4 + Math.floor(i / 5) * 5, w: 2.5, d: 2.5, y: .2, dentro: false, rosso: 0, verde: false })); porta(-42, 0, 30, 0, 54, 16); this.di(); },
    di(nota = '') { const c = this.cicli[this.n]; scrivi(`<code>${sicuro(c[0])} {<br>&nbsp;&nbsp;console.log(${c[1]});<br>}</code>`, nota || `Ciclo ${this.n + 1} di 6`); },
    piani() { return this.pietre; },
    aggiorna(dt) {
      for (const p of this.pietre) {
        p.rosso = Math.max(0, p.rosso - dt); const q = sopra(p), entra = q && !p.dentro; if (io.aTerra) p.dentro = q; if (!entra) continue;
        const lista = this.cicli[this.n][2];
        if (p.i === lista[this.k]) {
          p.verde = true; this.k++;
          if (this.k === lista.length) { const detto = lista.join(', '); if (++this.n === 6) return finito(); this.k = 0; this.pietre.forEach((x) => { x.verde = false; }); this.di(`Giusto: ${detto}. Ora il ciclo ${this.n + 1} di 6`); return; }
          this.di(`${lista.slice(0, this.k).join(', ')}… poi?`);
        } else if (!p.verde) { this.errori++; p.rosso = 1; this.di(this.k ? `${p.i} no. Finora ha stampato ${lista.slice(0, this.k).join(', ')}.` : `Non comincia da ${p.i}: guarda quanto vale i al primo giro.`); }
      }
    },
    disegna(l) { for (const p of this.pietre) { blocco(l, p.x, p.y, p.z, p.w, .3, p.d, p.rosso ? C.rosso : p.verde ? C.verde : '#f0e4cc', .1); testo(l, String(p.i), p.x, p.y + .3, p.z, .95); } }
  };

  // ---------- 5. La pioggia di status ----------
  const status = {
    id: 'status', nome: 'La pioggia di status', cap: 28, ancora: '283-la-risposta-e-gli-status-code', posto: { x: 45, z: 29 }, guarda: [52, 42], centro: [52, 42, 15],
    regole: 'Dal cielo piovono le risposte del server. <strong>Prendi solo quelle della famiglia richiesta</strong> e schiva le altre. La prima cifra dice tutto: 2 successo, 4 errore del client, 5 errore del server.',
    errore: 'un codice della famiglia sbagliata',
    prepara() { this.giro = 0; this.presi = 0; this.cadono = []; this.prossimo = .4; porta(52, 0, 34, 0, 30, 14); this.di(); },
    di(nota = '') { scrivi(`Prendi <strong>${RACCOLTE[this.giro][1]}</strong>`, nota || `${this.presi} di 5, giro ${this.giro + 1} di 3`); },
    piani: () => [],
    aggiorna(dt) {
      this.prossimo -= dt;
      if (this.prossimo <= 0) {
        const tutti = Object.keys(STATUS), buoni = tutti.filter((c) => c[0] === RACCOLTE[this.giro][0]), altri = tutti.filter((c) => !buoni.includes(c)), lista = Math.random() < .5 ? buoni : altri;
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 8; this.cadono.push({ c: lista[Math.floor(Math.random() * lista.length)], x: 52 + Math.cos(a) * r, z: 42 + Math.sin(a) * r, y: 10, fermo: 0 }); this.prossimo = .85;
      }
      for (const q of this.cadono) {
        if (q.y > .6) q.y = Math.max(.6, q.y - dt * (3.2 + this.giro * .7)); else q.fermo += dt;
        if (Math.hypot(q.x - io.x, q.z - io.z) > 1.25 || q.y - io.y > 2.2 || io.y - q.y > 1) continue;
        q.fermo = 9; const ok = q.c[0] === RACCOLTE[this.giro][0];
        if (ok) { if (++this.presi === 5) { if (++this.giro === 3) return finito(); this.presi = 0; this.cadono = []; this.prossimo = 1.2; this.di(`Nuova richiesta! Giro ${this.giro + 1} di 3`); return; } } else this.errori++;
        this.di(`${ok ? `${this.presi} di 5.` : 'No.'} ${q.c} ${STATUS[q.c]}.`);
      }
      this.cadono = this.cadono.filter((q) => q.fermo < .5);
    },
    disegna(l) { for (const q of this.cadono) { const k = 1 - Math.min(1, (q.y - .6) / 12); blocco(l, q.x, .06, q.z, .6 + k * 1.2, .05, .6 + k * 1.2, C.giallo, .3); blocco(l, q.x, q.y + .5, q.z, 1.3, 1, 1.3, '#a9794c'); testo(l, q.c, q.x, q.y + .75, q.z, .95); } }
  };

  // ---------- 6. La torre dei tag ----------
  const X = -1, PASSO = 3.5, SU = 1.05;
  const torre = {
    id: 'torre', nome: 'La torre dei tag', cap: 2, ancora: '22-tag-e-attributi', posto: { x: -7.6, z: 27.5 }, guarda: [-1, 40], centro: [-1, 41, 22],
    regole: 'I tag si chiudono al contrario: <strong>l’ultimo aperto è il primo che si chiude</strong>. A ogni gradino salta sulla chiusura giusta, e sali fino in cima.',
    errore: 'una chiusura sbagliata, o una caduta',
    prepara() { this.giro = 0; this.base = { x: X, z: 30, w: 11, d: 3.6, y: .6 }; this.riparti = this.base; this.vecchi = []; this.comincia(); porta(X, .6, 30, 0, 26, 12); },
    comincia() { this.k = 0; this.verso = this.giro % 2 ? -1 : 1; this.file = []; this.fila(); },
    fila() {
      const t = TORRI[this.giro], resto = t.slice(0, t.length - this.k), giusto = resto.at(-1), altri = mescola([...resto.slice(0, -1).map((q) => `</${q}>`), `<${giusto}>`, ...t.slice(t.length - this.k).map((q) => `</${q}>`)]).slice(0, 2);
      let ordine; do ordine = mescola([`</${giusto}>`, ...altri]); while (this.k && Math.abs(ordine.indexOf(`</${giusto}>`) - this.colonna) > 1); // mai un salto da un lato all'altro
      this.colonna = ordine.indexOf(`</${giusto}>`);
      this.file.push(ordine.map((s, i) => ({ t: s, ok: s === `</${giusto}>`, x: X + (i - 1) * 4.1, z: this.base.z + this.verso * PASSO * (this.k + 1) + this.verso * .6, y: this.base.y + SU * (this.k + 1), w: 3.1, d: 2.5, stato: 'viva', giu: 0 }))); this.di();
    },
    di(nota = '') { const t = TORRI[this.giro]; scrivi(`<code>${t.map((q) => sicuro(`<${q}>`)).join(' ')} … ${t.slice(t.length - this.k).reverse().map((q) => sicuro(`</${q}>`)).join(' ')}</code>`, nota || `Torre ${this.giro + 1} di 3: che cosa si chiude adesso?`); },
    piani() { return [this.base, ...(this.cima ? [this.cima] : []), ...this.file.flat().filter((p) => p.giu < .3)]; },
    aggiorna(dt) {
      for (const p of this.file.flat()) if (p.stato === 'affonda') p.giu += dt;
      if (this.cima) { // tutti i tag chiusi: la piattaforma in cima fa da base alla torre dopo
        if (sopra(this.cima)) { if (++this.giro === 3) { this.cima = null; return finito(); } this.base = this.cima; this.cima = null; this.riparti = this.base; this.comincia(); io.dir = cam.yaw = this.verso > 0 ? 0 : Math.PI; }
      } else for (const p of this.file[this.k] || []) if (p.stato === 'viva' && sopra(p)) {
        if (p.ok) {
          p.stato = 'giusta'; this.riparti = p; this.file[this.k].forEach((q) => { if (q !== p) q.stato = 'affonda'; }); this.k++;
          if (this.k === TORRI[this.giro].length) { this.cima = { x: X, z: this.base.z + this.verso * (PASSO * (this.k + 1) + 1.4), w: 11, d: 3.6, y: this.base.y + SU * (this.k + 1) }; this.di('Tutto chiuso. Salta in cima!'); } else this.fila();
        } else { p.stato = 'affonda'; this.errori++; this.di(p.t[1] !== '/' ? `${sicuro(p.t)} apre, non chiude: manca la barra.` : this.file.length > 1 && TORRI[this.giro].slice(TORRI[this.giro].length - this.k).includes(p.t.slice(2, -1)) ? `${sicuro(p.t)} è già chiuso.` : `${sicuro(p.t)} contiene ancora un tag aperto.`); }
        break;
      }
      if (io.y < this.riparti.y - 1.5) { if (this.riparti !== this.base || io.aTerra) this.errori++; porta(this.riparti.x, this.riparti.y, this.riparti.z); }
    },
    disegna(l) {
      for (const b of [this.base, this.cima]) if (b) blocco(l, b.x, b.y, b.z, b.w, .5, b.d, '#a9794c');
      for (const p of this.file.flat()) { if (p.giu > 1.2) continue; const y = p.y - p.giu * 2.6; blocco(l, p.x, y, p.z, p.w, .35, p.d, p.stato === 'giusta' ? C.verde : p.stato === 'affonda' ? C.rosso : '#f0e4cc', .12); if (p.stato === 'viva') testo(l, p.t, p.x, y + .4, p.z + this.verso * p.d / 2, .72); }
    }
  };

  // ---------- 7. Le tre porte ----------
  const QX = 44, QZ = -84;
  const porte = {
    id: 'porte', nome: 'Le tre porte', cap: 1, ancora: '', posto: { x: 34, z: -72.5 }, guarda: [44, -84], centro: [QX, -82, 18], lento: true, misto: true,
    regole: 'Otto domande, tre porte. <strong>Corri attraverso la risposta giusta.</strong> Le domande sono quelle dei livelli che hai completato: più capitoli finisci, più ne arrivano. Qui il tempo scorre solo mentre ti muovi: leggi con calma.',
    errore: 'una porta sbagliata',
    prepara() {
      const fatti = LIVELLI.filter(completato).map((c) => c.capitolo || 1), tutte = domandeDi(fatti.length ? fatti : [1]); this.domande = mescola(tutte).slice(0, 8); this.n = 0; this.y = quota(QX, QZ); this.nuova();
    },
    nuova(nota) { this.op = mescola(this.domande[this.n].opzioni); this.archi = this.op.map((o, i) => ({ o, x: QX + (i - 1) * 6, z: QZ - 4, rosso: false, dentro: false })); porta(QX, quota(QX, QZ + 2.5), QZ + 2.5, Math.PI, 40, 16); this.di(nota); },
    di(nota) { const d = this.domande[this.n]; scrivi(`<span class="piccola">${sicuro(d.testo)}</span><span class="porte">${this.op.map((o, i) => `<span><b>${'ABC'[i]}</b> ${sicuro(o.testo)}</span>`).join('')}</span>`, nota || `Domanda ${this.n + 1} di ${this.domande.length}, capitolo ${d.cap}`); },
    piani: () => [],
    aggiorna() {
      for (const a of this.archi) {
        const q = Math.abs(a.x - io.x) < 1.7 && Math.abs(a.z - io.z) < .8, entra = q && !a.dentro; a.dentro = q; if (!entra || a.rosso) continue;
        const d = this.domande[this.n];
        if (a.o.id === d.giusta) { if (!this.archi.some((x) => x.rosso)) ricorda(d.id, true); if (++this.n === this.domande.length) return finito(); return this.nuova(`Esatto! Domanda ${this.n + 1} di ${this.domande.length}`); }
        if (!this.archi.some((x) => x.rosso)) ricorda(d.id, false); this.errori++; a.rosso = true; this.cap = d.cap; this.ancora = d.ancora; this.di(`No. ${d.perche}`);
      }
    },
    disegna(l) { this.archi.forEach((a, i) => { const y = quota(a.x, a.z), c = a.rosso ? C.rosso : C.azzurro; for (const s of [-1, 1]) blocco(l, a.x + s * 1.75, y + 3, a.z, .3, 3.2, .3, c, .35); blocco(l, a.x, y + 3.3, a.z, 3.8, .3, .34, c, .35); testo(l, 'ABC'[i], a.x, y + 3.6, a.z, 1.3); }); }
  };
  return [ciclo, status, torre, porte];
}
