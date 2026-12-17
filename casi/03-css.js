// Capitoli 4-12. 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.

// ---------- Capitolo 4 ----------
nuovoCaso({
  id: 'scatola-ingrassata', capitolo: 4, titolo: 'La scatola ingrassata', cliente: { nome: 'Berta', abito: '#5f7f4a', testa: '#a8693c' },
  sommario: 'Due scatole da 300 pixel non entrano in uno scaffale da 300 pixel.', argomenti: 'box model, padding, box-sizing',
  racconto: `<p>Berta vende ferramenta e misura tutto due volte.</p>
    <blockquote>«Scaffale: trecento. Scatole: trecento. L'ho scritto io, guardi. E invece sporgono! O il mio metro mente,
    o mente il browser.»</blockquote><p>Lo scaffale è quello marrone.</p>`,
  notizia: ['Valigia a norma, fermata al gate', '«Era della misura giusta», protesta il viaggiatore. «Poi ci ho aggiunto l\'imbottitura.»'],
  file: 'style.css', tipo: 'css', pagina: '<div class="scaffale">\n  <div class="scatola">Viti</div>\n  <div class="scatola">Bulloni</div>\n</div>',
  codice: `.scaffale {
  width: 300px;
  padding-top: 12px;
  background-color: #c9a876;
}

.scatola {
  width: 300px;
  padding: 24px;
  border: 4px solid #5d3d22;
  margin-bottom: 12px;
  background-color: #fbeccb;
}
`,
  ripara: [['.scatola {\n', '.scatola {\n  box-sizing: border-box;\n']],
  esamina({ q, box, stile }) { const s = q('.scatola'), c = stile(s); return `.scaffale  larghezza vera: ${box(q('.scaffale')).w}px\n.scatola   larghezza vera: ${box(s).w}px\n           width scritta:  300px\n           padding: ${c.paddingLeft} a sinistra, ${c.paddingRight} a destra\n           border:  ${c.borderLeftWidth} a sinistra, ${c.borderRightWidth} a destra\n           box-sizing: ${c.boxSizing}`; },
  verifica({ q, qq, box, stile }) {
    const s = box(q('.scaffale'));
    if (s.w !== 300) return `Lo scaffale ora è largo ${s.w}px. È inchiodato al muro: deve restare da 300.`;
    for (const e of qq('.scatola')) { const c = stile(e), b = box(e);
      if (parseFloat(c.paddingLeft) < 20 || parseFloat(c.paddingRight) < 20) return 'Così ci stanno, ma hai tolto l\'imbottitura: le viti si rovinano. Il padding deve restare.';
      if (parseFloat(c.borderLeftWidth) < 4) return 'Il bordo deve restare: è il legno della scatola.';
      if (b.w > 300.5 || b.destra > s.destra + .5) return `La scatola è larga ${b.w}px: sporge ancora.`;
      if (b.w < 296) return `La scatola ora è larga ${b.w}px: deve riempire lo scaffale.`; }
    return null;
  },
  sospettati: [
    ['boxsizing', 'Il box-sizing', 'Padding e bordo si aggiungono ai 300 pixel'],
    ['margin', 'Il margin', 'Spinge le scatole fuori dallo scaffale', 'elements', 'C\'è solo un <code>margin-bottom</code>: distanzia in verticale, non allarga niente.'],
    ['selettore', 'Il selettore', 'La regola non arriva alle scatole', 'elements', 'Bordo e padding ci sono: la regola <code>.scatola</code> arriva eccome.'],
    ['testo', 'Il contenuto', '«Bulloni» è troppo lungo', 'testimone', 'Anche la scatola delle viti, quattro lettere, sporge della stessa misura.']
  ],
  luoghi: {
    codice: '<p>Le misure di Berta. Somma tutto quello che c\'è da sinistra a destra in una scatola.</p>',
    elements: '<p>L\'inspector non legge il CSS: misura la pagina.</p>',
    testimone: ['Il garzone', 'Ha il metro in mano', '<blockquote>«Viti o bulloni è uguale, sporgono tutte e due di 56. Ho provato anche con una vuota: 56. Sempre 56.»</blockquote>'],
    commit: '<pre>* Aggiunge padding e bordo alle scatole   (oggi)\n* Scatole larghe 300px                    (ieri)</pre><p>Fino a ieri entravano.</p>'
  },
  proveValide: ['elements', 'codice', 'commit'], provaSbagliata: 'Il garzone conferma che sporgono, ma serve una prova che dica da dove vengono quei pixel in più.',
  domanda: ['Con box-sizing: content-box, quanto è largo un elemento con width 300, padding 24 e bordo 4?', '356 pixel: 300 + 24 + 24 + 4 + 4', '300 pixel: la width comprende tutto', '328 pixel: 300 + 24 + 4', 'Il conto non torna: padding e bordo ci sono sia a sinistra sia a destra.'],
  riparazione: 'Le scatole devono stare nello scaffale da 300, <strong>tenendo</strong> padding e bordo.',
  aiuti: ['La width, di solito, misura solo il contenuto.', 'C\'è una proprietà che fa comprendere alla width anche padding e bordo: <code>box-sizing</code>.', 'Nella regola <code>.scatola</code> scrivi <code>box-sizing: border-box;</code>.'],
  spiegazione: '<p>Non mentiva nessuno. Con il valore di partenza, <code>content-box</code>, <code>width</code> misura solo il <strong>contenuto</strong>: padding e bordo si aggiungono fuori. 300 + 48 + 8 fa 356.</p>',
  regola: 'Con <code>box-sizing: border-box</code> la width comprende padding e bordo. Per questo il reset con <code>*</code> sta in cima a ogni foglio di stile.',
  archivio: [{ cap: 4, ancora: '46-box-sizing-e-reset', nome: '4.6 Box-sizing e reset' }, { cap: 4, ancora: '45-il-box-model', nome: '4.5 Il box model' }, { cap: 4, ancora: '44-linspector-del-browser', nome: '4.4 L\'inspector' }, { cap: 4, ancora: '49-errori-comuni', nome: '4.9 Errori comuni' }],
  piste: [['Scheda Elements', 'Misura 356 e nomina il box-sizing: scagiona margin e selettore.'], ['style.css', 'Contiene tutti gli addendi.']],
  finale: 'Le scatole scivolano al loro posto con un clic. Berta ti regala un metro.'
});

