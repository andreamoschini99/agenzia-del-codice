// Capitoli 16-27 e 29 (il 28 è il caso di Ada). 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.

// ---------- Capitolo 16 ----------
nuovoCaso({
  id: 'biglietto-graffe', capitolo: 16, titolo: 'Il biglietto con le graffe', cliente: { nome: 'Olga', abito: '#b5615a', testa: '#e0c27a' },
  sommario: 'Gli invitati ricevono un biglietto pieno di dollari e parentesi.', argomenti: 'variabili, stringhe, template literal',
  racconto: `<p>Olga organizza cene, e ha spedito duecento inviti.</p>
    <blockquote>«Doveva esserci il nome di ciascuno. “Ciao Marta, ti aspettiamo alle 20:30.” Invece hanno ricevuto tutti la
    stessa cosa, con un dollaro e le graffe. Uno mi ha chiesto se si paga in dollari.»</blockquote><p>Ecco che cosa stampa il programma.</p>`,
  notizia: ['Lettera aperta al signor «Nome Cognome»', 'Il modulo è arrivato senza essere compilato. «Le buste erano quelle sbagliate», ammette la tipografia.'],
  file: 'biglietto.js', tipo: 'js', soloConsole: true, filePrima: 'invitati.js', prima: 'const nomeCliente = \'Marta\';\nconst orario = \'20:30\';\n',
  codice: `const biglietto = 'Ciao \${nomeCliente}, ti aspettiamo alle \${orario}!';
console.log(biglietto);
`,
  ripara: [[/'Ciao (.*)!'/, '`Ciao ${nomeCliente}, ti aspettiamo alle ${orario}!`']],
  varianti: [{ v: { n: 'Marta', o: '20:30' } }, { prima: 'const nomeCliente = \'Ivo\';\nconst orario = \'19:00\';\n', v: { n: 'Ivo', o: '19:00' } }],
  verifica({ righe, v }) {
    const r = righe.at(-1) || '';
    if (!righe.length) return 'In console non compare nessun biglietto.';
    if (r.includes('${')) return 'Il biglietto contiene ancora le graffe.';
    if (!r.includes(v.n) || !r.includes(v.o)) return `Nel biglietto dovrebbero esserci «${v.n}» e «${v.o}».`;
    return r === `Ciao ${v.n}, ti aspettiamo alle ${v.o}!` ? null : 'Nome e orario ci sono, ma il testo non è identico: controlla spazi e punteggiatura.';
  },
  sospettati: [
    ['apici', 'Gli apici', 'Sono quelli sbagliati, e le graffe restano testo'],
    ['variabile', 'La variabile', '<code>nomeCliente</code> non esiste', 'console', 'In console non c\'è nessun <code>ReferenceError</code>: JavaScript non l\'ha nemmeno cercata.'],
    ['maiuscole', 'Le maiuscole', 'Il nome è scritto diverso nei due file', 'codice', '<code>nomeCliente</code> è scritto uguale in tutti e due i file, maiuscola compresa.'],
    ['console', 'La console', 'Mostra il testo in modo strano', 'testimone', 'Il tipografo ha visto lo stesso testo anche sulla carta.']
  ],
  luoghi: { codice: '<p>Due righe. Guarda bene che segno c\'è all\'inizio e alla fine del testo.</p>', console: '<p>Nessun errore rosso. Per JavaScript è un testo come un altro.</p>',
    testimone: ['Il tipografo', 'Distingue i caratteri da lontano', '<blockquote>«Ho stampato quello che mi è arrivato, graffe comprese. Comunque quelli lì sono apici dritti. Sulla tastiera ce n\'è un altro tipo, inclinato: quello è un\'altra cosa.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La console mostra il sintomo, ma la causa è in un segno del codice.',
  domanda: ['Quando JavaScript sostituisce ${…} con un valore?', 'Solo dentro un testo tra backtick', 'In qualsiasi testo', 'Solo tra virgolette doppie', 'Se bastasse una stringa qualsiasi, il biglietto di Olga sarebbe giusto.'],
  riparazione: 'Ogni invitato deve leggere il <strong>suo</strong> nome e il suo orario.',
  aiuti: ['Le graffe con il dollaro funzionano solo con un tipo di virgolette.', 'Si chiamano backtick: ` (su Mac Opt + 9; su Windows Alt + 96 con il tastierino numerico).', 'Cambia il primo e l\'ultimo apice del testo con due backtick.'],
  spiegazione: '<p>Tra apici normali <code>${nomeCliente}</code> è solo testo: dollaro, graffa, lettere, graffa. Con i <strong>backtick</strong> il testo diventa un template literal, e JavaScript sostituisce ogni <code>${…}</code> con il suo valore.</p>',
  regola: 'Vedi <code>${…}</code> nel risultato? Guarda le virgolette: servono i backtick.',
  archivio: [{ cap: 16, ancora: '169-stringhe-concatenazione-e-template-literal', nome: '16.9 Stringhe e template literal' }, { cap: 16, ancora: '165-le-variabili-dichiarazione-inizializzazione-assegnazione', nome: '16.5 Le variabili' }, { cap: 16, ancora: '1613-errori-comuni', nome: '16.13 Errori comuni' }],
  piste: [['Console', 'Nessun errore: la variabile è innocente.'], ['biglietto.js', 'Apici dritti attorno a <code>${…}</code>.']],
  finale: 'Marta, Ivo e gli altri arrivano in orario. Anche tu hai un invito, con il tuo nome scritto giusto.'
});

// ---------- Capitolo 17 ----------
nuovoCaso({
  id: 'buttafuori-gentile', capitolo: 17, titolo: 'Il buttafuori troppo gentile', cliente: { nome: 'Max', abito: '#27324c', testa: '#1f1c22' },
  sommario: 'Al circolo entra chiunque, anche chi dice di non avere la tessera.', argomenti: 'if, confronto, assegnazione',
  racconto: `<p>Max gestisce il circolo degli scacchi, dove si entra solo con la tessera.</p>
    <blockquote>«All'ingresso c'è un programmino: chiede se hai la tessera. Ieri un tale ha risposto “no”, chiaro e tondo.
    E il programma: “Prego, entra.” Ha anche vinto tre partite.»</blockquote><p>Ecco la scena di ieri, registrata in console.</p>`,
  notizia: ['Doveva controllare i documenti, li distribuiva', 'Lo scandalo del custode: a ogni visitatore metteva in mano un pass valido, e poi lo controllava.'],
  file: 'ingresso.js', tipo: 'js', soloConsole: true,
  codice: `let tessera = prompt('Hai la tessera? Scrivi sì o no');

if (tessera = 'sì') {
  console.log('Prego, entra.');
} else {
  console.log('Mi dispiace, serve la tessera.');
}
`,
  ripara: [["tessera = 'sì')", "tessera === 'sì')"]],
  varianti: [{ risposte: ['no'], v: { r: 'no' } }, { risposte: ['sì'], v: { r: 'sì' } }, { risposte: ['forse'], v: { r: 'forse' } }],
  verifica({ righe, v }) {
    if (righe.length !== 1) return righe.length ? 'Il programma deve dare una risposta sola.' : 'Il programma non risponde più niente.';
    const entra = righe[0].includes('entra');
    if (v.r === 'sì') return entra ? null : 'Ora chi risponde «sì» resta fuori.';
    return entra ? `Chi risponde «${v.r}» entra lo stesso.` : null;
  },
  sospettati: [
    ['uguale', 'L\'uguale', 'Non confronta: assegna'],
    ['prompt', 'Il prompt', 'Restituisce sempre «sì»', 'console', 'La domanda e la risposta sono registrate: il prompt ha restituito «no».'],
    ['else', 'L\'else', 'È scritto nel posto sbagliato', 'codice', 'L\'<code>else</code> è al suo posto, subito dopo la graffa dell\'<code>if</code>.'],
    ['accento', 'L\'accento', '«si» e «sì» non sono uguali', 'testimone', 'È vero che sono diversi, ma il visitatore ha detto «no»: con l\'accento non c\'entra.']
  ],
  luoghi: { codice: '<p>Leggi la condizione a voce alta, segno per segno.</p>', console: '<p>La riga azzurra è la domanda con la risposta data.</p>',
    testimone: ['Il visitatore', 'Ha vinto tre partite', '<blockquote>«Io ho detto no! Sono una persona onesta. Anzi, dopo ho riprovato e ho scritto “banana”. Mi ha fatto entrare anche come banana.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La console mostra che entra, ma non perché. Serve una prova che il programma non sta nemmeno ascoltando la risposta.',
  domanda: ['Dopo la riga if (tessera = \'sì\'), quanto vale tessera?', '\'sì\', qualunque cosa abbia risposto l\'utente', 'La risposta dell\'utente', 'true', 'Un solo uguale mette il valore di destra nella variabile di sinistra.'],
  riparazione: 'Entra solo chi risponde «sì».',
  aiuti: ['Un solo <code>=</code> assegna un valore.', 'Per confrontare ne servono tre.', 'Scrivi <code>if (tessera === \'sì\')</code>.'],
  spiegazione: '<p>Con un solo uguale la condizione <strong>scrive</strong> «sì» dentro <code>tessera</code>. Una stringa non vuota è <em>truthy</em>, cioè vale come vero: quindi l\'<code>if</code> entra sempre.</p>',
  regola: '<code>=</code> assegna, <code>===</code> confronta. Se usi <code>const</code>, l\'errore si vede subito: <code>Assignment to constant variable.</code>',
  citazione: 'Molti di questi errori non danno nessun messaggio rosso',
  archivio: [{ cap: 17, ancora: '172-operatori-di-confronto', nome: '17.2 Operatori di confronto' }, { cap: 17, ancora: '176-valori-falsy', nome: '17.6 Valori falsy' }, { cap: 17, ancora: '173-i-dati-dallutente-prompt-e-alert', nome: '17.3 prompt e alert' }, { cap: 17, ancora: '1713-errori-comuni', nome: '17.13 Errori comuni' }],
  piste: [['Console', 'Il prompt ha restituito «no»: è innocente.'], ['ingresso.js', 'Un uguale solo.']],
  finale: 'Il visitatore torna, questa volta con la tessera. E vince di nuovo.'
});

// ---------- Capitolo 18 ----------
nuovoCaso({
  id: 'caffe-in-piu', capitolo: 18, titolo: 'Il caffè in più', cliente: { nome: 'Pia', abito: '#8a5a3c', testa: '#3b2a22' },
  sommario: 'Tre ordini, quattro caffè. Ogni giorno uno resta sul bancone.', argomenti: 'ciclo for, condizione, contatore',
  racconto: `<p>Pia ha comprato una macchina del caffè automatica. Ne è quasi contenta.</p>
    <blockquote>«Tre ordini, quattro tazze. Dieci ordini, undici tazze. Sempre una in più! La quarta la bevo io. Non dormo da
    martedì.»</blockquote>`,
  notizia: ['Gara di corsa: un giro di troppo', 'Dovevano farne dieci. «Abbiamo contato anche lo zero», spiega il giudice.'],
  file: 'macchina.js', tipo: 'js', soloConsole: true, filePrima: 'ordini.js', prima: 'const ordini = 3;\n',
  codice: `for (let i = 0; i <= ordini; i++) {
  console.log(\`Caffè servito (i vale \${i})\`);
}
`,
  ripara: [['i <= ordini', 'i < ordini']],
  varianti: [{ v: { n: 3 } }, { prima: 'const ordini = 10;\n', v: { n: 10 } }, { prima: 'const ordini = 1;\n', v: { n: 1 } }],
  verifica({ righe, v }) { return righe.length === v.n ? null : `Ordini: ${v.n}. Caffè serviti: ${righe.length}.`; },
  sospettati: [
    ['condizione', 'La condizione', 'Lascia passare un giro di troppo'],
    ['ordini', 'Il numero di ordini', 'Nel file c\'è scritto 4', 'codice', 'In <code>ordini.js</code> c\'è scritto 3.'],
    ['incremento', 'L\'incremento', '<code>i++</code> salta dei numeri', 'console', 'In console <code>i</code> vale 0, 1, 2, 3: cresce di uno alla volta.'],
    ['infinito', 'Il ciclo infinito', 'La macchina non si ferma mai', 'console', 'Si ferma, eccome. Solo un giro dopo.']
  ],
  luoghi: { codice: '<p>Tre pezzi tra le tonde: da dove parte, finché cosa, come avanza.</p>', console: '<p>Conta le righe, e guarda da che numero comincia <code>i</code>.</p>',
    testimone: ['Il cliente abituale', 'Tiene il conto', '<blockquote>«Con un ordine, due tazze. Con dieci, undici. Non raddoppia: ne aggiunge sempre una sola. È un vizio fisso.»</blockquote>'] },
  proveValide: ['codice', 'console'], provaSbagliata: 'Il cliente dice quanto sbaglia, ma non dove. Serve una prova che mostri i giri.',
  domanda: ['Partendo da 0, con i <= 3, quali valori prende i?', '0, 1, 2, 3: quattro giri', '1, 2, 3: tre giri', '0, 1, 2: tre giri', 'Fai la tabella dei giri: si comincia da 0, e 3 è ancora «minore o uguale» a 3.'],
  riparazione: 'Un caffè per ogni ordine, né uno in più né uno in meno.',
  aiuti: ['Scrivi su un foglio i valori di <code>i</code>, giro per giro.', 'Se parti da 0, l\'ultimo giro buono è quello prima di <code>ordini</code>.', 'Scrivi <code>i &lt; ordini</code>.'],
  spiegazione: '<p>Contando da 0 i giri sono 0, 1, 2 e… 3. Il <code>&lt;=</code> fa passare anche l\'ultimo, e i caffè diventano quattro.</p>',
  regola: 'Per fare <code>n</code> giri: da 0 con <code>&lt; n</code>, oppure da 1 con <code>&lt;= n</code>.',
  citazione: 'Scrivi la tabella dei giri e stampa il contatore dentro il corpo.',
  archivio: [{ cap: 18, ancora: '183-il-for-passo-per-passo-la-tabella-dei-giri', nome: '18.3 La tabella dei giri' }, { cap: 18, ancora: '182-il-ciclo-for-anatomia', nome: '18.2 Il ciclo for: anatomia' }, { cap: 18, ancora: '1812-errori-comuni', nome: '18.12 Errori comuni' }],
  piste: [['Console', 'Quattro righe, da 0 a 3: l\'incremento è innocente.'], ['macchina.js', '<code>&lt;=</code> con partenza da 0.']],
  finale: 'Tre ordini, tre caffè. Pia finalmente sbadiglia.'
});

// ---------- Capitolo 19 ----------
nuovoCaso({
  id: 'notte-zero-gradi', capitolo: 19, titolo: 'La notte a zero gradi', cliente: { nome: 'Nives', abito: '#5f8fa8', testa: '#f0e6d0', cappello: '#c8402f' },
  sommario: 'Il programma annuncia un record di temperatura che nessuno ha mai misurato.', argomenti: 'array, for, cercare il più grande',
  racconto: `<p>Nives gestisce il rifugio in cima alla collina, e ogni notte segna la temperatura.</p>
    <blockquote>«Questa settimana si è gelato sempre. Sempre! Chiedo al programma la notte più calda e mi dice: zero gradi. Ma
    zero io non l'ho mai scritto. Da dove l'ha tirato fuori?»</blockquote>`,
  notizia: ['Vince la gara chi non si era iscritto', 'Il premio va al giudice, seduto in poltrona dal primo minuto. «Nessuno mi ha superato», commenta.'],
  file: 'record.js', tipo: 'js', soloConsole: true, filePrima: 'temperature.js', prima: 'const temperature = [-7, -3, -12, -5];\n',
  codice: `let massima = 0;

for (let i = 0; i < temperature.length; i++) {
  if (temperature[i] > massima) {
    massima = temperature[i];
  }
}

console.log(\`La notte più calda: \${massima} gradi\`);
`,
  ripara: [['let massima = 0;', 'let massima = temperature[0];']],
  varianti: [{ v: { m: -3 } }, { prima: 'const temperature = [-20, -18, -31];\n', v: { m: -18 } }, { prima: 'const temperature = [4, 11, 2];\n', v: { m: 11 } }],
  verifica({ righe, v }) { const n = ((righe.at(-1) || '').match(/-?\d+/g) || []).map(Number); return !righe.length ? 'Il programma non stampa più niente.' : n.length === 1 && n[0] === v.m ? null : `La notte più calda è stata a ${v.m} gradi, ma il programma dice «${righe.at(-1).replace(/[<>&]/g, '')}».`; },
  sospettati: [
    ['campione', 'Il campione iniziale', 'Parte da uno zero che non è tra i dati'],
    ['dati', 'I dati', 'Nell\'array c\'è uno zero', 'codice', 'In <code>temperature.js</code> i numeri sono -7, -3, -12 e -5. Nessuno zero.'],
    ['giri', 'I giri', 'Il ciclo salta la notte più calda', 'codice', 'Da 0 a <code>i &lt; temperature.length</code>: li guarda tutti e quattro.'],
    ['segno', 'Il segno', 'Dovrebbe essere <code>&lt;</code>, non <code>&gt;</code>', 'testimone', 'Ad agosto, con temperature sopra lo zero, il programma rispondeva giusto: il confronto va bene.']
  ],
  luoghi: { codice: '<p>Fai la parte del computer: prima di guardare le temperature, quanto vale <code>massima</code>?</p>', console: '<p>Una riga sola, sicura di sé.</p>',
    testimone: ['Il pastore', 'Era qui anche d\'estate', '<blockquote>«Ad agosto diceva giusto: undici gradi, e undici erano. Si è messo a dare i numeri col gelo. Anzi, <em>il</em> numero: sempre zero.»</blockquote>'],
    commit: '<pre>* Programma del record: provato con le notti di agosto, funziona   (agosto)</pre><p>Nessuna modifica da allora. Sono cambiati solo i dati.</p>' },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'Serve una prova che dica con che cosa viene confrontata la prima temperatura.',
  domanda: ['Con quale valore conviene partire per cercare il più grande?', 'Con il primo elemento dell\'array', 'Con zero', 'Con la lunghezza dell\'array', 'Il valore di partenza gareggia anche lui: deve essere uno dei concorrenti.'],
  riparazione: 'Il programma deve trovare la notte più calda, d\'inverno e d\'estate.',
  aiuti: ['Nessuna temperatura sotto zero riesce a battere lo zero.', 'Il campione di partenza deve essere un dato vero.', 'Scrivi <code>let massima = temperature[0];</code>.'],
  spiegazione: '<p><code>massima</code> partiva da 0. Con le notti tutte sotto zero, nessuna lo superava: il «record» era un numero mai misurato. D\'estate l\'errore non si vedeva.</p>',
  regola: 'Quando cerchi il più grande o il più piccolo, parti dal <strong>primo elemento</strong>, non da zero.',
  archivio: [{ cap: 19, ancora: '198-un-if-dentro-il-for-filtrare-il-più-grande-cercare', nome: '19.8 Filtrare, il più grande, cercare' }, { cap: 19, ancora: '192-leggere-un-elemento-indice-e-length', nome: '19.2 Indice e length' }, { cap: 19, ancora: '1912-errori-comuni', nome: '19.12 Errori comuni' }],
  piste: [['Il pastore', 'D\'estate funzionava: il confronto è giusto.'], ['record.js', 'La gara comincia da zero.']],
  finale: 'Meno tre gradi: un record vero. Nives ti versa una cioccolata calda.'
});

// ---------- Capitolo 20 ----------
nuovoCaso({
  id: 'cassa-frettolosa', capitolo: 20, titolo: 'La cassa frettolosa', cliente: { nome: 'Carla', abito: '#4f9158', testa: '#a8693c' },
  sommario: 'La cassa fa pagare solo il primo articolo della spesa.', argomenti: 'funzioni, return, accumulatore',
  racconto: `<p>Carla, dell'alimentari, non sa se ridere o piangere.</p>
    <blockquote>«Ieri una signora ha preso pane, formaggio e una bottiglia di vino buono. Totale: due euro. Due! Il pane. Il
    resto gliel'ho regalato. Il quartiere si è già passato la voce.»</blockquote>`,
  notizia: ['Esce dal negozio al primo scaffale', 'Aveva una lista di dieci cose. «Ho trovato il latte e ho pensato: torno a casa.»'],
  file: 'cassa.js', tipo: 'js', soloConsole: true, filePrima: 'spesa.js', prima: 'const spesa = [2, 8, 14];\n',
  codice: `function calcolaTotale(prezzi) {
  let totale = 0;
  for (let i = 0; i < prezzi.length; i++) {
    totale += prezzi[i];
    return totale;
  }
}

console.log(\`Totale: \${calcolaTotale(spesa)} €\`);
`,
  ripara: [['    return totale;\n  }\n', '  }\n  return totale;\n']],
  varianti: [{ v: { t: 24 } }, { prima: 'const spesa = [5, 5, 1, 9];\n', v: { t: 20 } }, { prima: 'const spesa = [7];\n', v: { t: 7 } }],
  verifica({ righe, v }) {
    if (typeof calcolaTotale !== 'function') return 'La funzione <code>calcolaTotale</code> deve restare.';
    const r = calcolaTotale([1, 2, 3]);
    if (r === undefined) return 'La funzione non restituisce niente: il <code>return</code> serve ancora.';
    if (r !== 6) return `Con 1, 2 e 3 la funzione restituisce ${String(r).slice(0, 30)}, ma dovrebbe restituire 6.`;
    return righe.length === 1 && righe[0].includes(String(v.t)) ? null : `In console dovrebbe esserci una sola riga, con il totale ${v.t}.`;
  },
  sospettati: [
    ['return', 'Il return', 'Esce dalla funzione al primo giro'],
    ['accumulatore', 'L\'accumulatore', 'Riparte da zero a ogni giro', 'codice', '<code>let totale = 0</code> è prima del ciclo, al posto giusto.'],
    ['argomento', 'L\'argomento', 'Alla funzione arriva solo il primo prezzo', 'codice', 'In <code>spesa.js</code> i prezzi sono tre, e alla funzione arriva tutto l\'array.'],
    ['somma', 'La somma', '<code>+=</code> unisce testi invece di sommare', 'console', 'Se unisse testi uscirebbe <code>02814</code>. Invece esce 2, un numero.']
  ],
  luoghi: { codice: '<p>Segui il primo giro del ciclo, riga per riga. Arrivi al secondo?</p>', console: '<p>Il totale di una spesa da tre articoli:</p>',
    testimone: ['La signora del vino', 'Torna spesso', '<blockquote>«Ho fatto una prova: mettendo il vino per primo si paga solo il vino. Mettendo per primo il prezzemolo… non lo dica a Carla.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La console dice quanto sbaglia. Serve una prova che dica quando la funzione smette di contare.',
  domanda: ['Che cosa fa return?', 'Esce subito dalla funzione, anche a metà di un ciclo', 'Segna il valore, e la funzione continua', 'Esce dal ciclo, ma non dalla funzione', 'Se la funzione continuasse, anche gli altri prezzi verrebbero sommati.'],
  riparazione: 'La funzione deve sommare tutti i prezzi, qualunque sia la spesa.',
  aiuti: ['Il <code>return</code> deve arrivare a lavoro finito.', 'Il lavoro finisce dopo l\'ultimo giro, cioè dopo la graffa che chiude il <code>for</code>.', 'Sposta <code>return totale;</code> una riga più in basso, fuori dal ciclo ma dentro la funzione.'],
  spiegazione: '<p>Il <code>return</code> era dentro il <code>for</code>: al primo giro la funzione sommava un prezzo e se ne andava. Le graffe decidono tutto.</p>',
  regola: '<code>return</code> chiude la funzione. Se deve restituire il risultato di un ciclo, va <strong>dopo</strong> la graffa del ciclo.',
  archivio: [{ cap: 20, ancora: '208-funzioni-e-array', nome: '20.8 Funzioni e array' }, { cap: 20, ancora: '205-il-valore-di-ritorno-return', nome: '20.5 Il valore di ritorno' }, { cap: 20, ancora: '2012-errori-comuni', nome: '20.12 Errori comuni' }],
  piste: [['La signora del vino', 'Paga sempre e solo il primo articolo.'], ['cassa.js', 'Il <code>return</code> è dentro il ciclo.']],
  finale: 'Totale: ventiquattro euro. La signora sospira, Carla meno.'
});

// ---------- Capitolo 21 ----------
nuovoCaso({
  id: 'sconto-evaporato', capitolo: 21, titolo: 'Lo sconto evaporato', cliente: { nome: 'Fausto', abito: '#8f4a6a', testa: '#8a8a92' },
  sommario: 'Lo sconto viene calcolato, ma sullo scontrino non arriva mai.', argomenti: 'scope, let dentro un if',
  racconto: `<p>Fausto vende strumenti musicali, e tiene molto ai soci.</p>
    <blockquote>«Chi ha la tessera paga 15 invece di 20. Nel programma c'è scritto! Ho messo anche una spia, e la spia dice 15.
    Poi lo scontrino dice 20. Da qualche parte, tra una riga e l'altra, lo sconto evapora.»</blockquote>`,
  notizia: ['Due persone con lo stesso nome', 'Il premio va a Mario Rossi. Peccato che fosse l\'altro Mario Rossi, quello che usciva dalla stanza.'],
  file: 'scontrino.js', tipo: 'js', soloConsole: true, filePrima: 'cliente.js', prima: 'const haTessera = true;\n',
  codice: `let prezzo = 20;

if (haTessera) {
  let prezzo = 15;
  console.log(\`Spia: il prezzo è \${prezzo}\`);
}

console.log(\`Scontrino: \${prezzo} €\`);
`,
  ripara: [['  let prezzo = 15;', '  prezzo = 15;']],
  varianti: [{ v: { p: 15 } }, { prima: 'const haTessera = false;\n', v: { p: 20 } }],
  verifica({ righe, v }) { const r = righe.filter((x) => x.startsWith('Scontrino')); return r.length !== 1 ? 'In console deve esserci una riga che comincia con «Scontrino».' : (r[0].match(/\d+/g) || []).join() === String(v.p) ? null : `${v.p === 15 ? 'Con' : 'Senza'} la tessera lo scontrino dovrebbe dire ${v.p}, invece dice «${r[0].replace(/[<>&]/g, '')}».`; },
  sospettati: [
    ['gemella', 'La variabile gemella', 'Dentro le graffe ne nasce un\'altra, con lo stesso nome'],
    ['condizione', 'La condizione', 'L\'<code>if</code> non viene mai eseguito', 'console', 'La spia è dentro l\'<code>if</code>, e ha parlato.'],
    ['tessera', 'La tessera', 'Il cliente non è socio', 'codice', 'In <code>cliente.js</code>, <code>haTessera</code> è <code>true</code>.'],
    ['costante', 'La costante', '<code>prezzo</code> non si può cambiare', 'codice', 'È dichiarata con <code>let</code>: si può cambiare. E in console non ci sono errori.']
  ],
  luoghi: { codice: '<p>Conta quante volte compare la parola <code>let</code>. E guarda dove.</p>', console: '<p>Due righe, due prezzi.</p>',
    testimone: ['L\'anagrafe', 'Registra le nascite', '<blockquote>«Da noi risultano <em>due</em> “prezzo”. Uno nato alla riga 1, residente in tutto il file. L\'altro nato alla riga 4 e scomparso alla riga 6, quando si è chiusa la graffa.»</blockquote>'] },
  proveValide: ['codice', 'testimone', 'console'], provaSbagliata: 'Serve una prova che i «prezzo» siano due.',
  domanda: ['Dove vive una variabile dichiarata con let dentro un if?', 'Solo tra le graffe di quell\'if', 'In tutto il file', 'Dalla sua riga in poi, anche fuori dalle graffe', 'Se vivesse anche fuori, lo scontrino direbbe 15.'],
  riparazione: 'Con la tessera lo scontrino deve dire 15, senza deve dire 20.',
  aiuti: ['Dentro l\'<code>if</code> non serve una variabile nuova.', 'Basta cambiare il valore di quella che c\'è già.', 'Togli <code>let</code> dalla riga dentro l\'<code>if</code>.'],
  spiegazione: '<p><code>let</code> dentro le graffe crea una <strong>seconda</strong> variabile <code>prezzo</code>, che copre la prima e sparisce alla graffa chiusa. Quella di fuori è rimasta a 20.</p>',
  regola: '<code>let</code> si scrive una volta sola, alla nascita. Per cambiare il valore basta il nome.',
  archivio: [{ cap: 21, ancora: '215-il-block-scope-le-graffe-di-if-e-for', nome: '21.5 Il block scope' }, { cap: 21, ancora: '214-lo-stesso-nome-dentro-e-fuori', nome: '21.4 Lo stesso nome dentro e fuori' }, { cap: 17, ancora: '1711-lo-scope-dei-blocchi', nome: '17.11 Lo scope dei blocchi' }],
  piste: [['Console', 'La spia parla: la condizione è innocente.'], ['scontrino.js', 'Due <code>let</code> per lo stesso nome.']],
  finale: 'Quindici euro, scontrino compreso. Fausto ti suona qualcosa al pianoforte. Stonato, ma di cuore.'
});

// ---------- Capitolo 22 ----------
nuovoCaso({
  id: 'setaccio-bucato', capitolo: 22, titolo: 'Il setaccio bucato', cliente: { nome: 'Milo', abito: '#c8702f', testa: '#6b4a35', cappello: '#e8dcc0' },
  sommario: 'Il filtro dei prezzi bassi non trova niente, eppure ce ne sono tre.', argomenti: 'filter, callback, return',
  racconto: `<p>Milo fa il mercato, e conosce i suoi prezzi a memoria.</p>
    <blockquote>«Voglio i prezzi sotto i dieci euro. Li vedo: 4, 9, 6! Il programma li passa tutti al setaccio e mi dice che non
    ce n'è neanche uno. Senza un errore, senza una parola.»</blockquote>`,
  notizia: ['La giuria ha deciso, ma non lo dice', 'Ogni giurato ha valutato i candidati, poi è tornato a casa in silenzio. Promossi: nessuno.'],
  file: 'mercato.js', tipo: 'js', soloConsole: true, filePrima: 'prezzi.js', prima: 'const prezzi = [4, 15, 9, 6, 22];\n',
  codice: `const economici = prezzi.filter((prezzo) => {
  prezzo < 10;
});

console.log(\`Sotto i 10 euro: \${economici.length}\`);
console.log(economici);
`,
  ripara: [['  prezzo < 10;', '  return prezzo < 10;']],
  varianti: [{ v: { e: [4, 9, 6] } }, { prima: 'const prezzi = [30, 10, 1];\n', v: { e: [1] } }, { prima: 'const prezzi = [12, 50];\n', v: { e: [] } }],
  verifica({ righe, v }) {
    const n = Number((righe[0] || '').match(/(\d+)\s*$/)?.[1]);
    if (righe.length !== 2) return 'In console devono restare due righe: quanti sono, e quali sono.';
    return righe[1] === JSON.stringify(v.e) && n === v.e.length ? null : `I prezzi sotto i 10 euro dovrebbero essere ${v.e.length ? v.e.join(', ') : 'nessuno'}, invece il filtro ha tenuto: ${righe[1].replace(/[<>&[\]]/g, '') || 'niente'}.`;
  },
  sospettati: [
    ['return', 'Il return mancante', 'La callback ha le graffe, ma non risponde niente'],
    ['metodo', 'Il metodo', 'Serviva <code>find</code>, non <code>filter</code>', 'testimone', '<code>find</code> si ferma al primo. Milo li vuole tutti: <code>filter</code> è quello giusto.'],
    ['segno', 'Il segno', '<code>&lt; 10</code> dovrebbe essere <code>&gt; 10</code>', 'codice', 'Con il maggiore uscirebbero i prezzi alti. Qui non esce niente.'],
    ['dati', 'I dati', 'I prezzi sono stringhe', 'codice', 'In <code>prezzi.js</code> non ci sono apici: sono numeri.']
  ],
  luoghi: { codice: '<p>A ogni giro <code>filter</code> chiede alla callback: «lo tengo?». Che cosa gli risponde?</p>', console: '<p>Nessun errore, solo un array vuoto.</p>',
    testimone: ['Il doganiere', 'Filtra per mestiere', '<blockquote>«A me basta un cenno: sì, passa; no, non passa. “Filter” è il metodo giusto per tenerli tutti, i buoni. Ma se quello al controllo non mi risponde niente, per me è un no.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'L\'array vuoto è il sintomo. Serve una prova di quello che succede dentro la callback.',
  domanda: ['Che cosa restituisce una arrow function con le graffe e senza return?', 'undefined', 'Il risultato dell\'ultima riga', 'true', 'È la differenza tra la forma con le graffe e quella senza.'],
  riparazione: 'Il filtro deve tenere tutti i prezzi sotto i 10 euro, e solo quelli.',
  aiuti: ['Con le graffe il valore non esce da solo.', 'Puoi aggiungere una parola, oppure togliere le graffe.', 'Scrivi <code>return prezzo &lt; 10;</code>, oppure <code>prezzi.filter((prezzo) =&gt; prezzo &lt; 10)</code>.'],
  spiegazione: '<p>La callback faceva il confronto ma non lo <strong>restituiva</strong>. <code>filter</code> riceveva <code>undefined</code>, che vale come «no», e scartava tutto.</p>',
  regola: 'Graffe? Allora serve <code>return</code>. Senza graffe il valore esce da solo.',
  archivio: [{ cap: 22, ancora: '224-filter-solo-alcuni', nome: '22.4 filter: solo alcuni' }, { cap: 21, ancora: '218-il-return-implicito', nome: '21.8 Il return implicito' }, { cap: 22, ancora: '225-find-il-primo-che', nome: '22.5 find: il primo che…' }, { cap: 22, ancora: '229-errori-comuni', nome: '22.9 Errori comuni' }],
  piste: [['Il doganiere', '<code>filter</code> è giusto, ma chi non risponde vale «no».'], ['mercato.js', 'Graffe senza <code>return</code>.']],
  finale: 'Quattro, nove e sei euro. Milo ti incarta tre pesche: sotto i dieci.'
});

// ---------- Capitolo 23 ----------
nuovoCaso({
  id: 'insegna-impaziente', capitolo: 23, titolo: 'L\'insegna impaziente', cliente: { nome: 'Vera', abito: '#394561', testa: '#c8702f' },
  sommario: 'L\'insegna si accende da sola, e il pulsante non fa niente.', argomenti: 'DOM, addEventListener, funzioni',
  racconto: `<p>Vera ha un teatro, e un'insegna con le idee tutte sue.</p>
    <blockquote>«L'insegna si deve accendere quando premo il pulsante. Invece apro la pagina ed è già accesa. Premo: niente. È
    come se qualcuno l'avesse premuto prima di me.»</blockquote><p>Prova tu stesso, la pagina è vera.</p>`,
  notizia: ['Applaudono prima dello spettacolo', 'Il pubblico doveva farlo al segnale. Qualcuno, dando le istruzioni, si è messo ad applaudire.'],
  file: 'script.js', tipo: 'js', css: '#insegna{padding:18px;text-align:center;font-size:22px;font-weight:700;background:#333;color:#777;border-radius:6px;margin-bottom:12px}#insegna.accesa{background:#ffd257;color:#1b2733}button{font:inherit;padding:8px 16px}',
  pagina: '<p id="insegna">TEATRO VERA</p>\n<button id="pulsante">Accendi</button>',
  codice: `const insegna = document.getElementById('insegna');
const pulsante = document.getElementById('pulsante');

function accendiInsegna() {
  insegna.classList.add('accesa');
}

pulsante.addEventListener('click', accendiInsegna());
`,
  ripara: [["accendiInsegna());", "accendiInsegna);"]],
  esamina({ q }) { const prima = q('#insegna').outerHTML; return `Appena aperta la pagina, senza toccare niente:\n${prima}\n\nNell'HTML di partenza l'insegna non aveva nessuna classe.`; },
  async verifica({ q, attendi }) {
    const i = q('#insegna');
    if (i.classList.contains('accesa')) return 'L\'insegna è accesa prima ancora di premere il pulsante.';
    q('#pulsante').click(); await attendi();
    const bene = i.classList.contains('accesa'); i.classList.remove('accesa');
    return bene ? null : 'L\'insegna parte spenta, ma premendo il pulsante non succede niente.';
  },
  sospettati: [
    ['tonde', 'Le tonde', 'Invocano la funzione subito, invece di consegnarla'],
    ['selezione', 'La selezione', 'JavaScript non trova l\'insegna', 'console', 'Se non la trovasse ci sarebbe un errore su <code>null</code>. E invece l\'insegna si accende.'],
    ['css', 'Il CSS', 'La classe <code>accesa</code> è già nel CSS', 'elements', 'Il CSS descrive solo l\'aspetto. A mettere la classe sull\'elemento è stato JavaScript.'],
    ['html', 'L\'HTML', 'L\'insegna nasce già accesa', 'codice', 'In <code>index.html</code> l\'insegna non ha nessuna classe.']
  ],
  luoghi: { codice: '<p>L\'ultima riga dovrebbe dire: «al click, usa questa funzione». Dice proprio così?</p>', console: '<p>Nessun errore.</p>', elements: '<p>La pagina un attimo dopo l\'apertura:</p>',
    testimone: ['L\'elettricista', 'Ha montato il pulsante', '<blockquote>«Il pulsante è collegato bene. Ma a che cosa? Ho chiesto “chi devo chiamare quando premono?”, e quello invece di darmi il numero ha telefonato lui, subito. A me è rimasto in mano un foglio bianco.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'Quella prova dice che l\'insegna è già accesa, ma non chi ha dato l\'ordine troppo presto.',
  domanda: ['Che differenza c\'è tra accendiInsegna e accendiInsegna()?', 'Il primo è la funzione, il secondo la esegue subito', 'Nessuna', 'Il primo la esegue, il secondo la descrive', 'Le tonde sono un ordine: «fallo adesso».'],
  riparazione: 'L\'insegna deve partire spenta e accendersi al click.',
  aiuti: ['<code>addEventListener</code> vuole una funzione da usare più tardi.', 'Con le tonde gli passi il <em>risultato</em> della funzione, cioè <code>undefined</code>.', 'Togli le tonde: <code>addEventListener(\'click\', accendiInsegna)</code>.'],
  spiegazione: '<p>Con le tonde la funzione parte <strong>subito</strong>, mentre il browser legge la riga. All\'ascoltatore arriva il suo risultato, <code>undefined</code>: ecco perché il click non fa niente.</p>',
  regola: 'A un evento si consegna il nome della funzione, senza tonde.',
  archivio: [{ cap: 23, ancora: '237-gli-eventi-il-codice-che-aspetta-il-click', nome: '23.7 Gli eventi' }, { cap: 23, ancora: '234-le-classi-lo-stile-lo-decide-il-css', nome: '23.4 Le classi' }, { cap: 22, ancora: '222-la-callback-una-funzione-passata-a-unaltra', nome: '22.2 La callback' }, { cap: 23, ancora: '238-errori-comuni', nome: '23.8 Errori comuni' }],
  piste: [['Console', 'Nessun errore: la selezione funziona.'], ['script.js', 'Due tonde di troppo.']],
  finale: 'Buio in sala. Vera ti cede l\'onore: click. L\'insegna si accende, e scatta l\'applauso.'
});

// ---------- Capitolo 24 ----------
nuovoCaso({
  id: 'lista-smemorata', capitolo: 24, titolo: 'La lista smemorata', cliente: { nome: 'Amos', abito: '#6f8f5f', testa: '#3b2a22' },
  sommario: 'Quattro iscritti alla gita, ma sulla pagina ce n\'è uno solo: l\'ultimo.', argomenti: 'liste nel DOM, innerHTML, cicli',
  racconto: `<p>Amos guida le gite in barca, e ha un problema di equipaggio.</p>
    <blockquote>«Si sono iscritti in quattro. Sulla pagina vedo solo Dino. Gli altri tre mi hanno chiamato offesi: “E io?”. Se
    domani si iscrive un'altra persona, scommetto che sparisce anche Dino.»</blockquote>`,
  notizia: ['Il registro ha una pagina sola', 'Ogni ospite firma, e il portiere strappa il foglio di prima. «Così è più ordinato.»'],
  file: 'script.js', tipo: 'js', filePrima: 'iscritti.js', prima: 'const iscritti = [\'Anna\', \'Berto\', \'Cleo\', \'Dino\'];\n',
  pagina: '<h1>Gita in barca</h1>\n<ul id="equipaggio"></ul>',
  codice: `const equipaggio = document.getElementById('equipaggio');

for (let i = 0; i < iscritti.length; i++) {
  equipaggio.innerHTML = \`<li>\${iscritti[i]}</li>\`;
}
`,
  ripara: [['for (let', "let voci = '';\nfor (let"], ['  equipaggio.innerHTML = ', '  voci += '], ['</li>`;\n}\n', '</li>`;\n}\nequipaggio.innerHTML = voci;\n']],
  varianti: [{ v: { i: ['Anna', 'Berto', 'Cleo', 'Dino'] } }, { prima: 'const iscritti = [\'Zoe\', \'Lia\'];\n', v: { i: ['Zoe', 'Lia'] } }],
  verifica({ q, qq, v }) {
    const l = qq('#equipaggio li').map((e) => e.textContent.trim());
    if (q('#equipaggio').textContent.includes('undefined')) return 'Nella lista compare la parola <code>undefined</code>: la variabile d\'appoggio deve partire come testo vuoto, <code>\'\'</code>.';
    if (l.length !== v.i.length) return `Gli iscritti sono ${v.i.length}, ma nella lista ${l.length === 1 ? 'ce n\'è 1' : `ce ne sono ${l.length}`}.`;
    return l.every((n, i) => n === v.i[i]) ? null : 'Il numero è giusto, ma i nomi o l\'ordine no.';
  },
  sospettati: [
    ['uguale', 'L\'uguale', 'A ogni giro cancella quello che c\'era'],
    ['ciclo', 'Il ciclo', 'Fa un giro solo', 'codice', 'Da 0 a <code>i &lt; iscritti.length</code>: sono quattro giri. Se fosse uno solo, vedresti Anna, non Dino.'],
    ['dati', 'I dati', 'Nell\'array c\'è solo Dino', 'codice', 'In <code>iscritti.js</code> i nomi sono quattro.'],
    ['css', 'Il CSS', 'Le altre voci sono nascoste', 'elements', 'In Elements c\'è un solo <code>li</code>: gli altri non sono nascosti, non esistono.']
  ],
  luoghi: { codice: '<p>Fai la tabella dei giri: dopo ognuno, che cosa c\'è scritto nella lista?</p>', elements: '<p>Ecco la lista, vista da dentro:</p>',
    testimone: ['Il gabbiano', 'Ha visto tutto dall\'albero', '<blockquote>«Cra. È comparsa Anna. Poi Berto, e Anna non c\'era più. Poi Cleo, e via Berto. Poi Dino. È durato un soffio. Cra.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'In Elements vedi il risultato finale. Serve una prova di quello che succede <em>durante</em> i giri.',
  domanda: ['Che cosa fa innerHTML = quando c\'è già del contenuto?', 'Lo sostituisce per intero', 'Aggiunge in fondo', 'Aggiunge in cima', 'Se aggiungesse, li vedresti tutti e quattro.'],
  riparazione: 'Nella lista devono comparire tutti gli iscritti, nell\'ordine giusto.',
  aiuti: ['Serve un posto in cui accumulare le voci, giro dopo giro.', 'Prima del ciclo: <code>let voci = \'\';</code>. Dentro: <code>voci += …</code>.', 'Dopo il ciclo, una volta sola: <code>equipaggio.innerHTML = voci;</code>.'],
  spiegazione: '<p>Ogni giro scriveva <strong>al posto</strong> di quello prima. Con una variabile d\'appoggio le voci si accumulano, e la pagina si aggiorna una volta sola, alla fine.</p>',
  righe: [['Riga 3', 'la variabile d\'appoggio parte da un testo vuoto.'], ['Riga 5', '<code>+=</code> aggiunge in fondo, senza cancellare.'], ['Riga 7', 'la lista si scrive una volta, dopo il ciclo.']],
  regola: 'Dentro il ciclo accumula con <code>+=</code>, fuori dal ciclo scrivi con <code>=</code>.',
  archivio: [{ cap: 24, ancora: '241-una-lista-dal-ciclo-la-trappola-delluguale', nome: '24.1 La trappola dell\'uguale' }, { cap: 24, ancora: '242-la-variabile-dappoggio', nome: '24.2 La variabile d\'appoggio' }, { cap: 24, ancora: '248-errori-comuni', nome: '24.8 Errori comuni' }],
  piste: [['Scheda Elements', 'Un solo <code>li</code>: il CSS è innocente.'], ['script.js', 'Un uguale dentro il ciclo.']],
  finale: 'Tutti a bordo: Anna, Berto, Cleo e Dino. Il gabbiano non commenta.'
});

// ---------- Capitolo 25 ----------
nuovoCaso({
  id: 'scheda-senza-valori', capitolo: 25, titolo: 'La scheda senza valori', cliente: { nome: 'Gilda', abito: '#d08a9a', testa: '#e0c27a' },
  sommario: 'La scheda del cornetto elenca tutto, ma ogni valore è undefined.', argomenti: 'oggetti, for-in, parentesi quadre',
  racconto: `<p>Gilda, pasticcera, deve esporre gli ingredienti per legge.</p>
    <blockquote>«Nome: undefined. Prezzo: undefined. Calorie: undefined. Le <em>parole</em> sono giuste, vede? Sono le risposte
    che mancano. L'ispettore passa domani, e “undefined” non è un ingrediente.»</blockquote>`,
  notizia: ['Cercava la porta con scritto «numero»', 'Aveva il biglietto giusto, camera 12. Ma ha girato tutto l\'albergo in cerca di una stanza chiamata «numero».'],
  file: 'scheda.js', tipo: 'js', soloConsole: true, filePrima: 'cornetto.js', prima: 'const cornetto = {\n  nome: \'Cornetto\',\n  prezzo: 1.2,\n  calorie: 250,\n};\n',
  codice: `for (const chiave in cornetto) {
  console.log(\`\${chiave}: \${cornetto.chiave}\`);
}
`,
  ripara: [['cornetto.chiave', 'cornetto[chiave]']],
  varianti: [{ v: { r: ['nome: Cornetto', 'prezzo: 1.2', 'calorie: 250'] } }, { prima: 'const cornetto = { nome: \'Cornetto vegano\', burro: false };\n', v: { r: ['nome: Cornetto vegano', 'burro: false'] } }],
  verifica({ righe, v }) {
    if (righe.some((r) => r.includes('undefined'))) return 'C\'è ancora un <code>undefined</code>.';
    if (righe.length !== v.r.length) return `Le informazioni sono ${v.r.length}, ma le righe in console sono ${righe.length}.`;
    const i = righe.findIndex((r, k) => r !== v.r[k]);
    return i < 0 ? null : `La riga ${i + 1} dovrebbe essere «${v.r[i]}», invece è «${righe[i].replace(/[<>&]/g, '')}».`;
  },
  sospettati: [
    ['punto', 'Il punto', 'Cerca una proprietà che si chiama proprio «chiave»'],
    ['oggetto', 'L\'oggetto', 'È vuoto', 'codice', 'In <code>cornetto.js</code> ci sono nome, prezzo e calorie, tutti con il loro valore.'],
    ['ciclo', 'Il ciclo', '<code>for-in</code> non funziona con gli oggetti', 'console', 'Il ciclo ha fatto tre giri e ha trovato i tre nomi giusti.'],
    ['virgole', 'Le virgole', 'Ne manca una, e l\'oggetto è rotto', 'console', 'Con una virgola mancante ci sarebbe un <code>SyntaxError</code> e non partirebbe niente.']
  ],
  luoghi: { codice: '<p>Nel ciclo <code>chiave</code> cambia a ogni giro. E <code>cornetto.chiave</code>, cambia?</p>', console: '<p>Tre nomi giusti, tre valori mancanti.</p>',
    testimone: ['L\'archivista', 'Cerca nei cassetti', '<blockquote>«Se mi dici “apri il cassetto chiave”, io cerco un cassetto con l\'etichetta “chiave”. Non c\'è. Se vuoi che legga il biglietto che hai in mano, e apra <em>quel</em> cassetto, me lo devi chiedere in un altro modo.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La console assolve il ciclo, ma non mostra chi sbaglia cassetto.',
  domanda: ['Che cosa cerca cornetto.chiave?', 'Una proprietà che si chiama «chiave»', 'La proprietà scritta nella variabile chiave', 'La prima proprietà dell\'oggetto', 'Dopo il punto il nome è preso alla lettera.'],
  riparazione: 'La scheda deve mostrare ogni nome con il suo valore, per qualsiasi prodotto.',
  aiuti: ['Dopo il punto il nome si prende alla lettera.', 'Per usare il contenuto di una variabile servono le parentesi quadre.', 'Scrivi <code>cornetto[chiave]</code>, senza apici.'],
  spiegazione: '<p><code>cornetto.chiave</code> cercava una proprietà chiamata «chiave», che non esiste: <code>undefined</code>. Con le <strong>quadre</strong> JavaScript legge prima la variabile, poi cerca la proprietà con quel nome.</p>',
  regola: 'Il nome lo conosci già? Usa il punto. Il nome sta in una variabile? Usa le quadre.',
  archivio: [{ cap: 25, ancora: '256-il-ciclo-for-in', nome: '25.6 Il ciclo for-in' }, { cap: 25, ancora: '255-le-parentesi-quadre', nome: '25.5 Le parentesi quadre' }, { cap: 25, ancora: '2512-errori-comuni', nome: '25.12 Errori comuni' }],
  piste: [['Console', 'Tre giri, tre nomi: il ciclo è innocente.'], ['scheda.js', 'Un punto al posto delle quadre.']],
  finale: 'Nome, prezzo, calorie: l\'ispettore annuisce e ordina un cornetto. Anche tu.'
});

// ---------- Capitolo 26 ----------
nuovoCaso({
  id: 'gemello-cattivo', capitolo: 26, titolo: 'Il gemello che non c\'era', cliente: { nome: 'Sante', abito: '#394561', testa: '#8a8a92' },
  sommario: 'Cambia il prezzo da asporto, e cambia anche quello al banco.', argomenti: 'copiare oggetti, spread',
  racconto: `<p>Sante ha una rosticceria, e i clienti del banco sono furiosi.</p>
    <blockquote>«Ho fatto una copia del panino per l'asporto, e alla copia ho messo un prezzo più alto, che c'è la scatola. Solo
    alla copia! E mi è aumentato anche quello al banco. È come tagliare i capelli alla foto e trovarsi rasati.»</blockquote>`,
  notizia: ['Due nomi sul citofono, un solo appartamento', 'Ridipinge la cucina «di Rossi». Bianchi, che abita lì anche lui, non la prende bene.'],
  file: 'listino.js', tipo: 'js', soloConsole: true, filePrima: 'panino.js', prima: 'const panino = { nome: \'Panino\', prezzo: 4 };\n',
  codice: `const asporto = panino;
asporto.prezzo = 5;

console.log(\`Al banco: \${panino.prezzo} €\`);
console.log(\`Da asporto: \${asporto.prezzo} €\`);
`,
  ripara: [['= panino;', '= { ...panino };']],
  varianti: [{ v: { b: 4 } }, { prima: 'const panino = { nome: \'Panino\', prezzo: 3.5 };\n', v: { b: 3.5 } }],
  verifica({ righe, v }) {
    if (righe.length !== 2) return 'In console devono restare due righe: banco e asporto.';
    if (typeof asporto === 'undefined' || asporto.nome !== 'Panino') return 'La copia da asporto deve avere anche il nome del panino, non solo il prezzo.';
    if (panino.prezzo !== v.b || !righe[0].includes(String(v.b))) return `Al banco il panino costa ${v.b}, invece lì c'è scritto «${righe[0].replace(/[<>&]/g, '')}».`;
    return asporto.prezzo === 5 && righe[1].includes('5') ? null : 'Da asporto il panino deve costare 5.';
  },
  sospettati: [
    ['riferimento', 'La copia finta', 'Sono due nomi per lo stesso oggetto'],
    ['const', 'Il const', 'Non protegge il panino, quindi è rotto', 'codice', '<code>const</code> impedisce di riassegnare la variabile, non di cambiare le proprietà. Funziona come deve.'],
    ['ordine', 'L\'ordine', 'Il prezzo al banco è stampato troppo tardi', 'testimone', 'Anche stampandolo tre volte, il prezzo al banco resta cambiato.'],
    ['stampa', 'La stampa', 'Le due righe leggono la stessa variabile', 'codice', 'Una legge <code>panino.prezzo</code>, l\'altra <code>asporto.prezzo</code>.']
  ],
  luoghi: { codice: '<p>La prima riga dovrebbe creare una copia. Quanti oggetti ci sono, in tutto, dopo quella riga?</p>', console: '<p>Due etichette, un prezzo solo.</p>',
    testimone: ['Il garzone della rosticceria', 'Ha fatto un esperimento', '<blockquote>«Ho provato anche al contrario: ho cambiato il panino al banco, ed è cambiato quello da asporto. L\'ho stampato prima, dopo, in mezzo. Niente. Si muovono insieme, come una cosa sola.»</blockquote>'] },
  proveValide: ['codice', 'testimone'], provaSbagliata: 'La console mostra due prezzi uguali, ma non perché. Serve una prova che gli oggetti siano… uno.',
  domanda: ['Che cosa fa const asporto = panino;?', 'Dà un secondo nome allo stesso oggetto', 'Crea una copia dell\'oggetto', 'Copia solo il prezzo', 'Se fosse una copia, cambiandola non cambierebbe l\'originale.'],
  riparazione: 'Al banco il prezzo non deve cambiare; da asporto deve costare 5.',
  aiuti: ['Serve un oggetto nuovo, con dentro le stesse proprietà.', 'Un oggetto nuovo nasce con le graffe: <code>{ }</code>.', 'Scrivi <code>const asporto = { ...panino };</code>.'],
  spiegazione: '<p><code>=</code> non copia gli oggetti: dà un <strong>altro nome</strong> allo stesso. Le graffe ne creano uno nuovo, e i tre puntini ci versano dentro le proprietà.</p>',
  regola: 'Per copiare un oggetto: <code>{ ...oggetto }</code>. Per copiarlo cambiando qualcosa: <code>{ ...panino, prezzo: 5 }</code>, prima lo spread e poi la modifica.',
  archivio: [{ cap: 26, ancora: '265-spread-con-gli-oggetti-copiare-e-unire', nome: '26.5 Spread con gli oggetti' }, { cap: 25, ancora: '254-cambiare-aggiungere-togliere', nome: '25.4 Cambiare, aggiungere, togliere' }, { cap: 26, ancora: '2610-errori-comuni', nome: '26.10 Errori comuni' }],
  piste: [['Il garzone della rosticceria', 'Si muovono insieme: l\'ordine delle stampe non c\'entra.'], ['listino.js', 'Un uguale non fa una copia.']],
  finale: 'Quattro al banco, cinque da asporto. Sante incarta un panino. Uno solo, dice lui. Ma ne hai due.'
});

// ---------- Capitolo 27 ----------
nuovoCaso({
  id: 'undicesima-visita', capitolo: 27, titolo: 'L\'undicesima visita', cliente: { nome: 'Delia', abito: '#5fa08a', testa: '#1f1c22' },
  sommario: 'Alla seconda visita il contatore segna 11. Alla terza, 111.', argomenti: 'localStorage, stringhe e numeri',
  racconto: `<p>Delia ha una libreria, e un contatore di visite troppo ottimista.</p>
    <blockquote>«La prima volta dice uno. Giusto. Ricarico: undici. Ricarico: centoundici! Ho festeggiato per dieci minuti,
    prima di accorgermi che ero sempre io.»</blockquote><p>Questa è la pagina alla seconda apertura.</p>`,
  notizia: ['Aggiunge una candelina, l\'età decuplica', 'Sulla torta c\'era un «1». La zia ne ha messo un altro, accanto. «Auguri per i tuoi undici anni!»'],
  file: 'script.js', tipo: 'js', pagina: '<h1>Libreria Delia</h1>\n<p id="contatore"></p>',
  codice: `const contatore = document.getElementById('contatore');

const visite = localStorage.getItem('visite') + 1;
localStorage.setItem('visite', visite);

contatore.textContent = \`Visita numero \${visite}\`;
`,
  ripara: [["localStorage.getItem('visite') + 1", "Number(localStorage.getItem('visite')) + 1"]],
  varianti: [{ memoria: { visite: '1' }, v: { n: 2 } }, { memoria: {}, v: { n: 1 } }, { memoria: { visite: '9' }, v: { n: 10 } }],
  verifica({ q, v }) {
    const t = q('#contatore').textContent, n = (t.match(/-?\w+$/) || [])[0];
    if (n !== String(v.n)) return `Questa è la visita numero ${v.n}, ma la pagina dice «${t.replace(/[<>&]/g, '')}».`;
    return localStorage.getItem('visite') === String(v.n) ? null : 'Il numero sulla pagina è giusto, ma nel localStorage non è stato salvato: alla prossima visita sbaglierà.';
  },
  sospettati: [
    ['testo', 'Il testo travestito', 'Il localStorage restituisce una stringa, non un numero'],
    ['doppia', 'La doppia esecuzione', 'Il codice parte più volte', 'network', 'Una visita, un solo <code>script.js</code>. E se partisse due volte direbbe 3, non 11.'],
    ['memoria', 'La memoria', 'Il localStorage conserva un valore vecchio', 'commit', 'In Application c\'è esattamente quello che la pagina ha salvato la volta prima.'],
    ['ordine', 'L\'ordine', 'Salva prima di aver letto', 'codice', 'Prima legge, poi somma, poi salva: l\'ordine è giusto.']
  ],
  luoghi: { codice: '<p>Una riga fa una somma. O almeno, così sembra. Di che tipo è il valore a sinistra del <code>+</code>?</p>',
    commit: ['Scheda Application', 'La memoria del browser', '<p>Il contenuto del localStorage, prima e dopo ogni visita:</p><pre>visita    visite (prima)    visite (dopo)\n1         null              \'1\'\n2         \'1\'               \'11\'\n3         \'11\'              \'111\'</pre>'],
    network: '<pre>index.html   200\nscript.js    200   (una volta sola)</pre>',
    testimone: ['Il commesso', 'Ha una teoria', '<blockquote>«Non sta contando. Sta mettendo un uno in fondo. È come quando da piccolo scrivevo le tacche sul muro.»</blockquote>'] },
  proveValide: ['codice', 'commit', 'testimone'], provaSbagliata: 'Serve una prova che dica di che <em>tipo</em> è il valore salvato.',
  domanda: ['Quanto fa \'1\' + 1?', '\'11\', perché con una stringa il + unisce', '2', 'NaN', 'Guarda gli apici: uno dei due è un testo.'],
  riparazione: 'Prima visita 1, poi 2, poi 3… e il numero deve restare salvato.',
  aiuti: ['<code>getItem</code> restituisce sempre un testo, oppure <code>null</code>.', 'Trasforma il testo in numero prima di sommare.', 'Scrivi <code>Number(localStorage.getItem(\'visite\')) + 1</code>.'],
  spiegazione: '<p>Il localStorage conserva <strong>solo testo</strong>. <code>\'1\' + 1</code> unisce e dà <code>\'11\'</code>. La prima volta andava bene per caso: la chiave non c\'era, e <code>null + 1</code> fa 1.</p>',
  righe: [['Riga 3', '<code>Number(\'1\')</code> è 1, e <code>Number(null)</code> è 0: va bene anche per la prima visita.']],
  regola: 'Quello che esce dal localStorage è testo. Per i conti serve <code>Number()</code>, per oggetti e array <code>JSON.parse()</code>.',
  archivio: [{ cap: 27, ancora: '275-solo-testo-i-numeri-tornano-stringhe', nome: '27.5 Solo testo' }, { cap: 27, ancora: '273-getitem-leggere', nome: '27.3 getItem: leggere' }, { cap: 27, ancora: '2711-errori-comuni', nome: '27.11 Errori comuni' }],
  piste: [['Scheda Application', 'I valori hanno gli apici: sono testo.'], ['script.js', 'La somma è un\'unione.']],
  finale: 'Visita numero tre. Vera, questa volta. Delia ti mette da parte un giallo.'
});

// ---------- Capitolo 29 ----------
nuovoCaso({
  id: 'treno-undefined', capitolo: 29, titolo: 'Il treno delle undefined', cliente: { nome: 'Aldo', abito: '#27324c', testa: '#8a8a92', cappello: '#8a2f2a' },
  sommario: 'Il tabellone annuncia un treno che non esiste, invece di ammettere il guasto.', argomenti: 'async/await, try/catch, risposta.ok',
  racconto: `<p>Aldo è il capostazione, e ha trenta persone al binario.</p>
    <blockquote>«Se il server degli orari non ha i dati, il tabellone deve dire “Orario non disponibile”. L'ho previsto! C'è il
    <code>try</code>, c'è il <code>catch</code>. E invece: “Prossimo treno: undefined”. Una signora mi ha chiesto se ferma a
    Bologna.»</blockquote>`,
  notizia: ['Arriva la busta, dentro c\'è scritto «no»', 'Festa in famiglia per la lettera del concorso. Nessuno l\'aveva aperta: era un rifiuto. «Però è arrivata!»'],
  file: 'script.js', tipo: 'js', pagina: '<h1>Stazione</h1>\n<p id="tabellone">…</p>',
  indirizzo: 'https://orari.test/prossimo',
  codice: `const tabellone = document.getElementById('tabellone');

const mostraOrario = async () => {
  try {
    const risposta = await fetch('https://orari.test/prossimo');
    const dati = await risposta.json();
    tabellone.textContent = \`Prossimo treno: \${dati.orario}\`;
  } catch (errore) {
    tabellone.textContent = 'Orario non disponibile';
  }
};

mostraOrario();
`,
  ripara: [['    const dati', '    if (!risposta.ok) {\n      throw new Error(`Errore ${risposta.status}`);\n    }\n    const dati']],
  server: (u, o, cfg) => (cfg.v.caso === 'giu' ? null : { status: cfg.v.caso, corpo: cfg.v.caso === 200 ? { orario: cfg.v.ora } : { messaggio: 'non trovato' } }),
  varianti: [{ v: { caso: 404 } }, { v: { caso: 200, ora: '18:42' } }, { v: { caso: 500 } }, { v: { caso: 'giu' } }],
  verifica({ q, v }) {
    const t = q('#tabellone').textContent, c = t.replace(/[<>&]/g, '');
    if (v.caso === 200) return t.includes(v.ora) ? null : `Quando il server risponde bene, il tabellone deve dire «Prossimo treno: ${v.ora}». Ora dice «${c}».`;
    if (t.trim() === 'Orario non disponibile') return null;
    return v.caso === 'giu' ? `Se la rete cade del tutto, il tabellone dice «${c}»: il <code>catch</code> serve ancora.` : `Il server ha risposto ${v.caso}, e il tabellone dice «${c}».`;
  },
  sospettati: [
    ['ok', 'Il controllo mancante', 'Nessuno ha guardato <code>risposta.ok</code>'],
    ['rete', 'La Rete', 'La risposta non è mai arrivata', 'network', 'Una risposta c\'è, e ha anche uno status: 404. Se la rete fosse caduta, il <code>catch</code> sarebbe partito.'],
    ['await', 'L\'await', 'Ne manca uno, e i dati non sono pronti', 'codice', 'Gli <code>await</code> sono due, su <code>fetch</code> e su <code>.json()</code>: ci sono tutti.'],
    ['catch', 'Il catch', 'È scritto male', 'testimone', 'Staccando il cavo di rete, il tabellone dice «Orario non disponibile»: il <code>catch</code> funziona.']
  ],
  luoghi: { codice: '<p>Segui la strada di una risposta 404. C\'è una riga che la fa finire nel <code>catch</code>?</p>',
    network: '<pre>GET https://orari.test/prossimo\nStatus:    404 Not Found\nRisposta:  { "messaggio": "non trovato" }</pre><p>Nella risposta non c\'è nessuna chiave <code>orario</code>.</p>',
    console: '<p>Se qualcosa fosse andato storto, per JavaScript, qui ci sarebbe una riga rossa.</p>',
    testimone: ['L\'elettricista della stazione', 'Ha staccato un cavo', '<blockquote>«Per sbaglio ho staccato la rete. Il tabellone ha detto subito “Orario non disponibile”. Bravo! Poi l\'ho riattaccata, e ha ricominciato con quell\'undefined.»</blockquote>'] },
  proveValide: ['codice', 'network'], provaSbagliata: 'Quella prova esclude qualcuno. Ma serve mostrare che una risposta «sbagliata» passa senza che nessuno la controlli.',
  domanda: ['Con await fetch(…), quando si finisce da soli nel catch?', 'Quando la risposta non arriva affatto', 'Con qualunque status diverso da 200', 'Solo con un 404', 'Il 404 è arrivato, eppure il <code>catch</code> è rimasto zitto.'],
  riparazione: 'Con una risposta buona il tabellone mostra l\'orario. Con un 404, un 500 o la rete staccata dice «Orario non disponibile».',
  aiuti: ['Un 404 è una risposta <em>arrivata</em>: per <code>fetch</code> va tutto bene.', 'Dopo il primo <code>await</code> controlla <code>risposta.ok</code>.', 'Aggiungi <code>if (!risposta.ok) { throw new Error(\'Errore\'); }</code>: <code>throw</code> ti porta nel <code>catch</code>.'],
  spiegazione: '<p><code>fetch</code> fallisce solo se la risposta <strong>non arriva</strong>. Un 404 arriva: il codice andava avanti, leggeva <code>dati.orario</code> che non esisteva, e stampava <code>undefined</code>.</p>',
  righe: [['Riga 6', '<code>risposta.ok</code> è vero solo con gli status da 200 a 299.'], ['Riga 7', '<code>throw</code> crea un errore apposta, e il <code>catch</code> lo raccoglie.']],
  regola: 'Con <code>fetch</code> i controlli sono due: il <code>catch</code> per la rete, <code>risposta.ok</code> per lo status.',
  archivio: [{ cap: 29, ancora: '298-asyncawait-con-trycatch-e-rispostaok', nome: '29.8 async/await con try/catch e risposta.ok' }, { cap: 29, ancora: '296-gli-errori-try-catch-e-throw', nome: '29.6 try, catch e throw' }, { cap: 28, ancora: '283-la-risposta-e-gli-status-code', nome: '28.3 Gli status code' }, { cap: 29, ancora: '2910-errori-comuni', nome: '29.10 Errori comuni' }],
  piste: [['Scheda Network', 'Una risposta c\'è: è un 404.'], ['script.js', 'Nessuno guarda <code>risposta.ok</code>.']],
  finale: 'Il tabellone ammette il guasto, e i trenta vanno a prendere un caffè. Il treno delle 18:42 arriva in orario.'
});
