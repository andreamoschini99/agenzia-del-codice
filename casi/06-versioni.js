// Altre versioni dei casi: stesso cliente, stesso argomento, un errore diverso. 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.
// Si giocano tutte davanti al cliente: si ascolta, si sceglie la causa, si ripara.
// sez = sezione del manuale (l'ancora è in sezioni.js, generato da controlla.py). d = [domanda, causa giusta, sbagliata, sbagliata]. perche = spiegazione.
const VERSIONI = [];
const VERIFICHE = {
  // r = righe attese in console
  verificaRighe({ righe, v, messaggi }) {
    const pulisci = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'), i = v.r.findIndex((r, k) => r !== righe[k]);
    if (i >= 0) return righe[i] === undefined ? `In console manca la riga «${pulisci(v.r[i])}».` : `In console la riga ${i + 1} dovrebbe essere «${pulisci(v.r[i])}», invece è «${pulisci(righe[i])}».`;
    return righe.length > v.r.length ? `In console c'è una riga di troppo: «${pulisci(righe[v.r.length])}».` : null;
  }
};
function versione(capitolo, v) {
  const caso = CASI.find((c) => c.capitolo === capitolo), numero = VERSIONI.filter((x) => x.capitolo === capitolo).length + 2;
  const [domanda, ...risposte] = v.d, giro = (capitolo + numero) % 3, scelte = risposte.map((testo, i) => ({ id: 'abc'[i], testo }));
  const sim = !!v.simula;
  VERSIONI.push({ varianti: [{}], tipo: v.css !== undefined && !v.tipo ? 'css' : 'js', file: { css: 'style.css', html: 'index.html' }[v.tipo] || 'script.js', verifica: VERIFICHE.verificaRighe,
    soloConsole: sim || (!v.pagina && !['css', 'html'].includes(v.tipo)), ...v, id: `${caso.radice || caso.id}-${numero}`, numero, capitolo, cliente: caso.cliente, domanda, opzioni: [...scelte.slice(giro), ...scelte.slice(0, giro)],
    riparato: v.ripara.reduce((t, [a, b]) => t.replace(a, () => b), v.codice) });
}
const versioniDi = (n) => VERSIONI.filter((v) => v.capitolo === n);

// Testi del tipo "cosa -> risposta", controllati con una tabella
const abbina = (giuste, ammesse, intro) => (testo) => {
  const messaggi = [{ tipo: 'domanda', testo: intro }]; let sbagli = 0, viste = 0;
  for (const r of testo.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#'))) {
    const [a, b = ''] = r.split('->').map((x) => x.trim()), giusta = giuste[a]; if (!giusta) return { messaggi, problema: `Non riconosco «${a.replace(/</g, '&lt;')}»: cambia solo la parte dopo la freccia.` };
    viste++; if (!ammesse.some((x) => x.toLowerCase() === b.toLowerCase())) return { messaggi, problema: `Dopo la freccia puoi scrivere: ${ammesse.join(', ')}.` };
    const ok = b.toLowerCase() === giusta.toLowerCase(); sbagli += !ok; messaggi.push({ tipo: ok ? 'log' : 'errore', testo: `${ok ? '✓' : '✗'} ${a} -> ${b}` });
  }
  return { messaggi, problema: viste < Object.keys(giuste).length ? 'Manca una riga.' : sbagli ? `${sbagli === 1 ? 'C\'è ancora un abbinamento sbagliato' : `Ci sono ancora ${sbagli} abbinamenti sbagliati`}.` : null };
};

// ---------- 1 · Web ----------
versione(1, { titolo: 'La pagina con due cognomi', sez: '1.6', file: 'cartella-sito.txt',
  racconto: '«Mio cugino ha Windows. Ha creato la pagina, l\'ha chiamata index.html, lui giura. Ma il server dice che index.html non c\'è.»',
  codice: '# I file sul server, con i nomi completi\nindex.html.txt\nstyle.css\nfoto/forno.jpg\n', ripara: [['index.html.txt', 'index.html']],
  simula(t) { const f = t.split('\n').map((r) => r.trim()).filter((r) => r && !r.startsWith('#')), ok = f.includes('index.html'); const messaggi = [{ tipo: 'domanda', testo: 'Il browser chiede: index.html' }, ok ? { tipo: 'log', testo: '200: pagina trovata' } : { tipo: 'errore', testo: '404: index.html non esiste' }];
    return { messaggi, problema: !ok ? 'Il server cerca un file che si chiama esattamente <code>index.html</code>.' : f.includes('style.css') && f.includes('foto/forno.jpg') ? null : 'Hai cambiato anche un altro file: gli altri nomi erano giusti.' }; },
  d: ['Perché il cugino non se n\'è accorto?', 'Windows nascondeva l\'estensione vera del file', 'Il server è lento ad aggiornarsi', 'I nomi dei file non contano'],
  perche: 'Esplora file di Windows nasconde le estensioni: il cugino vedeva «index.html», ma il nome vero finiva con <code>.txt</code>. Attiva <em>Visualizza, Mostra, Estensioni nomi file</em>.',
  ai: ['Leggi il nome completo del primo file, fino in fondo.', 'Togli <code>.txt</code>.'] });
versione(1, { titolo: 'La squadra confusa', sez: '1.3', file: 'compiti.txt',
  racconto: '«Ho tre operai per il sito: HTML, CSS e JavaScript. Ho dato i compiti io, di fretta. Adesso uno dipinge con la cazzuola.»',
  codice: '# compito -> chi se ne occupa\nscrivere il titolo e i paragrafi -> CSS\nsfondo rosso e testo grande -> HTML\nreagire al click su «Ordina» -> HTML\n',
  ripara: [['paragrafi -> CSS', 'paragrafi -> HTML'], ['grande -> HTML', 'grande -> CSS'], ['» -> HTML', '» -> JavaScript']],
  simula: abbina({ 'scrivere il titolo e i paragrafi': 'HTML', 'sfondo rosso e testo grande': 'CSS', 'reagire al click su «Ordina»': 'JavaScript' }, ['HTML', 'CSS', 'JavaScript'], 'Compito per compito:'),
  d: ['Chi decide i colori e le misure?', 'Il CSS', 'L\'HTML', 'Il server'],
  perche: 'L\'<strong>HTML</strong> dice che cosa c\'è, il <strong>CSS</strong> che aspetto ha, <strong>JavaScript</strong> che cosa succede.',
  ai: ['Il contenuto è il lavoro dell\'HTML.', 'Reagire a un click è un comportamento: tocca a JavaScript.'] });