// ---------- Capitolo 5 ----------
nuovoCaso({
  id: 'etichetta-in-fuga', capitolo: 5, titolo: 'L\'etichetta in fuga', cliente: { nome: 'Livia', abito: '#c98f4a', testa: '#1f1c22' },
  sommario: 'L\'etichetta «Nuovo» doveva stare sulla lampada. È scappata in cima alla pagina.', argomenti: 'position relative e absolute',
  racconto: `<p>Livia fa lampade, e ne ha appena finita una.</p>
    <blockquote>«Ho messo l'etichetta nell'angolo del prodotto. <code>top</code>, <code>right</code>, tutto giusto. E lei se
    ne va per conto suo, lassù, sopra il nome del negozio. La lampada non la guarda nemmeno.»</blockquote>`,
  notizia: ['Cartolina senza città', '«Terzo piano, a destra», c\'era scritto. Il postino: «Sì, ma di quale palazzo?»'],
  file: 'style.css', tipo: 'css', pagina: '<h1>Lampade Livia</h1>\n<p>Fatte a mano, una per una.</p>\n<article class="prodotto">\n  <span class="etichetta">Nuovo</span>\n  <h2>Lampada Luna</h2>\n  <p>Vetro soffiato, 80 €</p>\n</article>',
  codice: `.prodotto {
  width: 260px;
  padding: 16px;
  border: 2px solid #d8c7a0;
  background-color: #fff8e6;
}

.etichetta {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 2px 10px;
  background-color: #c0392b;
  color: white;
}
`,
  ripara: [['.prodotto {\n', '.prodotto {\n  position: relative;\n']],
  esamina({ q, box, stile }) { const e = q('.etichetta'), p = q('.prodotto'), a = e.offsetParent || document.body; return `.etichetta  position: ${stile(e).position}\n            distanza dall'alto della pagina: ${box(e).y}px\n            si aggancia a: <${a.tagName.toLowerCase()}${a.className ? ' class="' + a.className + '"' : ''}>\n.prodotto   position: ${stile(p).position}\n            distanza dall'alto della pagina: ${box(p).y}px`; },
  verifica({ q, box, stile }) {
    const e = box(q('.etichetta')), p = box(q('.prodotto'));
    if (stile(q('.etichetta')).position !== 'absolute') return 'L\'etichetta deve restare <code>absolute</code>, altrimenti occupa spazio e spinge giù il titolo.';
    if (e.y < p.y - 1 || e.fondo > p.fondo + 1) return 'L\'etichetta non è ancora sopra il prodotto.';
    if (Math.abs(p.destra - e.destra - 12) > 8 || Math.abs(e.y - p.y - 12) > 8) return 'Ci siamo quasi: l\'etichetta deve stare nell\'angolo in alto a destra del prodotto.';
    return null;
  },
  varianti: [{ larghezza: 560 }, { larghezza: 760 }],
  sospettati: [
    ['genitore', 'Il genitore distratto', 'Non ha detto all\'etichetta di agganciarsi a lui'],
    ['misure', 'Le misure', '<code>top</code> e <code>right</code> hanno valori sbagliati', 'elements', 'Sta a 10 pixel dall\'alto e 10 da destra, esatti. Ma da destra di <strong>chi</strong>?'],
    ['html', 'L\'HTML', 'L\'etichetta è scritta fuori dal prodotto', 'codice', 'In <code>index.html</code> lo <code>span</code> è dentro l\'<code>article</code>.'],
    ['zindex', 'Lo z-index', 'Qualcosa le passa davanti', 'elements', 'L\'etichetta si vede benissimo: non è coperta, è in un altro posto.']
  ],
  luoghi: {
    codice: '<p>Leggi le due regole, poi apri <code>index.html</code> qui sotto: chi contiene chi?</p>',
    elements: '<p>L\'inspector dice a chi si aggancia ogni elemento <code>absolute</code>.</p>',
    testimone: ['La commessa', 'Ha allargato la finestra', '<blockquote>«Se allargo la finestra, l\'etichetta corre verso destra. La lampada sta ferma. È come se l\'etichetta seguisse il bordo della pagina, non quello della lampada.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'testimone'], provaSbagliata: 'Serve una prova che dica a chi si aggancia l\'etichetta.',
  domanda: ['A chi si aggancia un elemento absolute?', 'Al primo antenato che ha una position diversa da static', 'Sempre al suo genitore diretto', 'Sempre all\'elemento che lo precede', 'Guarda l\'etichetta: il genitore diretto ce l\'ha, eppure non lo considera.'],
  riparazione: 'Riporta l\'etichetta nell\'angolo in alto a destra <strong>del prodotto</strong>, su schermi stretti e larghi.',
  aiuti: ['L\'etichetta cerca un antenato con una <code>position</code>. Non lo trova, e sale fino alla pagina.', 'Il prodotto deve diventare il riferimento, senza spostarsi.', 'In <code>.prodotto</code> scrivi <code>position: relative;</code>.'],
  spiegazione: '<p>Un elemento <code>absolute</code> risale la famiglia finché trova qualcuno con una <code>position</code> diversa da <code>static</code>. Qui non c\'era nessuno, quindi si è agganciato alla pagina intera.</p>',
  regola: '<code>absolute</code> sul figlio, <code>relative</code> sul contenitore che deve fare da riferimento.',
  archivio: [{ cap: 5, ancora: '56-position-static-relative-e-absolute', nome: '5.6 Position: static, relative e absolute' }, { cap: 5, ancora: '57-fixed-sticky-e-z-index', nome: '5.7 Fixed, sticky e z-index' }, { cap: 5, ancora: '510-errori-comuni', nome: '5.10 Errori comuni' }],
  piste: [['Scheda Elements', 'Mostra che l\'etichetta si aggancia al <code>body</code>.'], ['style.css', 'A <code>.prodotto</code> manca la position.']],
  finale: 'L\'etichetta torna a casa. Livia accende la lampada Luna e te la lascia in prova.'
});

// ---------- Capitolo 6 ----------
nuovoCaso({
  id: 'prezzo-grigio', capitolo: 6, titolo: 'Il prezzo grigio', cliente: { nome: 'Dario', abito: '#4a5f8f', testa: '#6b4a35' },
  sommario: 'La regola per il prezzo rosso c\'è, ma perde sempre.', argomenti: 'specificità, selettori combinati',
  racconto: `<p>Dario ha scritto la regola tre volte, per sicurezza. Poi ne ha cancellate due.</p>
    <blockquote>«Il prezzo in offerta deve essere rosso. Ho la classe, ho la regola, sta pure <em>dopo</em> l'altra.
    Il neretto lo prende, il rosso no. Metà ordine eseguito. Chi comanda, qui?»</blockquote>`,
  notizia: ['Il capitano batte dieci marinai', 'Riunione accesa sul molo: contavano i gradi, non quante volte si ripete l\'ordine.'],
  file: 'style.css', tipo: 'css', pagina: '<section id="offerte">\n  <h2>Offerte</h2>\n  <p>Zaino da montagna</p>\n  <p class="prezzo">39 €</p>\n</section>',
  codice: `#offerte p {
  color: #555555;
}

.prezzo {
  color: #c0392b;
  font-weight: bold;
}
`,
  ripara: [['.prezzo {', '#offerte .prezzo {']],
  esamina({ q, stile }) { const c = stile(q('.prezzo')); return `<p class="prezzo">\n  color: ${c.color}         <- vince  #offerte p\n  font-weight: ${c.fontWeight}\n\nRegole che lo riguardano:\n  #offerte p   color: #555555\n  .prezzo      color: #c0392b   (barrata)\n  .prezzo      font-weight: bold`; },
  verifica({ q, qq, stile, codice }) {
    if (/!\s*important/.test(codice)) return 'Con <code>!important</code> il colore cambia, ma la prossima regola che dovrà vincere ne avrà bisogno anche lei. C\'è un modo più pulito: un selettore più specifico.';
    if (stile(q('.prezzo')).color !== 'rgb(192, 57, 43)') return 'Il prezzo non è ancora rosso (<code>#c0392b</code>).';
    if (parseInt(stile(q('.prezzo')).fontWeight) < 600) return 'Il prezzo ha perso il neretto.';
    if (qq('#offerte p:not(.prezzo)').some((e) => stile(e).color !== 'rgb(85, 85, 85)')) return 'Il prezzo è rosso, ma ora anche lo zaino ha cambiato colore: deve restare grigio.';
    return null;
  },
  sospettati: [
    ['specificita', 'La specificità', 'L\'altra regola ha un selettore più forte'],
    ['ordine', 'L\'ordine', 'La regola del prezzo è scritta troppo presto', 'codice', 'La regola <code>.prezzo</code> è scritta <strong>dopo</strong>: a parità di forza avrebbe vinto lei.'],
    ['classe', 'La classe', 'Il nome nell\'HTML è scritto diverso', 'elements', 'Il neretto arriva, quindi la regola <code>.prezzo</code> trova il suo elemento.'],
    ['colore', 'Il codice colore', '<code>#c0392b</code> non è un colore valido', 'testimone', 'Il tipografo lo riconosce a occhio: è un rosso mattone, valido.']
  ],
  luoghi: {
    codice: '<p>Due regole, stesso elemento, stesso argomento. Confronta i selettori, non i colori.</p>',
    elements: '<p>Nel pannello degli stili una delle righe è barrata.</p>', commit: '<pre>* Testi delle offerte in grigio: "#offerte p"   (oggi)\n* Prezzi in rosso: ".prezzo"                    (lunedì)</pre><p>Fino a ieri i prezzi erano rossi.</p>',
    testimone: ['Il tipografo', 'Conosce i colori', '<blockquote>«<code>#c0392b</code>? Rosso mattone. Bello. Se lo avessero usato davvero, lo vedrei.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'commit'], provaSbagliata: 'Serve una prova che metta le due regole una di fronte all\'altra.',
  domanda: ['Tra #offerte p e .prezzo, chi vince?', '#offerte p, perché contiene un id', '.prezzo, perché è scritta dopo', '.prezzo, perché una classe è più precisa di un tag', 'Ricorda: prima si confrontano gli id, poi le classi, poi i tag. L\'ordine conta solo a parità.'],
  riparazione: 'Il prezzo deve essere rosso e in neretto, lo zaino deve restare grigio. Senza <code>!important</code>.',
  aiuti: ['La regola del prezzo ha bisogno di un selettore più forte.', 'Puoi combinare l\'id della sezione con la classe.', 'Scrivi <code>#offerte .prezzo { … }</code>.'],
  spiegazione: '<p><code>#offerte p</code> contiene un <strong>id</strong>; <code>.prezzo</code> solo una classe. L\'id vince sempre, anche se l\'altra regola è scritta dopo. Il neretto passava perché su quello non c\'era nessun rivale.</p>',
  regola: 'Le colonne non si sommano: prima gli id, poi le classi, poi i tag. L\'ordine nel file decide solo in caso di pareggio.',
  archivio: [{ cap: 6, ancora: '67-specificità-chi-vince', nome: '6.7 Specificità: chi vince?' }, { cap: 6, ancora: '68-le-regole-barrate-nellinspector', nome: '6.8 Le regole barrate' }, { cap: 6, ancora: '61-selettori-combinati', nome: '6.1 Selettori combinati' }],
  piste: [['Scheda Elements', 'La regola è barrata: esiste, ma perde.'], ['style.css', 'Un id contro una classe.']],
  finale: 'Trentanove euro, rosso mattone. Lo zaino è venduto prima di sera.'
});

// ---------- Capitolo 7 ----------
nuovoCaso({
  id: 'fila-indisciplinata', capitolo: 7, titolo: 'La fila indisciplinata', cliente: { nome: 'Rosa', abito: '#b5615a', testa: '#3b2a22' },
  sommario: 'Flexbox è acceso, ma le voci del menu restano una sotto l\'altra.', argomenti: 'Flexbox, container e item',
  racconto: `<p>Rosa organizza visite guidate: le file sono il suo mestiere.</p>
    <blockquote>«Ho scritto <code>display: flex</code> e anche <code>gap</code>. Le voci del menu dovevano mettersi in fila per
    una riga. Guardi: in colonna, come se non avessi detto niente.»</blockquote>`,
  notizia: ['Il caposquadra dà l\'ordine alla persona sbagliata', 'Dieci operai ricevono l\'ordine «mettetevi in fila». Ognuno si guarda intorno: era solo.'],
  file: 'style.css', tipo: 'css', pagina: '<ul class="menu">\n  <li class="voce">Visite</li>\n  <li class="voce">Orari</li>\n  <li class="voce">Biglietti</li>\n</ul>',
  codice: `.menu {
  list-style: none;
  padding: 10px;
  background-color: #e8dff5;
}

.voce {
  display: flex;
  gap: 20px;
  padding: 8px 12px;
  background-color: white;
}
`,
  ripara: [['.menu {\n', '.menu {\n  display: flex;\n  gap: 20px;\n'], ['  display: flex;\n  gap: 20px;\n  padding: 8px', '  padding: 8px']],
  esamina({ q, qq, stile, box }) { return `.menu   display: ${stile(q('.menu')).display}\n${qq('.voce').map((e) => `.voce   display: ${stile(e).display}   figli da mettere in fila: ${e.children.length}   distanza dall'alto: ${box(e).y}px`).join('\n')}`; },
  verifica({ qq, box }) {
    const v = qq('.voce').map(box);
    if (v.some((b) => Math.abs(b.y - v[0].y) > 1)) return 'Le voci sono ancora una sotto l\'altra.';
    if (v[1].x - v[0].destra < 8 || v[2].x - v[1].destra < 8) return 'Sono in fila, ma appiccicate: serve un po\' di spazio tra una voce e l\'altra.';
    return v[0].x < v[1].x ? null : 'L\'ordine è cambiato: prima Visite, poi Orari, poi Biglietti.';
  },
  sospettati: [
    ['figlio', 'L\'ordine al figlio', '<code>display: flex</code> è sull\'elemento sbagliato'],
    ['direzione', 'La direzione', 'C\'è un <code>flex-direction: column</code>', 'codice', 'Nel file <code>flex-direction</code> non c\'è: il valore di partenza è <code>row</code>.'],
    ['spazio', 'Lo spazio', 'La pagina è troppo stretta per tre voci', 'testimone', 'Sullo schermo largo della biglietteria, stessa colonna.'],
    ['lista', 'La lista', 'Gli elementi <code>li</code> non si possono mettere in fila', 'testimone', 'Il collega lo fa ogni giorno con le sue liste: basta dirlo a chi le contiene.']
  ],
  luoghi: {
    codice: '<p>Guarda a chi è stato dato l\'ordine di mettere in fila. Poi apri <code>index.html</code>.</p>',
    elements: '<p>Cerca il badge <code>flex</code>: su quale elemento compare?</p>',
    testimone: ['Il collega della biglietteria', 'Ha uno schermo enorme', '<blockquote>«Anche da me, che ho lo schermo lungo un metro: in colonna. Eppure anch\'io uso le liste, e in fila ci stanno benissimo. Io però parlo con la <em>lista</em>, non con le voci.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'testimone'], provaSbagliata: 'Serve una prova che dica chi ha ricevuto l\'ordine.',
  domanda: ['Chi mette in fila display: flex?', 'I figli diretti dell\'elemento su cui è scritto', 'L\'elemento su cui è scritto, insieme ai suoi fratelli', 'Tutti gli elementi dentro la pagina', 'Guarda le voci: l\'ordine ce l\'hanno, eppure tra loro non si allineano.'],
  riparazione: 'Le tre voci devono stare in fila orizzontale, con un po\' di spazio tra l\'una e l\'altra.',
  aiuti: ['Flex si scrive sul contenitore degli elementi da mettere in fila.', 'Il contenitore delle voci è <code>.menu</code>.', 'Sposta <code>display: flex;</code> e <code>gap: 20px;</code> da <code>.voce</code> a <code>.menu</code>.'],
  spiegazione: '<p>Ogni voce era diventata un contenitore flex… di una cosa sola: il proprio testo. L\'ordine andava dato alla lista, che contiene le voci.</p>',
  regola: '<code>display: flex</code> va sul <strong>genitore</strong> delle cose da mettere in fila.',
  citazione: 'Quando flexbox \'non funziona\' quasi sempre è uno di questi casi.',
  archivio: [{ cap: 7, ancora: '72-container-e-item', nome: '7.2 Container e item' }, { cap: 7, ancora: '73-gli-assi-e-flex-direction', nome: '7.3 Gli assi e flex-direction' }, { cap: 7, ancora: '79-errori-comuni', nome: '7.9 Errori comuni' }],
  piste: [['Il collega della biglietteria', 'Scagiona lo spazio e la lista.'], ['Scheda Elements', 'Il flex è sulle voci, non sul menu.']],
  finale: 'Visite, orari, biglietti: tutti in riga. Rosa fischia, e anche i turisti si allineano.'
});

// ---------- Capitolo 8 ----------
nuovoCaso({
  id: 'terzo-escluso', capitolo: 8, titolo: 'Il terzo escluso', cliente: { nome: 'Elio', abito: '#6f8f5f', testa: '#8a8a92', cappello: '#5d4a2a' },
  sommario: 'Tre vasi per ripiano, dice la regola. Ma il terzo va sempre a capo.', argomenti: 'card, gap, flex-basis, calc',
  racconto: `<p>Elio ha un vivaio e la pazienza che serve per averlo.</p>
    <blockquote>«Un terzo, un terzo e un terzo fanno uno. L'ho studiato. Allora perché il terzo vaso scende? Ieri erano
    attaccati e ci stavano. Oggi ho dato un po' d'aria tra l'uno e l'altro, e addio.»</blockquote>`,
  notizia: ['Panchina da tre, ma solo se vi stringete', 'Tre signori, ognuno largo un terzo. «Poi qualcuno ha voluto mettere le borse in mezzo.»'],
  file: 'style.css', tipo: 'css', css: '*{box-sizing:border-box}.vaso{background:#dfeeda;border:2px solid #6f8f5f;padding:18px;text-align:center}',
  pagina: '<div class="ripiano">\n  <div class="vaso">Basilico</div>\n  <div class="vaso">Salvia</div>\n  <div class="vaso">Timo</div>\n  <div class="vaso">Menta</div>\n  <div class="vaso">Rosmarino</div>\n  <div class="vaso">Origano</div>\n</div>',
  codice: `.ripiano {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.vaso {
  flex-basis: calc(100% / 3);
}
`,
  ripara: [['calc(100% / 3)', 'calc((100% - 48px) / 3)']],
  varianti: [{ larghezza: 720 }, { larghezza: 1060 }],
  esamina({ q, qq, box, larghezza }) { const r = box(q('.ripiano')).w, v = qq('.vaso').map(box); return `finestra: ${larghezza}px\n.ripiano  larghezza: ${r}px\n.vaso     larghezza: ${v[0].w}px\ngap       24px\n\nTre vasi e due spazi: ${v[0].w} × 3 + 24 × 2 = ${Math.round(v[0].w * 3 + 48)}px\nSpazio disponibile:   ${r}px`; },
  verifica({ q, qq, box }) {
    const r = box(q('.ripiano')), v = qq('.vaso').map(box), prima = v.filter((b) => Math.abs(b.y - v[0].y) < 2).length;
    if (prima !== 3) return `Nella prima fila ${prima === 1 ? 'c\'è 1 vaso' : `ci sono ${prima} vasi`}, ma devono essere 3.`;
    if (v[1].x - v[0].destra < 20) return 'Tre in fila, ma senza aria: il <code>gap</code> da 24px deve restare.';
    if (v[3].y - v[0].fondo < 20) return 'Anche tra una fila e l\'altra servono 24px.';
    if (Math.abs(v[2].destra - r.destra) > 3) return 'Tre in fila, ma la riga non è piena: avanza spazio a destra.';
    return Math.max(...v.map((b) => b.w)) - Math.min(...v.map((b) => b.w)) > 2 ? 'I vasi devono essere tutti larghi uguali.' : null;
  },
  sospettati: [
    ['gap', 'Il gap dimenticato', 'Nel conto dei tre terzi non c\'è lo spazio in mezzo'],
    ['wrap', 'Il flex-wrap', 'È lui che manda a capo i vasi', 'codice', 'È vero che manda a capo, ma solo chi non ci sta. Senza di lui i sei vasi finirebbero tutti schiacciati in una riga.'],
    ['reset', 'Il reset', 'Padding e bordo allargano i vasi', 'network', 'In <code>base.css</code> c\'è <code>box-sizing: border-box</code>: padding e bordo sono già compresi.'],
    ['schermo', 'Lo schermo', 'È troppo stretto per tre vasi', 'testimone', 'Anche sullo schermo più largo il terzo vaso scende.']
  ],
  luoghi: {
    codice: '<p>La regola dei tre terzi. Fai il conto di una riga, pezzo per pezzo, da sinistra a destra.</p>',
    elements: '<p>Misure prese dalla pagina:</p>', network: '<pre>index.html   200\nbase.css     200   * { box-sizing: border-box; } e i colori dei vasi\nstyle.css    200</pre>',
    testimone: ['La signora delle rose', 'Guarda il sito dal salotto', '<blockquote>«Ho lo schermo grande, quello di mio figlio. Due vasi sopra, uno spazio vuoto enorme, e gli altri sotto. Più è largo e più il buco è largo.»</blockquote>'],
    commit: '<pre>* Aggiunge gap: 24px al ripiano   (oggi)\n* Tre vasi per riga                (ieri)</pre>'
  },
  proveValide: ['elements', 'codice', 'commit'], provaSbagliata: 'Quella pista esclude qualcuno, ma non mostra perché il conto non torna.',
  domanda: ['Con tre vasi per riga, quanti spazi (gap) ci sono in mezzo?', 'Due', 'Tre', 'Uno', 'Disegnali: vaso, spazio, vaso, spazio, vaso.'],
  riparazione: 'Tre vasi uguali per riga, che riempiano il ripiano, <strong>con</strong> i 24 pixel di spazio. Su ogni schermo.',
  aiuti: ['Prima di dividere per tre, togli lo spazio occupato dai gap.', 'Due gap da 24 fanno 48 pixel.', 'Scrivi <code>flex-basis: calc((100% - 48px) / 3);</code>, con gli spazi attorno al meno.'],
  spiegazione: '<p>Tre terzi fanno già il 100%. Aggiungendo due spazi da 24px si supera la riga di 48, e <code>flex-wrap</code> manda a capo l\'ultimo.</p>',
  regola: 'La formula è <code>(100% - gap × (colonne - 1)) / colonne</code>. E dentro <code>calc()</code> gli spazi attorno a <code>+</code> e <code>-</code> sono obbligatori.',
  archivio: [{ cap: 8, ancora: '84-il-gap-e-la-formula', nome: '8.4 Il gap e la formula' }, { cap: 8, ancora: '83-incolonnare-le-card', nome: '8.3 Incolonnare le card' }, { cap: 8, ancora: '85-errori-comuni', nome: '8.5 Errori comuni' }],
  piste: [['I commit', 'Tutto è cominciato con il gap.'], ['Scheda Elements', 'La somma supera lo spazio di 48 pixel.']],
  finale: 'Basilico, salvia e timo sullo stesso ripiano. L\'ufficio adesso profuma di menta.'
});

// ---------- Capitolo 9 ----------
nuovoCaso({
  id: 'sala-in-colonna', capitolo: 9, titolo: 'La sala in colonna', cliente: { nome: 'Bruno', abito: '#2f5d62', testa: '#1f1c22' },
  sommario: 'La media query per gli schermi grandi c\'è, ma non cambia niente.', argomenti: 'media query, ordine delle regole',
  racconto: `<p>Bruno ha un cinema con tre sale, e un sito che ne mostra una sopra l'altra.</p>
    <blockquote>«Sul telefono in colonna, sul computer in riga. Ho scritto la media query, l'ho ricontrollata, i
    breakpoint sono quelli. Sul telefono va. Sul computer… pure in colonna.»</blockquote><p>Puoi cambiare schermo con i pulsanti.</p>`,
  notizia: ['L\'ultimo che parla ha sempre ragione', 'In assemblea approvano una bella eccezione. Poi qualcuno rilegge la regola generale, e si ricomincia da capo.'],
  file: 'style.css', tipo: 'css', css: '*{box-sizing:border-box}.sala{padding:20px;background:#dbe9ea;border:2px solid #2f5d62;flex:1 1 auto}',
  pagina: '<h1>Cinema Bruno</h1>\n<div class="sale">\n  <div class="sala">Sala Rossa</div>\n  <div class="sala">Sala Blu</div>\n  <div class="sala">Sala Oro</div>\n</div>',
  codice: `@media (min-width: 768px) {
  .sale {
    flex-direction: row;
  }
}

.sale {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
`,
  ripara: [[/^[\s\S]*$/, `.sale {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 768px) {
  .sale {
    flex-direction: row;
  }
}
`]],
  viste: ['Computer', 'Telefono'], varianti: [{ larghezza: 900 }, { larghezza: 375 }],
  esamina({ q, stile, larghezza }) { const d = stile(q('.sale')).flexDirection; return `finestra: ${larghezza}px\n@media (min-width: 768px): ${matchMedia('(min-width: 768px)').matches ? 'ACCESA' : 'spenta'}\n.sale  flex-direction: ${d}`; },
  verifica({ qq, box, larghezza }) {
    const v = qq('.sala').map(box), riga = Math.abs(v[0].y - v[2].y) < 2;
    if (larghezza >= 768) return riga ? null : 'Le sale sono ancora in colonna.';
    return riga ? 'Qui le sale devono stare una sotto l\'altra.' : null;
  },
  sospettati: [
    ['ordine', 'L\'ordine', 'La regola di base è scritta dopo, e si riprende tutto'],
    ['sintassi', 'La sintassi', 'La media query è scritta male e il browser la ignora', 'elements', 'Sul computer la media query risulta <strong>accesa</strong>: il browser l\'ha letta e capita.'],
    ['viewport', 'Il meta viewport', 'Manca, e le misure sono sbagliate', 'network', 'Nell\'<code>head</code> il meta viewport c\'è. E il problema è sul computer, dove non conta.'],
    ['breakpoint', 'Il breakpoint', '768 è troppo grande per questo schermo', 'elements', 'La finestra è da 900 pixel: più di 768.']
  ],
  luoghi: {
    codice: '<p>Leggilo come farebbe il browser: dall\'alto in basso, ricordando solo l\'ultima cosa detta su <code>flex-direction</code>.</p>',
    elements: '<p>Lo stato della media query sui due schermi:</p>',
    network: '<p>L\'inizio della pagina ricevuta:</p><pre>&lt;head&gt;\n  &lt;meta charset="UTF-8"&gt;\n  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;\n  &lt;link rel="stylesheet" href="style.css"&gt;\n&lt;/head&gt;</pre>',
    testimone: ['La maschera del cinema', 'Ha visto le modifiche', '<blockquote>«Bruno ha messo le regole per gli schermi grandi in cima, “così si vedono subito”. Poi sotto ha scritto quelle per tutti.»</blockquote>']
  },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La media query è accesa, d\'accordo. Ma allora chi annulla il suo effetto? Serve una prova dell\'ordine delle regole.',
  domanda: ['Due regole con lo stesso selettore .sale dicono cose diverse. Chi vince?', 'L\'ultima scritta nel file, media query o no', 'Sempre quella dentro la media query', 'Sempre la prima', 'Una media query accesa non è più forte: accende solo le sue regole, che poi gareggiano come le altre.'],
  riparazione: 'Sul computer le sale in riga, sul telefono in colonna.',
  aiuti: ['La media query funziona, ma viene sovrascritta.', 'Prima la regola che vale per tutti, poi le eccezioni.', 'Sposta tutto il blocco <code>@media</code> in fondo al file.'],
  spiegazione: '<p>La media query si accendeva, metteva le sale in riga, e subito dopo la regola di base le rimetteva in colonna. Stesso selettore, stessa forza: vince l\'ultima.</p>',
  regola: 'Prima lo stile di base, poi le media query. Con <code>min-width</code>, dal breakpoint più piccolo al più grande.',
  archivio: [{ cap: 9, ancora: '98-lordine-conta', nome: '9.8 L\'ordine conta' }, { cap: 9, ancora: '92-la-sintassi-di-una-media-query', nome: '9.2 La sintassi' }, { cap: 9, ancora: '93-il-meta-viewport', nome: '9.3 Il meta viewport' }, { cap: 9, ancora: '97-mobile-first-e-desktop-first', nome: '9.7 Mobile first' }],
  piste: [['Scheda Elements', 'La media query è accesa: sintassi e breakpoint sono innocenti.'], ['style.css', 'La base è scritta dopo.']],
  finale: 'Sala Rossa, Blu e Oro, fianco a fianco. Stasera danno un giallo, e hai il posto riservato.'
});

// ---------- Capitolo 10 ----------
nuovoCaso({
  id: 'banner-corto', capitolo: 10, titolo: 'Il banner troppo corto', cliente: { nome: 'Teo', abito: '#8f4a6a', testa: '#a8693c' },
  sommario: 'Doveva coprire tre colonne. Ne copre due.', argomenti: 'CSS Grid, linee, grid-column',
  racconto: `<p>Teo disegna insegne e ha contato sulle dita, due volte.</p>
    <blockquote>«La griglia ha tre colonne. Il banner va dalla prima alla terza: <code>1 / 3</code>. Uno, due, tre! E
    invece finisce prima, e mi lascia un buco in alto a destra.»</blockquote>`,
  notizia: ['Quattro pali per tre campate', 'Lite al cantiere della staccionata: uno contava gli spazi, l\'altro i pali.'],
  file: 'style.css', tipo: 'css', css: '.griglia>*{padding:16px;background:#f3dfe8;border:2px solid #8f4a6a;box-sizing:border-box}.griglia>.banner{background:#8f4a6a;color:#fff}',
  pagina: '<div class="griglia">\n  <div class="banner">Grande inaugurazione</div>\n  <div class="foto">Vetrina</div>\n  <div class="foto">Insegna</div>\n  <div class="foto">Neon</div>\n</div>',
  codice: `.griglia {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.banner {
  grid-column: 1 / 3;
}
`,
  ripara: [['1 / 3', '1 / 4']], varianti: [{ larghezza: 640 }],
  esamina({ q, qq, stile, box }) { const g = box(q('.griglia')), b = box(q('.banner')); return `.griglia  colonne: ${stile(q('.griglia')).gridTemplateColumns}\n          larghezza: ${g.w}px\n\nlinee:    1        2        3        4\n          |  col1  |  col2  |  col3  |\n\n.banner   grid-column: ${stile(q('.banner')).gridColumnStart} / ${stile(q('.banner')).gridColumnEnd}\n          larghezza: ${b.w}px`; },
  verifica({ q, qq, box, stile }) {
    const g = box(q('.griglia')), b = box(q('.banner')), f = qq('.foto').map(box);
    if (stile(q('.griglia')).gridTemplateColumns.split(' ').length !== 3) return 'La griglia deve restare di tre colonne.';
    if (Math.abs(b.w - g.w) > 2) return `Il banner è largo ${b.w}px, la griglia ${g.w}px.`;
    return f.every((x) => Math.abs(x.y - f[0].y) < 2) && f[0].y > b.y ? null : 'Le tre foto devono stare in fila sotto il banner.';
  },
  sospettati: [
    ['linee', 'Le linee', 'I numeri contano le linee, non le colonne'],
    ['nome', 'Il nome della proprietà', 'È <code>grid-template-column</code>, senza la s', 'codice', 'È scritto giusto: <code>grid-template-columns</code>. E infatti le colonne sono tre.'],
    ['gap', 'Il gap', 'Mangia lo spazio del banner', 'elements', 'Il gap è di 12 pixel. Al banner manca una colonna intera.'],
    ['nipote', 'La parentela', 'Il banner non è figlio diretto della griglia', 'codice', 'In <code>index.html</code> il banner è figlio diretto di <code>.griglia</code>, e infatti obbedisce.']
  ],
  luoghi: {
    codice: '<p>Il conto di Teo. Che cosa numerano, esattamente, quell\'1 e quel 3?</p>',
    elements: '<p>L\'inspector può disegnare le linee della griglia:</p>',
    testimone: ['Il muratore', 'Ha appena finito una staccionata', '<blockquote>«Tre campate? Quattro pali. Se mi dici “dal palo uno al palo tre”, io te ne copro due, di campate. Mica è colpa mia.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'testimone'], provaSbagliata: 'Serve una prova che dica che cosa contano i numeri di <code>grid-column</code>.',
  domanda: ['Quante linee verticali ha una griglia di tre colonne?', 'Quattro', 'Tre', 'Due', 'Conta anche i bordi: una linea prima della prima colonna, una dopo l\'ultima.'],
  riparazione: 'Il banner deve coprire tutta la larghezza, con le tre foto in fila sotto.',
  aiuti: ['<code>grid-column: inizio / fine</code> usa i numeri delle linee.', 'L\'ultima linea di una griglia di tre colonne è la numero 4.', 'Scrivi <code>grid-column: 1 / 4;</code> oppure <code>grid-column: span 3;</code>.'],
  spiegazione: '<p>I numeri di <code>grid-column</code> indicano le <strong>linee</strong>, cioè i bordi tra le colonne. Da 1 a 3 ci sono due colonne; per coprirne tre bisogna arrivare alla linea 4.</p>',
  regola: 'Tre colonne, quattro linee. In alternativa, <code>span 3</code> conta le colonne al posto tuo.',
  archivio: [{ cap: 10, ancora: '106-posizionare-gli-item', nome: '10.6 Posizionare gli item' }, { cap: 10, ancora: '103-anatomia-di-una-griglia', nome: '10.3 Anatomia di una griglia' }, { cap: 10, ancora: '107-errori-comuni', nome: '10.7 Errori comuni' }],
  piste: [['Scheda Elements', 'Tre colonne giuste: il nome della proprietà è innocente.'], ['style.css', '<code>1 / 3</code> sono due colonne.']],
  finale: 'Il banner arriva da un bordo all\'altro. Teo conta i pali della staccionata, e ride.'
});

// ---------- Capitolo 11 ----------
nuovoCaso({
  id: 'mappa-strappata', capitolo: 11, titolo: 'La mappa strappata', cliente: { nome: 'Irma', abito: '#4f7f95', testa: '#8a8a92' },
  sommario: 'Una parola di troppo nella mappa, e tutta la pagina crolla.', argomenti: 'grid-template-areas',
  racconto: `<p>Irma dirige il museo e ha disegnato la pagina come una piantina.</p>
    <blockquote>«Testata in alto, menu di lato, piè di pagina in fondo. Poi ho pensato: il piede può salire un po' sotto
    il contenuto, che c'è spazio. Ho aggiunto una riga alla mappa. <em>Tutta</em> la pagina si è scombinata, anche la testata,
    che non avevo toccato!»</blockquote>`,
  notizia: ['Catasto: respinto il terreno a forma di L', '«O è un rettangolo, o non è un lotto.» E con un lotto sbagliato si annulla l\'intera piantina.'],
  file: 'style.css', tipo: 'css', css: '.pagina>*{padding:14px;background:#dcebf2;border:2px solid #4f7f95}',
  pagina: '<div class="pagina">\n  <header class="testata">Museo</header>\n  <nav class="menu">Menu</nav>\n  <main class="contenuto">Le sale</main>\n  <footer class="piede">Contatti</footer>\n</div>',
  codice: `.pagina {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 10px;
  grid-template-areas:
    "testata testata"
    "menu contenuto"
    "menu piede"
    "piede piede";
}

.testata { grid-area: testata; }
.menu { grid-area: menu; }
.contenuto { grid-area: contenuto; }
.piede { grid-area: piede; }
`,
  ripara: [['    "menu piede"\n', '']], varianti: [{ larghezza: 600 }],
  esamina({ q, qq, stile, box }) { return `.pagina  grid-template-areas: ${stile(q('.pagina')).gridTemplateAreas}\n\n${qq('.pagina > *').map((e) => { const b = box(e); return `.${e.className.padEnd(10)} x ${b.x}  y ${b.y}  largo ${b.w}`; }).join('\n')}`; },
  verifica({ q, box, stile }) {
    if (stile(q('.pagina')).gridTemplateAreas === 'none') return 'La mappa è ancora scartata per intero: c\'è un\'area che non è un rettangolo, o una riga con un numero diverso di parole.';
    const [p, t, m, c, f] = ['.pagina', '.testata', '.menu', '.contenuto', '.piede'].map((s) => box(q(s)));
    if (Math.abs(t.w - p.w) > 2 || t.y > m.y) return 'La testata deve occupare tutta la riga in alto.';
    if (m.x >= c.x || Math.abs(m.y - c.y) > 2) return 'Menu a sinistra e contenuto a destra, sulla stessa riga.';
    return f.y >= c.fondo - 1 && (Math.abs(f.w - p.w) < 3 || Math.abs(f.w - c.w) < 3) ? null : 'Il piede deve stare sotto il contenuto.';
  },
  sospettati: [
    ['forma', 'L\'area a forma di L', 'Il piede non è un rettangolo, e la mappa viene scartata'],
    ['nomi', 'I nomi', 'Un nome nella mappa è diverso da quello in <code>grid-area</code>', 'codice', 'Testata, menu, contenuto, piede: i nomi combaciano tutti, lettera per lettera.'],
    ['html', 'L\'HTML', 'Gli elementi sono nell\'ordine sbagliato', 'commit', 'L\'HTML non è cambiato da una settimana, e fino a ieri la pagina era a posto.'],
    ['colonne', 'Le colonne', '<code>160px 1fr</code> non basta per quattro elementi', 'codice', 'Due colonne e due parole per riga: il conto è giusto.']
  ],
  luoghi: {
    codice: '<p>La mappa si legge come un disegno. Colora con gli occhi tutte le celle con lo stesso nome: che forma hanno?</p>',
    elements: '<p>Che cosa è rimasto della mappa, secondo il browser:</p>',
    commit: '<pre>* Il piede sale sotto il contenuto: una riga in più nella mappa   (oggi)\n* Mappa della pagina con grid-template-areas                     (ieri)\n* HTML della pagina                                              (una settimana fa)</pre>',
    testimone: ['Il geometra', 'Di piantine se ne intende', '<blockquote>«Una stanza a L la posso costruire. Ma su questa piantina no: qui ogni nome deve essere un rettangolo. Se anche uno solo non lo è, il disegno intero va nel cestino.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'testimone', 'commit'], provaSbagliata: 'Serve una prova sulla forma della mappa.',
  domanda: ['Se un\'area non è rettangolare, che cosa scarta il browser?', 'Tutta la proprietà grid-template-areas', 'Solo quell\'area', 'Solo la riga sbagliata', 'Guarda la testata: era giusta, eppure è crollata anche lei.'],
  riparazione: 'Testata in alto a tutta larghezza, menu a sinistra del contenuto, piede sotto. Con aree rettangolari.',
  aiuti: ['Le celle chiamate <code>piede</code> formano una L.', 'Puoi togliere una riga dalla mappa, oppure cambiare una parola.', 'Elimina la riga <code>"menu piede"</code>.'],
  spiegazione: '<p>Il nome <code>piede</code> occupava tre celle a forma di L. Le aree possono essere solo rettangoli: basta un errore e il browser scarta <strong>tutta</strong> la mappa, anche le parti giuste.</p>',
  regola: 'Ogni nome nella mappa deve formare un rettangolo, e ogni riga deve avere lo stesso numero di parole.',
  archivio: [{ cap: 11, ancora: '112-grid-template-areas-disegnare-la-pagina', nome: '11.2 grid-template-areas' }, { cap: 11, ancora: '111-le-linee-con-un-nome', nome: '11.1 Le linee con un nome' }, { cap: 11, ancora: '117-errori-comuni', nome: '11.7 Errori comuni' }],
  piste: [['I commit', 'L\'unica novità è una riga della mappa.'], ['style.css', 'Quella riga trasforma il piede in una L.']],
  finale: 'La piantina è di nuovo intera. Irma ti nomina «amico del museo», con tanto di tessera.'
});

// ---------- Capitolo 12 ----------
// Un ritaglio delle regole di Bootstrap (griglia e breakpoint md), riscritto qui perché il gioco funziona senza rete.
const MINI_BOOTSTRAP = `*{box-sizing:border-box}.container{width:100%;max-width:720px;margin:0 auto;padding:0 12px}.row{display:flex;flex-wrap:wrap;margin:0 -12px}.row>*{width:100%;max-width:100%;padding:0 12px;flex-shrink:0;margin-bottom:12px}
.col{flex:1 0 0}${[...Array(12)].map((_, i) => `.col-${i + 1}{flex:0 0 auto;width:${((i + 1) / 12) * 100}%}`).join('')}@media(min-width:768px){.col-md{flex:1 0 0}${[...Array(12)].map((_, i) => `.col-md-${i + 1}{flex:0 0 auto;width:${((i + 1) / 12) * 100}%}`).join('')}}.card{border:1px solid #b9a5d6;border-radius:6px;padding:18px;background:#f4effb}`;
nuovoCaso({
  id: 'quindici-dodicesimi', capitolo: 12, titolo: 'Quindici dodicesimi', cliente: { nome: 'Zeno', abito: '#8a6aa8', testa: '#3b2a22' },
  sommario: 'Con Bootstrap tre colonne dovevano stare in fila. Ne stanno due.', argomenti: 'Bootstrap, griglia a 12 colonne',
  racconto: `<p>Zeno ha un negozio di dischi e poca voglia di scrivere CSS.</p>
    <blockquote>«Mi hanno detto: usa Bootstrap, fa tutto lui. Ho messo tre colonne belle larghe. Sul telefono perfetto. Sul
    computer il terzo disco cade di sotto. Ma non faceva tutto lui?»</blockquote>`,
  notizia: ['La torta era da dodici fette', 'Tre invitati, cinque fette a testa. L\'ultimo è stato servito in un\'altra stanza.'],
  file: 'index.html', tipo: 'html', css: MINI_BOOTSTRAP,
  codice: `<div class="container">
  <div class="row">
    <div class="col-12 col-md-5"><div class="card">Blue Train</div></div>
    <div class="col-12 col-md-5"><div class="card">Kind of Blue</div></div>
    <div class="col-12 col-md-5"><div class="card">Time Out</div></div>
  </div>
</div>
`,
  ripara: [['col-md-5', 'col-md-4'], ['col-md-5', 'col-md-4'], ['col-md-5', 'col-md-4']],
  viste: ['Computer', 'Telefono'], varianti: [{ larghezza: 900 }, { larghezza: 375 }],
  esamina({ q, qq, box, larghezza }) { const r = box(q('.row')).w; return `finestra: ${larghezza}px\n${[...q('.row').children].map((e) => `${e.className.padEnd(16)} largo ${box(e).w}px = ${Math.round((box(e).w / r) * 12)} dodicesimi, y ${box(e).y}`).join('\n')}`; },
  verifica({ q, qq, box, larghezza }) {
    const c = qq('.card').map(box);
    if (c.length !== 3 || !q('.container > .row')) return 'Devono restare tre dischi, dentro <code>container</code> e <code>row</code>.';
    const riga = c.every((b) => Math.abs(b.y - c[0].y) < 2);
    if (larghezza < 768) return riga ? 'Qui i dischi devono stare uno sotto l\'altro.' : null;
    if (!riga) return 'Il terzo disco cade ancora nella riga sotto.';
    return Math.abs(c[2].destra - box(q('.row')).destra) > 20 || Math.abs(c[0].w - c[2].w) > 2 ? 'Sono in fila, ma non riempiono la riga in parti uguali.' : null;
  },
  sospettati: [
    ['somma', 'La somma', 'Cinque più cinque più cinque fa più di dodici'],
    ['link', 'Il link a Bootstrap', 'Il foglio di stile non è stato caricato', 'network', 'Nella scheda Network Bootstrap c\'è, status 200. E infatti due colonne su tre si allineano.'],
    ['classe', 'Il nome della classe', '<code>md:col-5</code> si scrive in un altro modo', 'codice', 'In Bootstrap il breakpoint sta in mezzo: <code>col-md-5</code>. È scritto giusto.'],
    ['row', 'La row', 'Manca il contenitore delle colonne', 'elements', 'La <code>row</code> c\'è, e contiene le tre colonne.']
  ],
  luoghi: {
    codice: '<p>Leggi i numeri nelle classi. Bootstrap divide ogni riga in un certo numero di parti…</p>',
    elements: '<p>Quanti dodicesimi occupa ogni colonna:</p>',
    network: '<pre>index.html      200\nbootstrap.css   200</pre><p class="piccolo">Nel gioco Bootstrap è un ritaglio delle sole regole che servono: griglia e breakpoint <code>md</code>.</p>',
    testimone: ['Il pasticcere', 'Taglia torte da una vita', '<blockquote>«Io la torta la taglio in dodici. Si divide bene per due, per tre, per quattro. Se tre persone ne vogliono cinque fette l\'una… be\', ci vuole un\'altra torta.»</blockquote>']
  },
  proveValide: ['codice', 'elements', 'testimone'], provaSbagliata: 'Serve una prova che parli di numeri.',
  domanda: ['Che cosa fa la row quando le colonne superano 12?', 'Manda a capo la colonna che non ci sta', 'Stringe tutte le colonne finché ci stanno', 'Nasconde la colonna in più', 'Guarda il terzo disco: non è sparito e non si è stretto.'],
  riparazione: 'Sul computer tre dischi in fila, larghi uguali, che riempiano la riga. Sul telefono uno sotto l\'altro.',
  aiuti: ['La somma dei numeri in una riga deve fare 12.', '12 diviso 3…', 'Scrivi <code>col-md-4</code> al posto di <code>col-md-5</code>, tre volte.'],
  spiegazione: '<p>Tre colonne da 5 fanno 15 dodicesimi. Due ci stanno (10), la terza no, e la <code>row</code> la manda a capo. Sul telefono tutto bene perché lì comanda <code>col-12</code>.</p>',
  regola: 'In una <code>row</code> i numeri devono sommare 12: due colonne da 6, tre da 4, quattro da 3.',
  archivio: [{ cap: 12, ancora: '123-la-griglia-a-12-colonne', nome: '12.3 La griglia a 12 colonne' }, { cap: 12, ancora: '124-i-breakpoint-le-colonne-che-cambiano', nome: '12.4 I breakpoint' }, { cap: 12, ancora: '1210-errori-comuni', nome: '12.10 Errori comuni' }],
  piste: [['Scheda Network', 'Bootstrap è arrivato: il link è innocente.'], ['index.html', '5 + 5 + 5 = 15.']],
  finale: 'Tre dischi in fila. Zeno ne mette su uno, e per una volta il cliente è il detective.'
});