// ---------- 2 · HTML ----------
versione(2, { titolo: 'La strada per tornare a casa', sez: '2.6', tipo: 'html', file: 'pagine/contatti.html',
  racconto: '«Dalla pagina dei contatti non si torna più indietro! Clicchi su Home e ti dice che la pagina non esiste. Eppure index.html c\'è, accanto alla cartella pagine.»',
  codice: '<h1>Contatti</h1>\n<p>Trattoria Nora, via del Borgo 2</p>\n<a href="index.html">Home</a>\n', ripara: [['href="index.html"', 'href="../index.html"']],
  verifica({ qq }) { const a = qq('a')[0]; if (!a) return 'Il link alla Home deve restare.'; const p = new URL(a.getAttribute('href') || '', 'http://nora.test/pagine/contatti.html').pathname; return p === '/index.html' ? (/^(https?:|\/)/.test(a.getAttribute('href')) ? 'Arriva, ma usa un percorso relativo: parti dalla cartella del file.' : null) : `Da <code>pagine/contatti.html</code> quel link porta a <code>${p}</code>, che non esiste.`; },
  d: ['Dove cerca il browser il file index.html?', 'Nella cartella della pagina che contiene il link', 'Sempre nella cartella principale', 'Nella cartella aperta nell\'editor'],
  perche: 'Un percorso relativo parte dalla cartella del file in cui è scritto. <code>contatti.html</code> sta in <code>pagine/</code>, quindi prima bisogna <strong>salire</strong> di un livello con <code>../</code>.',
  ai: ['Il link parte da <code>pagine/</code>, ma index.html sta una cartella più su.', 'Per salire di una cartella si scrive <code>../</code>.'] });
versione(2, { titolo: 'La foto muta', sez: '2.3', tipo: 'html',
  racconto: '«La mia cliente più affezionata non vede, e usa un lettore di schermo. Dice che al posto della foto sente solo “immagine”. Immagine di che cosa?»',
  codice: '<h1>Trattoria Nora</h1>\n<img src="ribollita.jpg">\n<p>Il piatto del giorno.</p>\n', ripara: [['ribollita.jpg">', 'ribollita.jpg" alt="Scodella di ribollita fumante">']],
  verifica({ q }) { const i = q('img'); if (!i || i.getAttribute('src') !== 'ribollita.jpg') return 'La foto deve restare, con lo stesso <code>src</code>.'; if (!i.hasAttribute('alt')) return 'La foto non ha ancora una descrizione.'; const a = i.alt.trim(); return a.length < 8 || /^(foto|immagine|img)\b/i.test(a) ? 'La descrizione dice troppo poco: che cosa si vede nella foto?' : null; },
  // La foto è un disegno, messo dopo le prove. Sotto, quello che sente chi usa un lettore di schermo: questa riparazione si sente, non si vede
  rifinisci({ q }) {
    const i = q('img'); if (!i) return; const alt = i.getAttribute('alt');
    if (i.getAttribute('src') === 'ribollita.jpg') { i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 130"><rect width="300" height="130" fill="#c98f5a"/><path d="M0 34h300M0 78h300M0 116h300" stroke="#b57d4a" stroke-width="2"/><ellipse cx="150" cy="112" rx="88" ry="11" fill="#8a5a34" opacity=".5"/><path d="M68 62a82 50 0 0 0 164 0z" fill="#f4ead4"/><path d="M118 108h64v6h-64z" fill="#dccfb4"/><ellipse cx="150" cy="62" rx="82" ry="20" fill="#fffaf0"/><ellipse cx="150" cy="63" rx="71" ry="15" fill="#a4512b"/><g fill="#4f7a3a"><ellipse cx="112" cy="61" rx="13" ry="4"/><ellipse cx="172" cy="69" rx="15" ry="4"/><ellipse cx="188" cy="58" rx="10" ry="3"/></g><g fill="#f0dcae"><ellipse cx="136" cy="69" rx="7" ry="4"/><ellipse cx="152" cy="57" rx="7" ry="4"/><ellipse cx="200" cy="65" rx="6" ry="3"/><ellipse cx="96" cy="66" rx="6" ry="3"/></g><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M128 42q-8-9 0-17t0-16M152 40q-8-9 0-17t0-16M176 42q-8-9 0-17t0-16"/></g></svg>'); i.style.cssText = 'display:block;width:260px;height:113px;border-radius:6px;margin:0 0 10px'; }
    const b = document.createElement('p'), sente = document.createElement('strong'); sente.textContent = alt && alt.trim() ? `«immagine, ${alt.trim()}»` : '«immagine»';
    b.append('Il lettore di schermo dice: ', sente); b.style.cssText = 'margin:0;padding:10px 12px;background:#1b2733;color:#fff;border-radius:6px'; document.body.append(b);
  },
  d: ['Quale attributo descrive un\'immagine a chi non la vede?', 'alt', 'src', 'title della pagina'],
  perche: 'L\'attributo <code>alt</code> viene letto dai lettori di schermo, e compare anche quando l\'immagine non si carica.',
  ai: ['Manca un attributo nel tag <code>img</code>.', 'Aggiungi <code>alt="…"</code> e scrivi che cosa si vede. Non serve cominciare con «foto di».'] });

// ---------- 3 · Git ----------
const gitFinto = CASI.find((c) => c.id === 'pacco-vuoto').simula;
versione(3, { titolo: 'L\'indirizzo già occupato', sez: '3.8', file: 'Terminale', simula: gitFinto,
  racconto: '«Ho sbagliato a scrivere l\'indirizzo del repository. L\'ho riscritto giusto subito dopo, ma lui: <em>remote origin already exists</em>. E il listino è finito chissà dove.»',
  codice: 'git init\ngit add .\ngit commit -m "Listino"\ngit remote add origin https://github.com/officina-ugo/prova.git\ngit remote add origin https://github.com/officina-ugo/listino.git\ngit push -u origin main\n',
  ripara: [['git remote add origin https://github.com/officina-ugo/listino.git', 'git remote set-url origin https://github.com/officina-ugo/listino.git']],
  d: ['Perché il secondo remote add fallisce?', 'Il nome origin è già collegato a un indirizzo', 'Su GitHub il repository non esiste', 'Prima serve un altro commit'],
  perche: '<code>origin</code> esisteva già, con l\'indirizzo sbagliato. Per cambiarlo si usa <code>git remote set-url origin URL</code>, e con <code>git remote -v</code> si controlla.',
  ai: ['Non devi aggiungere un collegamento: devi cambiare quello che c\'è.', 'Il comando è <code>git remote set-url origin</code> seguito dall\'indirizzo giusto.'] });
versione(3, { titolo: 'Il messaggio spezzato', sez: '3.5', file: 'Terminale', simula: gitFinto,
  racconto: '«Stavolta il commit l\'ho fatto, eh! Con il messaggio e tutto. Ma Git si lamenta che non trova un file che si chiama <em>nuovo</em>. Io non ho nessun file che si chiama nuovo!»',
  codice: 'git init\ngit add .\ngit commit -m listino nuovo\ngit remote add origin https://github.com/officina-ugo/listino.git\ngit push -u origin main\n', ripara: [['listino nuovo', '"listino nuovo"']],
  d: ['Perché Git cerca un file chiamato «nuovo»?', 'Senza virgolette il messaggio finisce alla prima parola', 'Il file è stato cancellato', 'Manca git add'],
  perche: 'Nel terminale lo spazio separa i pezzi del comando. Il messaggio di un commit va tra virgolette, così resta un pezzo solo.',
  ai: ['Il terminale divide il comando a ogni spazio.', 'Scrivi il messaggio tra virgolette.'] });

// ---------- 4 · CSS e box model ----------
versione(4, { titolo: 'La regola senza punto', sez: '4.2', tipo: 'css', pagina: '<h1>Scatole Berta</h1>\n<div class="avviso">Chiuso il lunedì</div>',
  racconto: '«L\'avviso deve essere giallo! La regola c\'è, il file è collegato. Lui resta bianco e mi guarda.»',
  codice: 'h1 {\n  color: #2c3e50;\n}\n\navviso {\n  background-color: #f1c40f;\n  padding: 16px;\n}\n', ripara: [['avviso {', '.avviso {']],
  verifica({ q, stile }) { return stile(q('.avviso')).backgroundColor !== 'rgb(241, 196, 15)' ? 'L\'avviso non è ancora giallo.' : stile(q('.avviso')).paddingTop !== '16px' ? 'Il padding da 16px deve restare.' : stile(q('h1')).backgroundColor === 'rgb(241, 196, 15)' ? 'Adesso è giallo anche il titolo: la regola prende troppo.' : null; },
  d: ['Che cosa seleziona «avviso { … }»?', 'Un tag che si chiama <avviso>', 'Gli elementi con classe avviso', 'L\'elemento con id avviso'],
  perche: 'Senza punto, il CSS cerca un <strong>tag</strong> <code>&lt;avviso&gt;</code>, che non esiste. Una classe si scrive con il punto: <code>.avviso</code>.',
  ai: ['Guarda nell\'HTML: «avviso» è un tag o una classe?', 'Aggiungi un punto davanti al nome.'] });
versione(4, { titolo: 'L\'etichetta che non si allarga', sez: '4.7', tipo: 'css', pagina: '<h1>Magazzino</h1>\n<p><span class="targa">A1</span> <span class="targa">B2</span></p>',
  racconto: '«Le targhette sugli scaffali devono essere larghe 120, tutte uguali. Scrivo width e non succede niente. Riscrivo. Niente.»',
  codice: '.targa {\n  width: 120px;\n  background-color: #cfe3d6;\n  padding: 10px 0;\n  text-align: center;\n}\n', ripara: [['.targa {', '.targa {\n  display: inline-block;']],
  verifica({ qq, box }) { const [a, b] = qq('.targa').map(box); return a.w < 119 || a.w > 121 ? `La prima targhetta è larga ${a.w}px, non 120.` : Math.abs(a.y - b.y) > 2 ? 'Ora la larghezza c\'è, ma le targhette devono restare sulla stessa riga.' : null; },
  d: ['Perché width non ha effetto su uno span?', 'Gli elementi inline ignorano width e height', 'Perché manca il colore', 'Perché 120px è troppo poco'],
  perche: 'Uno <code>span</code> è <strong>inline</strong>: occupa lo spazio del suo testo e ignora <code>width</code>. Con <code>inline-block</code> resta sulla riga ma accetta le misure.',
  ai: ['Il problema è il tipo di scatola, non la misura.', 'Prova <code>display: inline-block;</code>.'] });

// ---------- 5 · Testo, sfondi, posizioni ----------
versione(5, { titolo: 'Il testo che trabocca', sez: '5.1', tipo: 'css', pagina: '<div class="card">Maglia</div>\n<br>\n<div class="card">Giacca impermeabile con cappuccio, tasche interne, polsini regolabili e una storia lunghissima che Livia ha voluto raccontare per intero ai suoi clienti, dall\'idea alla prima cucitura, passando per tre prototipi e un inverno sotto la pioggia</div>',
  css: '.card{width:220px;padding:12px;border:2px solid #7b8ea3;box-sizing:border-box}',
  racconto: '«La card della maglia è perfetta. In quella della giacca il testo esce da sotto, come se scappasse. Io le volevo alte uguali almeno quando c\'è poco testo.»',
  codice: '.card {\n  height: 80px;\n  background-color: #eef4ff;\n}\n', ripara: [['height', 'min-height']],
  verifica({ qq, box }) { const [a, b] = qq('.card'); return b.scrollHeight > b.clientHeight + 1 ? 'Il testo della giacca esce ancora dalla card.' : box(a).h < 80 ? `La card della maglia ora è alta ${box(a).h}px: deve restare almeno 80.` : box(a).h > 130 ? 'La card della maglia adesso è enorme, e con un testo più lungo il problema tornerebbe: serve un\'altezza minima.' : getComputedStyle(b).overflow !== 'visible' ? 'Così il testo non esce più, ma non si legge tutto.' : null; },
  d: ['Che cosa fa height: 80px quando il testo è lungo?', 'La card resta alta 80 e il testo esce', 'La card si allunga da sola', 'Il testo viene rimpicciolito'],
  perche: '<code>height</code> è un\'altezza fissa. <code>min-height</code> è un minimo: la card piccola resta alta 80, quella lunga cresce con il testo.',
  ai: ['Serve un\'altezza minima, non fissa.', 'La proprietà è <code>min-height</code>.'] });
versione(5, { titolo: 'La virgola di troppo', sez: '5.8', tipo: 'css', pagina: '<div class="vetrina"><div class="saldi">SALDI</div></div>',
  css: '.vetrina{height:180px;background:#dbe7f3}.saldi{width:120px;height:60px;background:#e2604a;color:#fff;text-align:center;line-height:60px}',
  racconto: '«Il cartello dei saldi deve stare al centro esatto della vetrina. È quasi lì, ma pende in basso a destra.»',
  codice: '.vetrina {\n  position: relative;\n}\n\n.saldi {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  translate: -50%, -50%;\n}\n', ripara: [['-50%, -50%', '-50% -50%']],
  verifica({ q, box }) { const v = box(q('.vetrina')), s = box(q('.saldi')); const dx = Math.round(s.x + s.w / 2 - v.x - v.w / 2), dy = Math.round(s.y + s.h / 2 - v.y - v.h / 2); return Math.abs(dx) > 2 || Math.abs(dy) > 2 ? `Il cartello è spostato dal centro: ${dx}px in orizzontale, ${dy}px in verticale.` : null; },
  d: ['Perché la riga translate viene ignorata?', 'I due valori vanno separati da uno spazio, senza virgola', 'translate funziona solo con i pixel', 'Manca position: fixed'],
  perche: '<code>top</code> e <code>left</code> portano al centro l\'<strong>angolo</strong> del cartello. <code>translate: -50% -50%</code> lo tira indietro di metà della sua misura. Con la virgola la riga non è valida, e il browser la scarta.',
  ai: ['Una delle righe è scartata: nell\'inspector sarebbe barrata.', 'Togli la virgola tra i due valori di <code>translate</code>.'] });

// ---------- 6 · Selettori ----------
versione(6, { titolo: 'Il primo della fila', sez: '6.4', tipo: 'css', pagina: '<div class="offerte">\n  <h2>Offerte</h2>\n  <p>Scarponi</p>\n  <p>Borraccia</p>\n  <p>Corda</p>\n</div>',
  racconto: '«La prima offerta deve essere in rosso. Ho scritto <em>primo figlio, se è un paragrafo</em>. Risultato: nessuno è rosso.»',
  codice: '.offerte p:nth-child(1) {\n  color: #c0392b;\n}\n', ripara: [['nth-child(1)', 'nth-of-type(1)']],
  verifica({ qq, stile }) { const r = qq('p').map((e) => stile(e).color === 'rgb(192, 57, 43)'); return !r[0] ? 'Gli scarponi non sono ancora rossi.' : r[1] || r[2] ? 'Adesso sono rossi in troppi: solo la prima offerta.' : null; },
  d: ['Chi è il primo figlio di .offerte?', 'Il titolo h2', 'Il paragrafo Scarponi', 'La classe offerte'],
  perche: '<code>p:nth-child(1)</code> vuol dire «il primo figlio, <em>se</em> è un p». Il primo figlio è l\'<code>h2</code>. <code>nth-of-type(1)</code> conta solo i paragrafi.',
  ai: ['Prima dei paragrafi c\'è un altro figlio.', 'Conta per tipo: <code>p:nth-of-type(1)</code>.'] });
versione(6, { titolo: 'La stellina invisibile', sez: '6.5', tipo: 'css', pagina: '<p class="novita">Zaino da 40 litri</p>\n<p>Tenda</p>',
  racconto: '«Davanti alle novità voglio una stellina ★, messa dal CSS. Ho scelto il colore, ho scelto la grandezza… e la stellina?»',
  codice: '.novita::before {\n  color: #e67e22;\n  font-size: 24px;\n}\n', ripara: [['::before {', '::before {\n  content: "★ ";']],
  verifica({ q }) { const s = getComputedStyle(q('.novita'), '::before'), c = s.content; return c === 'none' || c === 'normal' || c === '""' ? 'Davanti allo zaino non c\'è ancora niente.' : !c.includes('★') && !c.includes('*') ? 'Qualcosa è comparso, ma serve la stellina ★.' : s.color !== 'rgb(230, 126, 34)' ? 'La stellina deve restare arancione.' : null; },
  d: ['Che cosa serve sempre a un ::before per comparire?', 'La proprietà content', 'Un tag vuoto nell\'HTML', '!important'],
  perche: '<code>::before</code> crea un elemento solo se gli dici che cosa contiene: senza <code>content</code> non esiste, e colore e grandezza non hanno nessuno da vestire.',
  ai: ['Manca una proprietà, proprio quella che dice che cosa scrivere.', '<code>content: "★ ";</code>'] });

// ---------- 7 · Flexbox ----------
versione(7, { titolo: 'La colonna storta', sez: '7.3', tipo: 'css', pagina: '<div class="insegna">\n  <span>Da Rosa</span>\n  <span>fiori e piante</span>\n  <span>dal 1962</span>\n</div>', css: '.insegna{background:#f3e3ea;height:200px}.insegna span{background:#fff;padding:6px 12px}',
  racconto: '«Le tre scritte sono in colonna, bene. Ma le volevo al centro, tra destra e sinistra. Ho messo justify-content: center e sono andate al centro… dall\'alto in basso.»',
  codice: '.insegna {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n', ripara: [['  justify-content: center;', '  align-items: center;']],
  verifica({ q, qq, box }) { const i = box(q('.insegna')), s = qq('span').map(box); if (Math.abs(s[0].y - s[1].y) < 5) return 'Le scritte devono restare in colonna.'; return s.some((b) => Math.abs(b.x + b.w / 2 - i.x - i.w / 2) > 2) ? 'Le scritte non sono al centro in orizzontale.' : s.some((b) => b.w > i.w * .9) ? 'Le scritte sono larghe quanto l\'insegna: vanno centrate, non allargate.' : null; },
  d: ['In colonna, justify-content in che direzione lavora?', 'In verticale, lungo il main axis', 'In orizzontale, sempre', 'In tutte e due'],
  perche: '<code>justify-content</code> segue il <strong>main axis</strong>. Con <code>column</code> il main axis è verticale, quindi per l\'orizzontale tocca a <code>align-items</code>.',
  ai: ['Con <code>column</code> i due assi si scambiano.', 'Per il cross axis si usa <code>align-items</code>.'] });
versione(7, { titolo: 'Il vaso schiacciato', sez: '7.7', tipo: 'css', pagina: '<div class="riga">\n  <div class="foto">foto</div>\n  <p>Orchidea bianca in vaso di terracotta, da tenere vicino alla finestra ma non al sole diretto, con poca acqua e molta pazienza: fiorisce quando vuole lei, e non sempre quando hai ospiti a cena.</p>\n</div>', css: '.foto{background:#c98fb0;height:100px}.riga p{margin:0;min-width:330px}', varianti: [{ larghezza: 420 }],
  racconto: '«La foto deve essere larga 120. Gliel\'ho scritto! Ma appena lo spazio è poco, la foto dimagrisce.»',
  codice: '.riga {\n  display: flex;\n  gap: 16px;\n}\n\n.foto {\n  width: 120px;\n}\n', ripara: [['  width: 120px;', '  width: 120px;\n  flex-shrink: 0;']],
  verifica({ q, box }) { const f = box(q('.foto')), p = box(q('.riga p')); return f.w < 119 ? `La foto è larga ${f.w}px, non 120.` : f.w > 121 ? 'La foto adesso è troppo larga.' : p.x < f.destra ? 'Il testo deve restare accanto alla foto.' : null; },
  d: ['Chi ha stretto la foto?', 'flex-shrink, che vale 1 se non lo scrivi', 'Il gap', 'Il testo, che ha un padding'],
  perche: 'Quando lo spazio non basta, gli item di un flex si stringono: <code>flex-shrink</code> vale 1. Con <code>flex-shrink: 0</code> la foto tiene la sua misura.',
  ai: ['C\'è una proprietà degli item che dice se possono stringersi.', 'Sulla foto: <code>flex-shrink: 0;</code>'] });

// ---------- 8 · Container ----------
const VISTE = { viste: ['Computer', 'Telefono'] };
versione(8, { titolo: 'Il telefono che scorre di lato', sez: '8.2', tipo: 'css', ...VISTE, varianti: [{ larghezza: 1100 }, { larghezza: 375 }], pagina: '<div class="container">Vasi fatti a mano, uno per uno, nel forno di Elio.</div>', css: 'body{margin:0}.container{background:#f0dfcf;padding:20px;box-sizing:border-box}',
  racconto: '«Sul computer è un gioiello: 800 pixel, al centro. Sul telefono la pagina scorre di lato e le parole restano fuori.»',
  codice: '.container {\n  width: 800px;\n  margin: 0 auto;\n}\n', ripara: [['  width', '  max-width']],
  verifica({ q, box, larghezza }) { const c = box(q('.container')); if (larghezza < 800) return c.w > larghezza + 1 ? `Il container è largo ${c.w}px, lo schermo ${larghezza}.` : c.w < larghezza - 40 ? 'Sul telefono deve usare tutta la larghezza.' : null; return Math.abs(c.w - 800) > 1 ? `Sul computer il container deve essere largo 800px, ora è ${c.w}.` : Math.abs(c.x - (larghezza - c.w) / 2) > 10 ? 'Sul computer deve restare al centro.' : null; },
  d: ['Che differenza c\'è tra width e max-width?', 'max-width è un limite: sotto quella misura il blocco si stringe', 'Nessuna, sono la stessa cosa', 'max-width vale solo per le immagini'],
  perche: 'Con <code>width: 800px</code> il blocco è largo 800 anche su uno schermo da 375. Con <code>max-width</code> è largo <strong>al massimo</strong> 800.',
  ai: ['800 deve essere un tetto, non una misura fissa.', 'Cambia <code>width</code> in <code>max-width</code>.'] });
versione(8, { titolo: 'Le card sottiletta', sez: '8.3', tipo: 'css', ...VISTE, varianti: [{ larghezza: 900 }, { larghezza: 375 }], pagina: '<div class="ripiano">\n  <div class="vaso">Anfora da giardino</div>\n  <div class="vaso">Ciotola smaltata</div>\n  <div class="vaso">Portafrutta alto</div>\n</div>', css: '*{box-sizing:border-box}.vaso{border:2px solid #b98a5e;padding:14px}',
  racconto: '«Tre vasi in fila sul computer, perfetto. Sul telefono sono ancora tre in fila, ma sottili come sottilette! Il wrap c\'è, perché non vanno a capo?»',
  codice: '.ripiano {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.vaso {\n  flex: 1 1 0;\n}\n', ripara: [['  flex: 1 1 0;', '  flex: 1 1 0;\n  min-width: 220px;']],
  verifica({ qq, box, larghezza }) { const v = qq('.vaso').map(box); if (larghezza > 600) return v.some((b) => Math.abs(b.y - v[0].y) > 2) ? 'Sul computer i tre vasi devono stare in fila.' : Math.abs(v[0].w - v[2].w) > 2 ? 'Sul computer devono essere larghi uguali.' : null; return v.some((b) => b.destra > larghezza) ? 'Un vaso esce dallo schermo.' : v.some((b) => b.w < 160) ? `Sul telefono un vaso è largo solo ${Math.min(...v.map((b) => b.w))}px.` : null; },
  d: ['Perché i vasi non vanno a capo?', 'Possono stringersi quasi a zero, quindi ci stanno sempre', 'Perché il gap è troppo piccolo', 'Perché flex-wrap non funziona sul telefono'],
  perche: 'Con una base di 0 tre vasi entrano in qualsiasi riga. La <code>min-width</code> dice «sotto questa misura no»: quando non ci stanno più, vanno a capo.',
  ai: ['Ogni vaso ha bisogno di una larghezza minima.', 'Prova <code>min-width: 220px;</code> su <code>.vaso</code>.'] });

// ---------- 9 · Media query ----------
versione(9, { titolo: 'Le parentesi scappate', sez: '9.2', tipo: 'css', ...VISTE, varianti: [{ larghezza: 900 }, { larghezza: 375 }], pagina: '<h1 class="film">Stanotte al cinema</h1>',
  racconto: '«Sul computer il titolo deve essere grande, 48 pixel. La media query l\'ho scritta. Lei zitta, nessun errore, e il titolo piccolo.»',
  codice: '.film {\n  font-size: 24px;\n}\n\n@media min-width: 768px {\n  .film {\n    font-size: 48px;\n  }\n}\n', ripara: [['min-width: 768px', '(min-width: 768px)']],
  verifica({ q, stile, larghezza }) { const f = parseFloat(stile(q('.film')).fontSize), g = larghezza >= 768 ? 48 : 24; return f === g ? null : `A ${larghezza}px il titolo è grande ${f}px, dovrebbe essere ${g}.`; },
  d: ['Che cosa manca nella media query?', 'Le parentesi tonde attorno alla condizione', 'La parola screen, obbligatoria', 'Il punto e virgola dopo 768px'],
  perche: 'La condizione va tra parentesi: <code>@media (min-width: 768px)</code>. Senza, il browser ignora tutto il blocco e non avvisa.',
  ai: ['Confronta la prima riga del blocco con gli esempi del manuale.', '<code>@media (min-width: 768px) {</code>'] });
versione(9, { titolo: 'Il menu al contrario', sez: '9.7', tipo: 'css', ...VISTE, varianti: [{ larghezza: 900 }, { larghezza: 375 }], pagina: '<h1>Cinema Bruno</h1>\n<p class="menu">Film · Orari · Biglietti</p>',
  racconto: '«Il menu lungo deve vedersi solo sul computer. Invece compare sul telefono, dove non ci sta, e sul computer sparisce.»',
  codice: '.menu {\n  display: none;\n}\n\n@media (max-width: 768px) {\n  .menu {\n    display: block;\n  }\n}\n', ripara: [['max-width', 'min-width']],
  verifica({ q, stile, larghezza }) { const v = stile(q('.menu')).display !== 'none'; return larghezza >= 768 ? (v ? null : 'Sul computer il menu non si vede.') : v ? 'Sul telefono il menu si vede ancora.' : null; },
  d: ['Quando si accende (max-width: 768px)?', 'Da 768px in giù', 'Da 768px in su', 'Solo a 768px esatti'],
  perche: '<code>max-width</code> vuol dire «al massimo»: si accende sugli schermi <strong>piccoli</strong>. Per «da 768 in su» serve <code>min-width</code>, che è anche la scelta mobile first.',
  ai: ['Leggi la condizione a voce alta: «larghezza massima 768».', 'Serve «larghezza minima».'] });

// ---------- 10 · Grid ----------
versione(10, { titolo: 'Una lettera sola', sez: '10.4', tipo: 'css', pagina: '<div class="griglia">\n  <div>Lunedì</div>\n  <div>Martedì</div>\n  <div>Mercoledì</div>\n</div>', css: '.griglia div{background:#dfe9d4;padding:14px}',
  racconto: '«Tre giorni, tre colonne. Il display: grid c\'è. Eppure sono uno sotto l\'altro, come una lista della spesa.»',
  codice: '.griglia {\n  display: grid;\n  grid-template-column: 1fr 1fr 1fr;\n  gap: 12px;\n}\n', ripara: [['template-column:', 'template-columns:']],
  verifica({ qq, box }) { const g = qq('.griglia div').map(box); return g.some((b) => Math.abs(b.y - g[0].y) > 2) ? 'I tre giorni non sono ancora sulla stessa riga.' : Math.abs(g[0].w - g[2].w) > 2 ? 'Le colonne devono essere larghe uguali.' : g[1].x - g[0].destra < 11 ? 'Il gap di 12px deve restare.' : null; },
  d: ['Come si accorge il browser di una proprietà che non esiste?', 'Non dice niente: la ignora', 'Mostra un errore rosso nella pagina', 'La corregge da solo'],
  perche: 'La proprietà si chiama <code>grid-template-columns</code>, con la <strong>s</strong>. Quella senza non esiste, e il browser la salta. Nell\'inspector è barrata, con il triangolo giallo.',
  ai: ['Il browser sta ignorando una riga: quale?', 'Controlla la fine di <code>grid-template-column</code>.'] });
versione(10, { titolo: 'Cinquanta e cinquanta fa troppo', sez: '10.4', tipo: 'css', pagina: '<div class="griglia">\n  <div>Pane</div>\n  <div>Dolci</div>\n</div>', css: '.griglia{background:#eee;width:400px}.griglia div{background:#f0c36a;padding:14px}',
  racconto: '«Due colonne, metà e metà: 50 e 50. Più semplice di così! Ma la seconda esce dal bordo. Ho sbagliato le divisioni?»',
  codice: '.griglia {\n  display: grid;\n  grid-template-columns: 50% 50%;\n  gap: 24px;\n}\n', ripara: [['50% 50%', '1fr 1fr']],
  verifica({ q, qq, box }) { const g = box(q('.griglia')), [a, b] = qq('.griglia div').map(box); return b.x - a.destra < 23 ? 'Tra le due colonne devono restare 24px.' : b.destra > g.destra + 1 ? `La seconda colonna sporge di ${Math.round(b.destra - g.destra)}px.` : Math.abs(a.w - b.w) > 2 || b.destra < g.destra - 2 ? 'Le colonne devono essere uguali e riempire la griglia.' : null; },
  d: ['Perché la seconda colonna sporge?', 'Le percentuali non tengono conto del gap', '50% è più di metà', 'Manca display: flex'],
  perche: '50% + 50% è già tutta la larghezza, e il <code>gap</code> si aggiunge. <code>fr</code> divide lo spazio che <strong>avanza</strong> dopo aver tolto il gap.',
  ai: ['Somma: 50% + 24px + 50%.', 'Usa l\'unità <code>fr</code>.'] });

// ---------- 11 · Aree ----------
versione(11, { titolo: 'Il nome tra virgolette', sez: '11.2', tipo: 'css', pagina: '<div class="museo">\n  <div class="sala">Sala</div>\n  <div class="guida">Guida</div>\n</div>', css: '.museo div{background:#d9d2e9;padding:14px}',
  racconto: '«La guida deve stare a sinistra e la sala a destra. Ho disegnato la mappa e ho dato i nomi. Ma sono finite in posti strani.»',
  codice: '.museo {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: "guida sala";\n  gap: 12px;\n}\n\n.guida {\n  grid-area: "guida";\n}\n\n.sala {\n  grid-area: "sala";\n}\n', ripara: [['grid-area: "guida"', 'grid-area: guida'], ['grid-area: "sala"', 'grid-area: sala']],
  verifica({ q, box, stile }) { const g = box(q('.guida')), s = box(q('.sala')); if (stile(q('.museo')).gridTemplateAreas === 'none') return 'La mappa <code>grid-template-areas</code> deve restare.'; return g.x < s.x && Math.abs(g.y - s.y) < 2 && Math.abs(g.w - 120) < 2 ? null : 'La guida deve stare a sinistra, larga 120px, e la sala a destra sulla stessa riga.'; },
  d: ['Dove vanno le virgolette?', 'Solo nella mappa, non in grid-area', 'Solo in grid-area', 'In tutti e due i posti'],
  perche: 'Nella mappa ogni riga è un testo tra virgolette. In <code>grid-area</code> invece c\'è un <strong>nome</strong>, e i nomi si scrivono senza virgolette.',
  ai: ['Le righe <code>grid-area</code> vengono scartate.', '<code>grid-area: guida;</code>'] });
versione(11, { titolo: 'Il buco nella parete', sez: '11.4', tipo: 'css', pagina: '<div class="parete">\n  <div class="quadro">Ritratto</div>\n  <div class="banner">Mostra dell\'anno</div>\n  <div class="quadro">Paesaggio</div>\n  <div class="quadro">Natura morta</div>\n  <div class="quadro">Autoritratto</div>\n</div>', css: '.quadro{background:#cfdbe8;padding:14px}.banner{background:#e0a83a;padding:14px}',
  racconto: '«Accanto al ritratto c\'è un buco. Il banner si prende tutta la riga, ed è giusto, ma i quadri devono stare due a due senza vuoti. L\'HTML non si può toccare.»',
  codice: '.parete {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\n.banner {\n  grid-column: 1 / -1;\n}\n', ripara: [['  grid-column: 1 / -1;', '  grid-column: 1 / -1;\n  order: -1;']],
  verifica({ q, qq, box }) { const g = box(q('.parete')), b = box(q('.banner')), k = qq('.quadro').map(box); if (b.w < g.w - 2) return 'Il banner deve restare largo quanto la parete.'; const righe = {}; for (const x of k) righe[Math.round(x.y)] = (righe[Math.round(x.y)] || 0) + 1; return Object.values(righe).every((n) => n === 2) ? null : 'C\'è ancora un posto vuoto accanto a un quadro.'; },
  d: ['Da dove viene il buco?', 'Il banner non ci sta accanto al ritratto, e scende alla riga dopo', 'Il gap è troppo grande', 'Manca un quadro nell\'HTML'],
  perche: 'La griglia riempie le celle in ordine: ritratto, poi il banner che vuole una riga intera. Con <code>order: -1</code> il banner passa davanti a tutti e i quadri tornano a coppie.',
  ai: ['Il banner dovrebbe venire prima di tutti.', 'C\'è una proprietà che cambia l\'ordine senza toccare l\'HTML: <code>order</code>.'] });

// ---------- 12 · Bootstrap ----------
const BOOT_EXTRA = MINI_BOOTSTRAP + '.d-none{display:none}.btn{display:inline-block;background:#6f42c1;color:#fff;padding:8px 14px;border-radius:6px}@media(min-width:768px){.d-md-none{display:none}.d-md-block{display:block}.d-md-inline-block{display:inline-block}}';
versione(12, { titolo: 'Il pulsante solo per il telefono', sez: '12.5', tipo: 'html', css: BOOT_EXTRA, ...VISTE, varianti: [{ larghezza: 900 }, { larghezza: 375 }],
  racconto: '«Il pulsante Chiama ha senso solo sul telefono. Sul computer lo volevo nascosto, e invece è lì. La classe l\'ho copiata da un sito!»',
  codice: '<div class="container">\n  <h1>Dischi Zeno</h1>\n  <a class="btn md:d-none">Chiama</a>\n</div>\n', ripara: [['md:d-none', 'd-md-none']],
  verifica({ q, box, larghezza }) { const b = q('.btn'); if (!b) return 'Il pulsante deve restare nella pagina.'; const v = box(b).w > 0; return larghezza >= 768 ? (v ? 'Sul computer il pulsante si vede ancora.' : null) : v ? null : 'Sul telefono il pulsante deve vedersi.'; },
  d: ['Dove si scrive il breakpoint nelle classi di Bootstrap?', 'In mezzo: d-md-none', 'Davanti con i due punti: md:d-none', 'In fondo: d-none-md'],
  perche: '<code>md:</code> davanti è la scrittura di <strong>Tailwind</strong>. In Bootstrap il breakpoint sta in mezzo: <code>d-md-none</code>, cioè «nascosto da md in su».',
  ai: ['Quella è la grammatica di un altro framework.', 'La classe è <code>d-md-none</code>.'] });
versione(12, { titolo: 'Colonne senza riga', sez: '12.3', tipo: 'html', css: BOOT_EXTRA,
  racconto: '«Due dischi, sei dodicesimi l\'uno. Sei più sei dodici, i conti tornano! E allora perché stanno uno sopra l\'altro?»',
  codice: '<div class="container">\n  <div class="col-6"><div class="card">Kind of Blue</div></div>\n  <div class="col-6"><div class="card">Time Out</div></div>\n</div>\n', ripara: [['<div class="container">\n', '<div class="container">\n  <div class="row">\n'], ['Time Out</div></div>\n', 'Time Out</div></div>\n  </div>\n']],
  varianti: [{ larghezza: 700 }], verifica({ q, qq, box }) { const c = qq('.card').map(box); return c.length !== 2 ? 'I dischi devono restare due.' : Math.abs(c[0].y - c[1].y) > 2 ? 'I due dischi sono ancora uno sopra l\'altro.' : !q('.container > .row > .col-6') ? 'L\'ordine giusto è <code>container</code>, <code>row</code>, <code>col</code>.' : null; },
  d: ['Che cosa manca tra container e col?', 'Una row, che mette in fila le colonne', 'Un col-12', 'Il breakpoint md'],
  perche: 'È la <code>row</code> che ha <code>display: flex</code>. Senza, le colonne sono blocchi normali: larghe metà, ma una sotto l\'altra.',
  ai: ['L\'ordine è container, poi… poi col.', 'Racchiudi le due colonne in <code>&lt;div class="row"&gt;</code>.'] });

// ---------- 13 · AI ----------
versione(13, { titolo: 'La foto bugiarda', sez: '13.1', file: 'esempi.txt', simula: CASI.find((c) => c.id === 'gatto-nero').simula,
  racconto: '«Ho aggiunto tante foto, di tutti i colori! E adesso la porticina fa confusione. Mio nipote mi ha aiutato con le etichette. Ha cinque anni.»',
  codice: '# pelo, muso -> etichetta\nbianco, corto -> gatto\nnero, corto -> cane\nnero, corto -> gatto\nbianco, lungo -> cane\nnero, lungo -> cane\n', ripara: [['nero, corto -> cane', 'nero, corto -> gatto']],
  d: ['Che cosa succede se un esempio ha l\'etichetta sbagliata?', 'Il modello impara anche l\'errore', 'Il modello se ne accorge e lo corregge', 'Niente, basta che gli esempi siano tanti'],
  perche: 'Un modello impara da quello che gli dai: con un\'etichetta sbagliata impara una cosa sbagliata. Prima di aggiungere dati conviene controllarli.',
  ai: ['Due righe dicono cose opposte sullo stesso animale.', 'Con il muso corto è un gatto: correggi l\'etichetta.'] });
versione(13, { titolo: 'Numero o categoria?', sez: '13.2', file: 'problemi.txt',
  racconto: '«Voglio far fare altri tre lavori alla macchina. Il tecnico mi chiede: regressione o classificazione? Ho messo crocette a caso.»',
  codice: '# problema -> tipo\nquanti chili pesa il gatto -> classificazione\nla mail è spam oppure no -> regressione\nquanto costerà la casa -> classificazione\n',
  ripara: [['gatto -> classificazione', 'gatto -> regressione'], ['no -> regressione', 'no -> classificazione'], ['casa -> classificazione', 'casa -> regressione']],
  simula: abbina({ 'quanti chili pesa il gatto': 'regressione', 'la mail è spam oppure no': 'classificazione', 'quanto costerà la casa': 'regressione' }, ['regressione', 'classificazione'], 'Problema per problema:'),
  d: ['Quando si parla di regressione?', 'Quando si prevede un numero', 'Quando si sceglie tra categorie', 'Quando il modello peggiora'],
  perche: 'Se la risposta è un <strong>numero</strong> (peso, prezzo) è regressione. Se è una <strong>categoria</strong> (spam o no, gatto o cane) è classificazione.',
  ai: ['Chiediti: la risposta è un numero o un\'etichetta?', 'Peso e prezzo sono numeri.'] });

// ---------- 14 · Prompt ----------
versione(14, { titolo: 'Dieci cose in una volta', sez: '14.7', file: 'prompt.txt', aCapo: true,
  racconto: '«Ho chiesto all\'AI di sistemare il sito. Adesso non si apre più il menu, e non so quale delle modifiche l\'ha rotto. Come ricomincio?»',
  codice: 'Cambia il colore del titolo in blu.\nSposta il menu a destra.\nAggiungi una galleria di foto.\nRendi la pagina responsive.\n', ripara: [[/^[\s\S]*$/, 'Cambia il colore del titolo in blu notte. Non toccare altro.\n']],
  simula(t) { const n = t.split(/[.\n;]| e poi | e anche /i).map((x) => x.trim()).filter((x) => /^(e |poi )?(cambi|spost|aggiung|rend|metti|togli|cre|fai|modific|ingrand|allarg|sostitu|elimin|nascond|centra)/i.test(x)), messaggi = [{ tipo: 'domanda', testo: `Modifiche chieste: ${n.length}` }, ...n.map((x) => ({ tipo: n.length === 1 ? 'log' : 'errore', testo: '- ' + x }))];
    return { messaggi, problema: n.length > 1 ? 'Sono ancora più modifiche insieme: se qualcosa si rompe, non sai quale è stata.' : !n.length ? 'Serve una richiesta: comincia con un verbo (cambia, sposta, aggiungi…).' : t.trim().split(/\s+/).length < 5 ? 'Una sola, bene. Ora rendila precisa: che cosa, e come?' : null }; },
  d: ['Che cosa si fa dopo ogni modifica dell\'AI?', 'La si prova, e solo se funziona si passa alla successiva', 'Se ne chiede subito un\'altra', 'Ci si fida, se l\'AI sembra sicura'],
  perche: 'Una modifica alla volta: la chiedi, la leggi, la provi. Se funziona la salvi (con un commit) e vai avanti. Così sai sempre quale passo ha rotto qualcosa.',
  ai: ['Scegli una sola delle quattro modifiche.', 'Cancella tre righe. Puoi aggiungere «non toccare altro».'] });
versione(14, { titolo: 'Compito, azione, obiettivo', sez: '14.2', file: 'prompt.txt', aCapo: true,
  racconto: '«Per le cose brevi RACE è lungo. Mi hanno parlato di TAG: Task, Azione, Goal. Ma alla mia richiesta manca un pezzo, e il volantino che ha scritto è inutile.»',
  codice: 'Task: scrivere il volantino della lettura di sabato.\nAzione: scrivi tre frasi allegre.\n', ripara: [['allegre.\n', 'allegre.\nGoal: che i genitori portino i bambini in libreria sabato alle 10.\n']],
  simula(t) { const v = {}; for (const r of t.split('\n')) { const m = r.match(/^\s*(task|compito|azione|goal|obiettivo)\s*:\s*(.*)/i); if (m) v[{ compito: 'task', obiettivo: 'goal' }[m[1].toLowerCase()] || m[1].toLowerCase()] = m[2].trim().split(/\s+/).filter(Boolean).length; }
    const nomi = ['task', 'azione', 'goal'], no = nomi.filter((k) => !(v[k] >= 4)); return { messaggi: [{ tipo: 'domanda', testo: 'Schema TAG:' }, ...nomi.map((k) => ({ tipo: no.includes(k) ? 'errore' : 'log', testo: `${no.includes(k) ? '✗' : '✓'} ${k}` }))], problema: no.length ? `Manca, o dice troppo poco: ${no.join(', ')}. Servono almeno quattro parole.` : null }; },
  d: ['Nello schema TAG, che cosa indica la G?', 'Goal: l\'obiettivo, a che cosa deve servire', 'Grafica: i colori da usare', 'Grammatica: lo stile delle frasi'],
  perche: 'Senza l\'obiettivo l\'AI scriveva frasi allegre qualunque. Il <strong>Goal</strong> dice a che cosa serve il risultato, e cambia quello che conviene scrivere.',
  ai: ['Conta le lettere di TAG e le righe del prompt.', 'Aggiungi <code>Goal:</code> e scrivi che cosa deve succedere grazie al volantino.'] });

// ---------- 15 · Agenti e custom properties ----------
versione(15, { titolo: 'La variabile spogliata', sez: '15.4', tipo: 'css', pagina: '<div class="banner">Corso di cucina</div>', css: '.banner{padding:20px}',
  racconto: '«L\'agente ha messo i colori in alto, con un nome, come gli avevo chiesto. Poi però il banner è rimasto bianco.»',
  codice: ':root {\n  --giallo: #f1c40f;\n}\n\n.banner {\n  background-color: --giallo;\n}\n', ripara: [['background-color: --giallo', 'background-color: var(--giallo)']],
  verifica({ q, stile, codice }) { return stile(q('.banner')).backgroundColor !== 'rgb(241, 196, 15)' ? 'Il banner non è ancora giallo.' : !/var\(\s*--giallo\s*\)/.test(codice) ? 'È giallo, ma il colore è scritto due volte: usa quello in <code>:root</code>.' : null; },
  d: ['Come si usa una custom property?', 'Con var(--nome)', 'Scrivendo solo il suo nome', 'Con $nome'],
  perche: 'Una custom property si <strong>dichiara</strong> con i due trattini e si <strong>usa</strong> dentro <code>var()</code>. Così il colore è scritto in un posto solo.',
  ai: ['Il nome da solo non basta.', '<code>background-color: var(--giallo);</code>'] });
versione(15, { titolo: 'Quasi lo stesso blu', sez: '15.7', tipo: 'css', pagina: '<h1 class="titolo">Ricette</h1>\n<p class="piede">Da Pina, tutti i giorni</p>',
  racconto: '«Il blu della casa è uno solo. L\'agente giura di averlo usato ovunque. A me il piede sembra… diverso. Sono io?»',
  codice: ':root {\n  --blu-notte: #2c3e50;\n}\n\n.titolo {\n  color: var(--blu-notte);\n}\n\n.piede {\n  color: #2d3e50 !important;\n}\n', ripara: [['#2d3e50 !important', 'var(--blu-notte)']],
  verifica({ q, stile, codice }) { return stile(q('.piede')).color !== 'rgb(44, 62, 80)' ? 'Il piede non è ancora del blu della casa.' : /!important/.test(codice) ? 'Il colore è giusto, ma quell\'<code>!important</code> non serve a niente: toglilo.' : (codice.match(/#2c3e50/gi) || []).length > 1 ? 'Giusto, ma scritto a mano: la prossima volta può scappare un altro numero. Usa <code>var(--blu-notte)</code>.' : null; },
  d: ['Come si evitano i colori «quasi uguali»?', 'Usando sempre var(--nome) al posto del codice del colore', 'Aggiungendo !important', 'Scrivendo i colori in maiuscolo'],
  perche: '<code>#2d3e50</code> e <code>#2c3e50</code> differiscono di una cifra. È un difetto tipico del CSS scritto dall\'AI, insieme agli <code>!important</code>: con una custom property non può succedere.',
  ai: ['Confronta i due codici, cifra per cifra.', 'Usa <code>var(--blu-notte)</code> e togli <code>!important</code>.'] });
