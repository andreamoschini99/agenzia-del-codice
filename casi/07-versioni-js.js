// Altre versioni dei casi su JavaScript e sulle API degli LLM. 🤖 GENERATO come in 06-versioni.js.

// ---------- 16 · Variabili e tipi ----------
versione(16, { titolo: 'Ottantotto brioche', sez: '16.9', prima: "const brioche = '8';\nconst cornetti = 8;\n", filePrima: 'ordine.js',
  racconto: '«Otto brioche e otto cornetti. Il programma mi ha fatto ordinare ottantotto dolci. Ottantotto! Li ho ancora in cantina.»',
  codice: 'const totale = brioche + cornetti;\nconsole.log(`Dolci da ordinare: ${totale}`);\n', ripara: [['brioche +', 'Number(brioche) +']],
  varianti: [{ v: { r: ['Dolci da ordinare: 16'] } }, { prima: "const brioche = '12';\nconst cornetti = 3;\n", v: { r: ['Dolci da ordinare: 15'] } }],
  d: ['Perché \'8\' + 8 fa 88?', 'Con una stringa il + incolla invece di sommare', 'JavaScript sbaglia i conti con l\'8', 'Perché totale è una const'],
  perche: '<code>\'8\'</code> è un testo. Se uno dei due è una stringa, il <code>+</code> concatena. Prima va trasformato in numero, con <code>Number()</code> o <code>parseInt()</code>.',
  ai: ['Guarda bene il primo valore in <code>ordine.js</code>: ha gli apici.', '<code>Number(brioche) + cornetti</code>'] });
versione(16, { titolo: 'Il prezzo che non cambia', sez: '16.6', prima: 'const rincaro = 2;\n', filePrima: 'rincaro.js',
  racconto: '«Devo alzare il prezzo del biglietto. Il programma si ferma a metà e parla in rosso di una costante. Io sono una persona costantissima, ma i prezzi no!»',
  codice: 'const prezzo = 10;\nprezzo = prezzo + rincaro;\nconsole.log(`Nuovo prezzo: ${prezzo} €`);\n', ripara: [['const prezzo', 'let prezzo']],
  varianti: [{ v: { r: ['Nuovo prezzo: 12 €'] } }, { prima: 'const rincaro = 5;\n', v: { r: ['Nuovo prezzo: 15 €'] } }],
  d: ['Quale parola si usa per un valore che cambierà?', 'let', 'const', 'nessuna, basta il nome'],
  perche: 'Una variabile dichiarata con <code>const</code> non si può riassegnare: <code>Assignment to constant variable</code>. Se il valore cambia, si usa <code>let</code>.',
  ai: ['Leggi il messaggio rosso: parla della riga 2, ma la causa è nella riga 1.', 'Cambia <code>const</code> in <code>let</code>.'] });

// ---------- 17 · Condizioni ----------
versione(17, { titolo: 'La somma degli ospiti', sez: '17.4', risposte: ['3', '2'],
  racconto: '«Chiedo quanti uomini e quante donne entrano, e faccio la somma. Tre più due: “Entrano in 32”. Il locale ne tiene venti, mi è venuto un colpo.»',
  codice: "const uomini = prompt('Quanti uomini?');\nconst donne = prompt('Quante donne?');\nconsole.log(`Entrano in ${uomini + donne}`);\n",
  ripara: [["prompt('Quanti uomini?')", "parseInt(prompt('Quanti uomini?'))"], ["prompt('Quante donne?')", "parseInt(prompt('Quante donne?'))"]],
  varianti: [{ risposte: ['3', '2'], v: { r: ['Entrano in 5'] } }, { risposte: ['10', '4'], v: { r: ['Entrano in 14'] } }],
  d: ['Che tipo di valore restituisce prompt?', 'Sempre una stringa', 'Un numero, se scrivi un numero', 'Un booleano'],
  perche: '<code>prompt()</code> restituisce sempre un testo. Per fare i conti serve <code>parseInt()</code> o <code>Number()</code>.',
  ai: ['\'3\' + \'2\' fa \'32\'.', 'Avvolgi ogni <code>prompt</code> con <code>parseInt( … )</code>.'] });
versione(17, { titolo: 'Sconto a tutti', sez: '17.7', prima: 'const eta = 40;\nconst studente = true;\n', filePrima: 'cliente.js',
  racconto: '«Lo sconto è per gli studenti sotto i 26 anni. Tutte e due le cose! Ieri l\'ha avuto un signore di quaranta, iscritto a un corso di ceramica.»',
  codice: "if (studente || eta < 26) {\n  console.log('Sconto');\n} else {\n  console.log('Prezzo intero');\n}\n", ripara: [['||', '&&']],
  varianti: [{ v: { r: ['Prezzo intero'] } }, { prima: 'const eta = 20;\nconst studente = true;\n', v: { r: ['Sconto'] } }, { prima: 'const eta = 20;\nconst studente = false;\n', v: { r: ['Prezzo intero'] } }],
  d: ['Quando è vera una condizione con || ?', 'Quando è vera almeno una delle due parti', 'Quando sono vere tutte e due', 'Quando sono false tutte e due'],
  perche: '<code>||</code> vuol dire «oppure»: ne basta una. Per «tutte e due» serve <code>&amp;&amp;</code>.',
  ai: ['Leggi la condizione a voce: studente <em>oppure</em> sotto i 26.', 'Usa <code>&amp;&amp;</code>.'] });

// ---------- 18 · Cicli ----------
versione(18, { titolo: 'La cassa smemorata', sez: '18.7', prima: 'const tavoli = 4;\n', filePrima: 'sala.js',
  racconto: '«Ogni tavolo paga 10 euro. Quattro tavoli, quaranta. La cassa dice 10, poi 10, poi 10. Si dimentica di tutto!»',
  codice: 'for (let i = 1; i <= tavoli; i++) {\n  let incasso = 0;\n  incasso += 10;\n  console.log(`Incasso: ${incasso} €`);\n}\n',
  ripara: [['for (', 'let incasso = 0;\nfor ('], ['  let incasso = 0;\n  incasso', '  incasso'], ['  console.log(`Incasso: ${incasso} €`);\n}', '}\nconsole.log(`Incasso: ${incasso} €`);']],
  varianti: [{ v: { r: ['Incasso: 40 €'] } }, { prima: 'const tavoli = 7;\n', v: { r: ['Incasso: 70 €'] } }],
  d: ['Dove si dichiara l\'accumulatore?', 'Prima del ciclo', 'Dentro il ciclo, all\'inizio', 'Dentro le tonde del for, al posto di i'],
  perche: 'Dentro le graffe la variabile <strong>rinasce a ogni giro</strong>, sempre da zero. L\'accumulatore va dichiarato prima del ciclo, e il totale si stampa dopo.',
  ai: ['Due righe sono dentro le graffe ma dovrebbero stare fuori.', '<code>let incasso = 0;</code> prima del for, <code>console.log</code> dopo la graffa chiusa. Una riga sola in console.'] });
versione(18, { titolo: 'Il conto alla rovescia muto', sez: '18.5', prima: 'const partenza = 3;\n', filePrima: 'partenza.js',
  racconto: '«Tre, due, uno, e si apre. Solo che non dice niente. Né tre, né due, né uno. E non c\'è nemmeno un errore.»',
  codice: "for (let i = partenza; i < 1; i++) {\n  console.log(i);\n}\nconsole.log('Si apre!');\n", ripara: [['i < 1; i++', 'i >= 1; i--']],
  varianti: [{ v: { r: ['3', '2', '1', 'Si apre!'] } }, { prima: 'const partenza = 5;\n', v: { r: ['5', '4', '3', '2', '1', 'Si apre!'] } }],
  d: ['Perché il ciclo non fa nemmeno un giro?', 'La condizione è falsa già all\'inizio', 'Manca il punto e virgola', 'i non può partire da 3'],
  perche: 'Il <code>for</code> controlla la condizione <strong>prima</strong> del primo giro: 3 &lt; 1 è falso, e finisce lì. Per scendere servono <code>i &gt;= 1</code> e <code>i--</code>.',
  ai: ['Vanno cambiate due cose: la condizione e il passo.', '<code>i &gt;= 1; i--</code>. Se ne cambi solo una, il ciclo può non finire più (il gioco lo ferma).'] });

// ---------- 19 · Array ----------
versione(19, { titolo: 'L\'ultimo che non c\'è', sez: '19.2', prima: "const turni = ['Anna', 'Berto', 'Cleo'];\n", filePrima: 'turni.js',
  racconto: '«Chi fa l\'ultimo turno di notte? Il programma risponde undefined. Undefined non lavora qui, gliel\'assicuro.»',
  codice: 'console.log(`Ultimo turno: ${turni[turni.length]}`);\n', ripara: [['turni.length]', 'turni.length - 1]']],
  varianti: [{ v: { r: ['Ultimo turno: Cleo'] } }, { prima: "const turni = ['Dino', 'Elsa', 'Fabio', 'Gaia', 'Ivo'];\n", v: { r: ['Ultimo turno: Ivo'] } }],
  d: ['In un array di 3 elementi, qual è l\'ultimo indice?', '2', '3', '1'],
  perche: 'Gli indici partono da 0: con tre elementi sono 0, 1 e 2. L\'ultimo è sempre <code>length - 1</code>.',
  ai: ['Conta gli indici partendo da zero.', '<code>turni[turni.length - 1]</code>'] });
versione(19, { titolo: 'La fila alla rovescia', sez: '19.4', prima: "const fila = ['Anna', 'Berto'];\nconst arrivato = 'Cleo';\n", filePrima: 'fila.js',
  racconto: '«Chi arriva si mette in fondo, e si serve il primo. Qui chi arriva passa davanti a tutti, e si prende pure il caffè. La gente mormora.»',
  codice: 'fila.unshift(arrivato);\nconst servito = fila.shift();\nconsole.log(`Servito: ${servito}`);\nconsole.log(`In fila: ${fila.join(\', \')}`);\n', ripara: [['unshift', 'push']],
  varianti: [{ v: { r: ['Servito: Anna', 'In fila: Berto, Cleo'] } }, { prima: "const fila = ['Ugo', 'Nora', 'Max'];\nconst arrivato = 'Pia';\n", v: { r: ['Servito: Ugo', 'In fila: Nora, Max, Pia'] } }],
  d: ['Quale metodo aggiunge in fondo?', 'push', 'unshift', 'shift'],
  perche: '<code>push</code> e <code>pop</code> lavorano in <strong>fondo</strong>, <code>unshift</code> e <code>shift</code> in <strong>cima</strong>. Una fila: si entra con <code>push</code>, si esce con <code>shift</code>.',
  ai: ['La seconda riga è giusta: serve il primo.', 'È l\'arrivo che va cambiato: <code>push</code>.'] });

// ---------- 20 · Funzioni ----------
versione(20, { titolo: 'Argomenti scambiati', sez: '20.3', prima: "const cliente = 'Olga';\nconst importo = 12;\n", filePrima: 'conto.js',
  racconto: '«Sullo scontrino c\'è scritto: “12 deve pagare Olga euro”. Olga ha riso. Io meno.»',
  codice: 'function scontrino(nome, euro) {\n  return `${nome} deve pagare ${euro} €`;\n}\n\nconsole.log(scontrino(importo, cliente));\n', ripara: [['importo, cliente', 'cliente, importo']],
  varianti: [{ v: { r: ['Olga deve pagare 12 €'] } }, { prima: "const cliente = 'Max';\nconst importo = 7.5;\n", v: { r: ['Max deve pagare 7.5 €'] } }],
  d: ['Come fa la funzione a sapere qual è il nome?', 'Dalla posizione: il primo argomento va nel primo parametro', 'Riconosce da sola i testi e i numeri', 'Dal nome della variabile che le passi'],
  perche: 'Conta solo la <strong>posizione</strong>. Il primo argomento finisce nel primo parametro, qualunque cosa contenga.',
  ai: ['Confronta l\'ordine tra la prima riga e l\'ultima.', '<code>scontrino(cliente, importo)</code>'] });
versione(20, { titolo: 'La funzione che parla e non risponde', sez: '20.5', prima: 'const piatti = 2;\n', filePrima: 'tavolo.js',
  racconto: '«La funzione calcola il conto, lo vedo in console! Ma poi, quando aggiungo il coperto, viene fuori NaN.»',
  codice: 'function calcolaConto(quanti) {\n  console.log(quanti * 10);\n}\n\nconst conto = calcolaConto(piatti);\nconsole.log(`Con il coperto: ${conto + 2} €`);\n', ripara: [['console.log(quanti * 10)', 'return quanti * 10']],
  varianti: [{ v: { r: ['Con il coperto: 22 €'] } }, { prima: 'const piatti = 5;\n', v: { r: ['Con il coperto: 52 €'] } }],
  d: ['Quanto vale conto, se la funzione non ha return?', 'undefined', '0', 'L\'ultimo valore stampato'],
  perche: '<code>console.log</code> mostra un valore a te. <code>return</code> lo <strong>consegna al programma</strong>. Senza, la funzione restituisce <code>undefined</code>, e <code>undefined + 2</code> fa <code>NaN</code>.',
  ai: ['Mostrare e restituire sono due cose diverse.', 'Al posto del <code>console.log</code> nella funzione, <code>return quanti * 10;</code>'] });

// ---------- 21 · Scope e frecce ----------
versione(21, { titolo: 'La freccia senza ritorno', sez: '21.8', prima: 'const spesa = 50;\n', filePrima: 'spesa.js',
  racconto: '«La mancia è il dieci per cento. Ho usato la freccia, moderna, elegante. Mi dice: mancia undefined.»',
  codice: 'const calcolaMancia = (totale) => { totale * 0.1; };\n\nconsole.log(`Mancia: ${calcolaMancia(spesa)} €`);\n', ripara: [['{ totale * 0.1; }', 'totale * 0.1']],
  varianti: [{ v: { r: ['Mancia: 5 €'] } }, { prima: 'const spesa = 20;\n', v: { r: ['Mancia: 2 €'] } }],
  d: ['Quando una freccia restituisce il valore da sola?', 'Quando dopo la freccia non ci sono le graffe', 'Sempre', 'Quando ha un solo parametro'],
  perche: 'Senza graffe il valore esce da solo: è il <strong>return implicito</strong>. Con le graffe, <code>return</code> va scritto.',
  ai: ['Hai due strade: togliere le graffe, oppure…', '<code>=&gt; totale * 0.1</code> oppure <code>=&gt; { return totale * 0.1; }</code>'] });
versione(21, { titolo: 'Il prezzo rimasto dentro', sez: '21.2', prima: 'const listino = 30;\n', filePrima: 'listino.js',
  racconto: '«Il prezzo scontato lo calcola, ne sono sicuro. Ma quando lo stampo dice <em>not defined</em>. Ma se l\'ho appena definito!»',
  codice: 'const applicaSconto = (prezzo) => {\n  const scontato = prezzo - 5;\n  return scontato;\n};\n\napplicaSconto(listino);\nconsole.log(`Da pagare: ${scontato} €`);\n', ripara: [['\napplicaSconto(listino)', '\nconst finale = applicaSconto(listino)'], ['${scontato}', '${finale}']],
  varianti: [{ v: { r: ['Da pagare: 25 €'] } }, { prima: 'const listino = 12;\n', v: { r: ['Da pagare: 7 €'] } }],
  d: ['Dove esiste la variabile scontato?', 'Solo tra le graffe della funzione', 'In tutto il file, dopo la prima chiamata', 'In console'],
  perche: 'Una variabile nata in una funzione vive solo lì. Fuori arriva il <strong>valore</strong> restituito: va salvato in una variabile quando invochi la funzione.',
  ai: ['La funzione restituisce il valore, ma nessuno lo raccoglie.', '<code>const finale = applicaSconto(listino);</code> e poi stampa <code>finale</code>.'] });

// ---------- 22 · Metodi degli array ----------
versione(22, { titolo: 'Etichette sparite', sez: '22.3', prima: "const pietre = ['ametista', 'giada'];\n", filePrima: 'pietre.js',
  racconto: '«Voglio un elenco nuovo, con i nomi in maiuscolo per le etichette. Il programma mi restituisce un undefined. Ma le pietre ci sono!»',
  codice: 'const etichette = pietre.forEach((pietra) => pietra.toUpperCase());\nconsole.log(etichette);\n', ripara: [['forEach', 'map']],
  varianti: [{ v: { r: ['["AMETISTA","GIADA"]'] } }, { prima: "const pietre = ['opale', 'rubino', 'onice'];\n", v: { r: ['["OPALE","RUBINO","ONICE"]'] } }],
  d: ['Che cosa restituisce forEach?', 'undefined', 'Un array nuovo', 'Il numero degli elementi'],
  perche: '<code>forEach</code> fa qualcosa per ogni elemento, ma non restituisce niente. Per ottenere un <strong>array nuovo</strong>, trasformato, si usa <code>map</code>.',
  ai: ['Ti serve un metodo che costruisca un array nuovo.', '<code>map</code>'] });
versione(22, { titolo: 'Uno solo, grazie', sez: '22.5', prima: 'const pesi = [3, 12, 8, 20];\n', filePrima: 'pesi.js',
  racconto: '«Voglio tutte le pietre sopra i 5 grammi. Me ne dà una e si ferma. È pigro?»',
  codice: 'const pesanti = pesi.find((peso) => peso > 5);\nconsole.log(pesanti);\n', ripara: [['find', 'filter']],
  varianti: [{ v: { r: ['[12,8,20]'] } }, { prima: 'const pesi = [1, 6, 2];\n', v: { r: ['[6]'] } }],
  d: ['Che differenza c\'è tra find e filter?', 'find si ferma al primo, filter li prende tutti', 'find lavora solo con i testi', 'Nessuna'],
  perche: '<code>find</code> restituisce il <strong>primo elemento</strong> che va bene. <code>filter</code> restituisce un <strong>array</strong> con tutti.',
  ai: ['Il metodo fa il suo lavoro, ma è il lavoro sbagliato.', '<code>filter</code>'] });

// ---------- 23 · DOM ----------
versione(23, { titolo: 'Il cancelletto in più', sez: '23.2', pagina: '<h1 id="titolo">…</h1>\n<p>Platea e galleria</p>',
  racconto: '«Il titolo dello spettacolo lo scrive JavaScript. Adesso ci sono tre puntini e un errore che parla di null. Chi è Null? Non è della compagnia.»',
  codice: "const titolo = document.getElementById('#titolo');\ntitolo.innerText = 'Amleto';\n", ripara: [["'#titolo'", "'titolo'"]],
  verifica({ q }) { const t = q('#titolo'); return !t ? 'Il titolo deve restare in pagina.' : t.textContent.trim() === 'Amleto' ? null : 'Il titolo non dice ancora «Amleto».'; },
  d: ['Quando serve il cancelletto?', 'Con querySelector, non con getElementById', 'Con getElementById, non con querySelector', 'Sempre, con gli id'],
  perche: '<code>getElementById</code> vuole solo il nome: sa già che è un id. Il <code>#</code> serve a <code>querySelector</code>, che accetta qualunque selettore CSS.',
  ai: ['<code>null</code> vuol dire che la selezione non ha trovato niente: l\'errore è una riga più su.', 'Togli il cancelletto.'] });
versione(23, { titolo: 'Sempre il primo applauso', sez: '23.7', pagina: '<button id="applaudi">Applaudi</button>\n<p id="conto">0</p>',
  racconto: '«Ogni clic è un applauso. Il pubblico impazzisce, clicca venti volte, e il contatore dice 1. Mi deprime la compagnia.»',
  codice: "document.getElementById('applaudi').addEventListener('click', () => {\n  let applausi = 0;\n  applausi++;\n  document.getElementById('conto').innerText = applausi;\n});\n", ripara: [['document.getElementById(\'applaudi\')', 'let applausi = 0;\ndocument.getElementById(\'applaudi\')'], ['=> {\n  let applausi = 0;\n', '=> {\n']],
  verifica({ q }) { const b = q('#applaudi'), c = q('#conto'); if (c.textContent.trim() !== '0') return 'Prima di qualunque clic il contatore deve dire 0.'; for (let i = 1; i <= 4; i++) { b.click(); if (c.textContent.trim() !== String(i)) return `Dopo ${i} clic il contatore dice ${c.textContent.replace(/</g, '')}.`; } return null; },
  d: ['Che cosa succede a una variabile dichiarata dentro la funzione?', 'Rinasce a ogni clic', 'Resta in memoria tra un clic e l\'altro', 'Diventa globale'],
  perche: 'Ogni clic fa ripartire la funzione, e <code>let applausi = 0</code> ricomincia da capo. Per ricordare tra un clic e l\'altro, la variabile va <strong>fuori</strong>.',
  ai: ['Chi azzera il conto?', 'Sposta <code>let applausi = 0;</code> sopra, fuori dall\'ascoltatore.'] });

// ---------- 24 · Liste e form ----------
versione(24, { titolo: 'La pagina che lampeggia', sez: '24.6', pagina: '<form id="iscrizione">\n  <input id="nome" value="Anna">\n  <button>Iscrivi</button>\n</form>\n<p id="conferma"></p>',
  racconto: '«Uno si iscrive alla gita, la scritta “Benvenuto” compare per un battito di ciglia, e poi la pagina torna vuota. Sembra un fantasma educato.»',
  codice: "const modulo = document.getElementById('iscrizione');\n\nmodulo.addEventListener('submit', (event) => {\n  const nome = document.getElementById('nome').value;\n  document.getElementById('conferma').innerText = `Benvenuto, ${nome}!`;\n});\n", ripara: [['(event) => {\n', '(event) => {\n  event.preventDefault();\n']],
  verifica({ q }) { const f = q('#iscrizione'); q('#nome').value = 'Berto'; const e = new Event('submit', { bubbles: true, cancelable: true }); f.dispatchEvent(e); if (!q('#conferma').textContent.includes('Berto')) return 'Dopo l\'invio deve comparire «Benvenuto, » con il nome scritto nel campo.'; return e.defaultPrevented ? null : 'Il form si invia ancora: la pagina si ricarica e la scritta sparisce.'; },
  d: ['Che cosa fa un form, se nessuno lo ferma?', 'Invia i dati e ricarica la pagina', 'Aspetta una risposta da JavaScript', 'Svuota i campi e basta'],
  perche: 'L\'invio di un form ricarica la pagina. <code>event.preventDefault()</code> ferma questo comportamento, e va scritto per <strong>primo</strong> nell\'ascoltatore.',
  ai: ['L\'evento arriva alla funzione, ma nessuno lo usa.', 'Prima riga dell\'ascoltatore: <code>event.preventDefault();</code>'] });
versione(24, { titolo: 'Letto troppo presto', sez: '24.5', pagina: '<input id="posti">\n<button id="prenota">Prenota</button>\n<p id="esito"></p>',
  racconto: '«Scrivo 4, premo Prenota, e mi dice “Prenotati  posti”. Con un buco in mezzo. Il 4 l\'ho scritto, giuro!»',
  codice: "const posti = document.getElementById('posti').value;\n\ndocument.getElementById('prenota').addEventListener('click', () => {\n  document.getElementById('esito').innerText = `Prenotati ${posti} posti`;\n});\n",
  ripara: [["const posti = document.getElementById('posti').value;\n\n", ''], ["'click', () => {\n", "'click', () => {\n  const posti = document.getElementById('posti').value;\n"]],
  verifica({ q }) { for (const n of ['4', '9']) { q('#posti').value = n; q('#prenota').click(); if (q('#esito').textContent.trim() !== `Prenotati ${n} posti`) return `Con ${n} nel campo la pagina dice «${q('#esito').textContent.replace(/</g, '')}».`; } return null; },
  d: ['Quando viene letto il valore del campo?', 'All\'apertura della pagina, quando è ancora vuoto', 'Ogni volta che si preme il pulsante', 'Mentre si scrive'],
  perche: 'La prima riga viene eseguita appena si apre la pagina, e legge un campo vuoto. <code>.value</code> va letto <strong>dentro</strong> l\'ascoltatore, al momento del clic.',
  ai: ['Il codice è giusto, ma nel momento sbagliato.', 'Sposta la prima riga dentro la funzione del click.'] });

// ---------- 25 · Oggetti ----------
versione(25, { titolo: 'La variabile tra apici', sez: '25.5', prima: "const cornetto = { nome: 'Cornetto', prezzo: 1.2 };\nconst richiesta = 'prezzo';\n", filePrima: 'dati.js',
  racconto: '«Il cliente sceglie che cosa vuole sapere: nome o prezzo. Qualunque cosa chieda, risposta: undefined. Non è cortese.»',
  codice: "console.log(`Risposta: ${cornetto['richiesta']}`);\n", ripara: [["['richiesta']", '[richiesta]']],
  varianti: [{ v: { r: ['Risposta: 1.2'] } }, { prima: "const cornetto = { nome: 'Cornetto vegano', prezzo: 1.5 };\nconst richiesta = 'nome';\n", v: { r: ['Risposta: Cornetto vegano'] } }],
  d: ['Che cosa cerca cornetto[\'richiesta\']?', 'Una chiave che si chiama proprio richiesta', 'La chiave contenuta nella variabile richiesta', 'Il primo valore dell\'oggetto'],
  perche: 'Con gli apici è un <strong>testo fisso</strong>. Senza apici è la <strong>variabile</strong>, e JavaScript usa il suo contenuto come nome della chiave.',
  ai: ['Togli, non aggiungere.', '<code>cornetto[richiesta]</code>'] });
versione(25, { titolo: 'Il menu di oggetti', sez: '25.9', prima: "const menu = [{ nome: 'Tè', prezzo: 2 }, { nome: 'Succo', prezzo: 3 }];\n", filePrima: 'menu.js',
  racconto: '«Ho l\'elenco delle bevande, e lo stampo. Esce <em>object Object</em>, due volte. Nessuno ha mai ordinato un object Object.»',
  codice: 'for (let i = 0; i < menu.length; i++) {\n  console.log(`- ${menu[i]}`);\n}\n', ripara: [['${menu[i]}', '${menu[i].nome}: ${menu[i].prezzo} €']],
  varianti: [{ v: { r: ['- Tè: 2 €', '- Succo: 3 €'] } }, { prima: "const menu = [{ nome: 'Latte', prezzo: 1 }, { nome: 'Orzo', prezzo: 1.5 }, { nome: 'Acqua', prezzo: 1 }];\n", v: { r: ['- Latte: 1 €', '- Orzo: 1.5 €', '- Acqua: 1 €'] } }],
  d: ['Che cosa contiene menu[i]?', 'Un oggetto intero', 'Il nome della bevanda', 'Un numero'],
  perche: '<code>menu[i]</code> è tutta la scheda. Dentro un testo un oggetto diventa <code>[object Object]</code>: serve una sua proprietà, con il punto.',
  ai: ['Prima l\'elemento, poi la proprietà.', 'Ogni riga deve essere così: <code>- Tè: 2 €</code>. Usa <code>menu[i].nome</code> e <code>menu[i].prezzo</code>.'] });

// ---------- 26 · Destructuring e spread ----------
versione(26, { titolo: 'La maiuscola di troppo', sez: '26.3', prima: "const ordine = { cliente: 'Olga', tavolo: 4 };\n", filePrima: 'ordine.js',
  racconto: '«Ho aperto l\'ordine con quella scrittura nuova, con le graffe a sinistra. Il tavolo esce. Il cliente è undefined.»',
  codice: 'const { Cliente, tavolo } = ordine;\nconsole.log(`Tavolo ${tavolo}: ${Cliente}`);\n', ripara: [['{ Cliente', '{ cliente'], ['${Cliente}', '${cliente}']],
  varianti: [{ v: { r: ['Tavolo 4: Olga'] } }, { prima: "const ordine = { cliente: 'Max', tavolo: 9 };\n", v: { r: ['Tavolo 9: Max'] } }],
  d: ['Nel destructuring, i nomi tra graffe che cosa devono essere?', 'I nomi esatti delle chiavi, maiuscole comprese', 'Nomi a piacere, conta l\'ordine', 'I valori delle proprietà'],
  perche: 'Con gli oggetti conta il <strong>nome</strong> della chiave, non la posizione. <code>Cliente</code> non esiste, quindi vale <code>undefined</code>, senza nessun errore.',
  ai: ['Confronta i nomi con quelli in <code>ordine.js</code>.', 'Tutto minuscolo: <code>cliente</code>, in tutti e due i posti.'] });
versione(26, { titolo: 'Il massimo che non è un numero', sez: '26.6', prima: 'const prezzi = [8, 15, 11];\n', filePrima: 'prezzi.js',
  racconto: '«Voglio sapere il piatto più caro. Il computer risponde NaN. Not a Number. Ma sono tutti number!»',
  codice: 'console.log(`Il più caro: ${Math.max(prezzi)} €`);\n', ripara: [['(prezzi)', '(...prezzi)']],
  varianti: [{ v: { r: ['Il più caro: 15 €'] } }, { prima: 'const prezzi = [30, 4];\n', v: { r: ['Il più caro: 30 €'] } }],
  d: ['Che cosa vuole ricevere Math.max?', 'Tanti numeri, separati da virgole', 'Un array di numeri', 'Una stringa'],
  perche: '<code>Math.max</code> vuole i numeri uno per uno. I tre puntini (<strong>spread</strong>) aprono l\'array e glieli passano separati.',
  ai: ['Bisogna «svuotare» l\'array dentro le tonde.', '<code>Math.max(...prezzi)</code>'] });

// ---------- 27 · localStorage ----------
versione(27, { titolo: 'Le preferenze perdute', sez: '27.7', pagina: '<p id="tema">…</p>',
  racconto: '«Salvo le preferenze del lettore: tema scuro, testo grande. Quando le rileggo, il tema è undefined. Le ha mangiate il browser?»',
  codice: "const preferenze = { tema: 'scuro', testo: 'grande' };\nlocalStorage.setItem('preferenze', preferenze);\n\nconst lette = localStorage.getItem('preferenze');\ndocument.getElementById('tema').innerText = `Tema: ${lette.tema}`;\n",
  ripara: [["'preferenze', preferenze)", "'preferenze', JSON.stringify(preferenze))"], ["localStorage.getItem('preferenze')", "JSON.parse(localStorage.getItem('preferenze'))"]],
  verifica({ q }) { const s = localStorage.getItem('preferenze'); if (s === '[object Object]') return 'Nel localStorage c\'è scritto <code>[object Object]</code>: le preferenze sono perse.'; let o; try { o = JSON.parse(s); } catch { return 'Quello che hai salvato non è JSON.'; } return o?.tema !== 'scuro' || o?.testo !== 'grande' ? 'Vanno salvate tutte e due le preferenze.' : q('#tema').textContent === 'Tema: scuro' ? null : `Salvate bene, ma la pagina dice «${q('#tema').textContent}».`; },
  d: ['Che cosa può conservare il localStorage?', 'Solo testo', 'Oggetti e array, così come sono', 'Solo numeri'],
  perche: 'Il localStorage conserva solo <strong>testo</strong>. Un oggetto si trasforma con <code>JSON.stringify</code> quando si salva, e si ricostruisce con <code>JSON.parse</code> quando si legge.',
  ai: ['Servono due passaggi: uno all\'andata, uno al ritorno.', '<code>JSON.stringify(preferenze)</code> quando salvi, <code>JSON.parse( … )</code> quando leggi.'] });
versione(27, { titolo: 'Il primo giorno', sez: '27.3', pagina: '<p id="saluto">…</p>',
  racconto: '«A chi è già venuto dico bentornato, e funziona. Ma ai nuovi la pagina dice “Bentornato, null”. Non è il modo di presentarsi.»',
  codice: "const nome = localStorage.getItem('nome');\ndocument.getElementById('saluto').innerText = `Bentornato, ${nome}!`;\n",
  ripara: [["document.getElementById('saluto').innerText = `Bentornato, ${nome}!`;", "if (nome !== null) {\n  document.getElementById('saluto').innerText = `Bentornato, ${nome}!`;\n} else {\n  document.getElementById('saluto').innerText = 'Benvenuto!';\n}"]],
  varianti: [{ v: { t: 'Benvenuto!' } }, { memoria: { nome: 'Olga' }, v: { t: 'Bentornato, Olga!' } }],
  verifica({ q, v }) { const t = q('#saluto').textContent.trim(); return t === v.t ? null : `La pagina dovrebbe dire «${v.t}», invece dice «${t.replace(/</g, '')}».`; },
  d: ['Che cosa restituisce getItem se la chiave non c\'è?', 'null', 'undefined', 'Una stringa vuota'],
  perche: 'La prima volta la chiave non esiste e <code>getItem</code> dà <code>null</code>. Prima di usare il valore si controlla: <code>if (nome !== null)</code>.',
  ai: ['Serve un <code>if</code>.', 'Se <code>nome</code> non è <code>null</code>, bentornato. Altrimenti scrivi esattamente <code>Benvenuto!</code>'] });

// ---------- 28 · fetch ----------
versione(28, { titolo: 'La busta aperta a metà', sez: '28.9', pagina: '<p id="piatto">…</p>', indirizzo: 'https://api.bar-di-ada.test/oggi', varianti: [{ dati: { piatto: 'Lasagne' }, ritardo: 100 }, { dati: { piatto: 'Parmigiana' }, ritardo: 250 }],
  racconto: '«Il piatto del giorno arriva dal server. Cioè, dovrebbe. La console dice che non può leggere piatto di undefined. Eppure in Network la risposta c\'è!»',
  codice: "fetch('https://api.bar-di-ada.test/oggi')\n  .then((risposta) => { risposta.json(); })\n  .then((dati) => {\n    document.getElementById('piatto').textContent = dati.piatto;\n  });\n", ripara: [['{ risposta.json(); }', 'risposta.json()']],
  verifica({ q, codice }) { const t = q('#piatto').textContent.trim(); return !/fetch\s*\(/.test(codice) ? 'Il piatto deve arrivare dal server, con <code>fetch</code>.' : ['Lasagne', 'Parmigiana'].includes(t) && !codice.includes(t) ? null : 'Nella pagina non c\'è ancora il piatto mandato dal server.'; },
  d: ['Che cosa riceve il secondo .then?', 'Quello che restituisce il primo', 'Sempre i dati del server', 'La risposta, un\'altra volta'],
  perche: 'Con le graffe serve <code>return</code>: senza, il primo <code>.then</code> restituisce <code>undefined</code>, e il secondo riceve quello.',
  ai: ['È la stessa trappola delle arrow function con le graffe.', '<code>(risposta) =&gt; risposta.json()</code>'] });
versione(28, { titolo: 'Il filtro ignorato', sez: '28.7', pagina: '<p id="tavoli">…</p>', varianti: [{ ritardo: 80 }],
  server: (u) => (u.hostname !== 'api.bar-di-ada.test' ? null : u.pathname === '/tavoli' ? { status: 200, corpo: ['sala 1', 'sala 2', 'terrazza 1', 'terrazza 2', 'terrazza 3'].filter((t) => !u.searchParams.get('zona') || t.startsWith(u.searchParams.get('zona'))) } : { status: 404, corpo: [] }),
  racconto: '«Chiedo solo i tavoli in terrazza. In Network leggo 404. Se tolgo il pezzo della zona arrivano tutti e cinque. Io ne voglio tre!»',
  codice: "fetch('https://api.bar-di-ada.test/tavoli&zona=terrazza')\n  .then((risposta) => risposta.json())\n  .then((tavoli) => {\n    document.getElementById('tavoli').textContent = `Trovati: ${tavoli.length}`;\n  });\n", ripara: [['tavoli&zona', 'tavoli?zona']],
  verifica({ q, codice }) { const t = q('#tavoli').textContent; return t === 'Trovati: 3' ? (/zona=terrazza/.test(codice) ? null : 'Il numero è giusto, ma il filtro va chiesto al server.') : `I tavoli in terrazza sono 3, la pagina dice «${t}».`; },
  d: ['Con quale segno comincia la query string?', 'Con il punto interrogativo', 'Con la e commerciale', 'Con il cancelletto'],
  perche: 'La query string comincia con <code>?</code>. La <code>&amp;</code> serve dal secondo parametro in poi: <code>?zona=terrazza&amp;posti=4</code>.',
  ai: ['Il server crede che «tavoli&amp;zona=terrazza» sia il nome della risorsa.', 'Cambia il primo <code>&amp;</code> in <code>?</code>.'] });

// ---------- 29 · Tempo e async ----------
versione(29, { titolo: 'La sveglia impaziente', sez: '29.1', attesa: 900, varianti: [{ attesa: 900, v: { r: ['Treno in arrivo', 'Allontanarsi dalla linea', 'Il treno è qui!'] } }],
  racconto: '«L\'ultimo annuncio deve partire dopo mezzo secondo. Parte subito, secondo in fila. I passeggeri guardano il binario vuoto.»',
  codice: "const annuncia = () => {\n  console.log('Il treno è qui!');\n};\n\nconsole.log('Treno in arrivo');\nsetTimeout(annuncia(), 500);\nconsole.log('Allontanarsi dalla linea');\n", ripara: [['annuncia(), 500', 'annuncia, 500']],
  d: ['Che cosa va passato a setTimeout?', 'La funzione, senza tonde', 'Il risultato della funzione', 'Il testo da stampare'],
  perche: 'Con le tonde la funzione parte <strong>subito</strong>, e a <code>setTimeout</code> arriva <code>undefined</code>. Senza tonde gli consegni la funzione, e la chiama lui quando scade il tempo.',
  ai: ['È lo stesso errore che si fa con <code>addEventListener</code>.', '<code>setTimeout(annuncia, 500);</code>'] });
versione(29, { titolo: 'La promessa al posto del treno', sez: '29.7', pagina: '<p id="binario">…</p>', indirizzo: 'https://orari.test/binario', varianti: [{ dati: { numero: 3 }, ritardo: 100, v: { n: 3 } }, { dati: { numero: 12 }, ritardo: 200, v: { n: 12 } }],
  racconto: '«Il tabellone dice: “Binario undefined”. Ho usato async, ho usato await… uno, almeno.»',
  codice: "const mostraBinario = async () => {\n  const risposta = await fetch('https://orari.test/binario');\n  const dati = risposta.json();\n  document.getElementById('binario').textContent = `Binario ${dati.numero}`;\n};\n\nmostraBinario();\n", ripara: [['= risposta.json()', '= await risposta.json()']],
  verifica({ q, v }) { const t = q('#binario').textContent; return t === `Binario ${v.n}` ? null : `Il tabellone dovrebbe dire «Binario ${v.n}», invece dice «${t}».`; },
  d: ['Che cosa restituisce risposta.json()?', 'Una promessa: va attesa anche lei', 'I dati, subito', 'Un testo in formato JSON'],
  perche: 'Le attese sono <strong>due</strong>: una per la risposta, una per il suo contenuto. Senza il secondo <code>await</code>, <code>dati</code> è una promessa, e non ha nessun <code>numero</code>.',
  ai: ['Quante righe aspettano qualcosa? Quante hanno <code>await</code>?', '<code>const dati = await risposta.json();</code>'] });

// ---------- 30 · API di un LLM ----------
const SERVER_LLM = (u, o) => {
  const no = (status, m) => ({ status, corpo: { error: { message: m } } }); let b; try { b = JSON.parse(String(o.body)); } catch { return no(400, 'il body non è JSON'); }
  if ((o.headers || {}).Authorization !== 'Bearer chiave-di-prova') return no(401, 'chiave mancante o non valida'); if (!Array.isArray(b.messages)) return no(400, 'manca messages');
  return { status: 200, corpo: { choices: [{ message: { role: 'assistant', content: 'Provi il tiramisù.' } }] } };
};
const CONFIG_LLM = "const indirizzo = 'https://llm-finto.test/v1/chat/completions';\nconst chiave = 'chiave-di-prova';\nconst messages = [{ role: 'user', content: 'Un dolce?' }];\nconst risposta = document.getElementById('risposta');\n";
const codiceLlm = (auth, testo) => `const chiedi = async () => {\n  const arrivo = await fetch(indirizzo, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json', Authorization: ${auth} },\n    body: JSON.stringify({ model: 'modello-finto', messages }),\n  });\n  if (!arrivo.ok) {\n    risposta.textContent = \`Errore \${arrivo.status}\`;\n    return;\n  }\n  const dati = await arrivo.json();\n  risposta.textContent = ${testo};\n};\n\nchiedi();\n`;
const LLM = { pagina: '<h1>Barista virtuale</h1>\n<p id="risposta">…</p>', prima: CONFIG_LLM, filePrima: 'config.js', server: SERVER_LLM, varianti: [{ ritardo: 80 }],
  verifica({ q, codice }) { const t = q('#risposta').textContent; return /tiramis/i.test(codice) ? 'La risposta deve arrivare dal server, non dal tuo codice.' : t === 'Provi il tiramisù.' ? null : t.startsWith('Errore') ? `Il server risponde ancora ${t.slice(7)}.` : `La pagina dice «${t}»: la risposta del barista non c'è.`; } };
versione(30, { titolo: 'La parola d\'ordine', sez: '30.5', ...LLM,
  racconto: '«Stavolta è 401. La chiave è quella, l\'ho copiata, non manca una lettera. Perché non mi fa entrare?»',
  codice: codiceLlm('chiave', 'dati.choices[0].message.content'), ripara: [['Authorization: chiave', 'Authorization: `Bearer ${chiave}`']],
  d: ['Che cosa va scritto prima della chiave?', 'La parola Bearer e uno spazio', 'La parola Key e i due punti', 'Niente: basta la chiave'],
  perche: 'L\'intestazione vuole <code>Bearer</code>, uno spazio e poi la chiave. Il 401 dice «non so chi sei»: chiave sbagliata, incompleta, oppure senza <code>Bearer</code>.',
  ai: ['La chiave è giusta, ma si presenta male.', 'Authorization: <code>`Bearer ${chiave}`</code>, con i backtick.'] });
versione(30, { titolo: 'La scatola nella scatola', sez: '30.6', ...LLM,
  racconto: '«In Network la risposta c\'è, bella, completa. In pagina tre puntini, e in console: <em>Cannot read properties of undefined</em>. Sono vicino, me lo sento.»',
  codice: codiceLlm('`Bearer ${chiave}`', 'dati.choices.message.content'), ripara: [['dati.choices.message', 'dati.choices[0].message']],
  d: ['Che cos\'è choices?', 'Un array: serve l\'indice', 'Un oggetto con dentro message', 'Un testo'],
  perche: '<code>choices</code> è un <strong>array</strong> di risposte, anche quando ce n\'è una sola. Il testo sta in <code>dati.choices[0].message.content</code>.',
  ai: ['Segui il percorso un passo alla volta: dopo quale passo c\'è undefined?', '<code>choices[0]</code>'] });

// ---------- 31 · Boolzapp AI ----------
versione(31, { titolo: 'Il ruolo che non esiste', sez: '31.5', prima: "const chat = [{ tipo: 'inviato', testo: 'Ciao' }, { tipo: 'ricevuto', testo: 'Ehi!' }];\n", filePrima: 'messaggi.js',
  racconto: '«L\'agente mi ha scritto il codice per Silvia. Il server lo rifiuta: dice che un ruolo non lo conosce. L\'agente era sicurissimo.»',
  codice: "const perAI = chat.map((messaggio) => ({\n  role: messaggio.tipo === 'inviato' ? 'user' : 'model',\n  content: messaggio.testo,\n}));\nconsole.log(perAI.map((m) => m.role).join(', '));\n", ripara: [["'model'", "'assistant'"]],
  varianti: [{ v: { r: ['user, assistant'] } }, { prima: "const chat = [{ tipo: 'ricevuto', testo: 'Ehi!' }, { tipo: 'inviato', testo: 'Ciao' }, { tipo: 'ricevuto', testo: 'Come va?' }];\n", v: { r: ['assistant, user, assistant'] } }],
  d: ['In questo formato, quali sono i tre ruoli?', 'system, user, assistant', 'system, user, model', 'inviato, ricevuto, bot'],
  perche: '<code>model</code> è il nome usato da un\'altra API. Qui i ruoli sono tre, scritti così: <code>system</code>, <code>user</code>, <code>assistant</code>. È un errore tipico del codice scritto da un agente.',
  ai: ['Uno dei ruoli viene dal formato di un altro servizio.', 'I messaggi di Silvia hanno il ruolo <code>\'assistant\'</code>.'] });
versione(31, { titolo: 'Sta scrivendo… per sempre', sez: '31.7', pagina: '<p>Silvia <small id="stato">Online</small></p>\n<p id="fumetto">…</p>', varianti: [{ ritardo: 80, v: { s: 503 } }, { ritardo: 80, prima: '/* 200 */', v: { s: 200 } }], prima: '/* 503 */', filePrima: 'server.js',
  server: (u, o, cfg) => ({ status: cfg.v.s, corpo: cfg.v.s === 200 ? { testo: 'Eccomi!' } : {} }),
  racconto: '«Silvia sta scrivendo. Da venti minuti. Io aspetto, per educazione. Il server in realtà era spento.»',
  codice: "const stato = document.getElementById('stato');\nconst fumetto = document.getElementById('fumetto');\n\nconst rispondi = async () => {\n  stato.textContent = 'Sta scrivendo...';\n  try {\n    const risposta = await fetch('https://silvia.test/chat');\n    if (!risposta.ok) {\n      throw new Error(`Errore ${risposta.status}`);\n    }\n    const dati = await risposta.json();\n    fumetto.textContent = dati.testo;\n    stato.textContent = 'Online';\n  } catch (errore) {\n    fumetto.textContent = 'Silvia non risponde, riprova più tardi.';\n  }\n};\n\nrispondi();\n",
  ripara: [["    stato.textContent = 'Online';\n", ''], ['riprova più tardi.\';\n  }\n', "riprova più tardi.';\n  }\n  stato.textContent = 'Online';\n"]],
  verifica({ q, v }) { const s = q('#stato').textContent.trim(), f = q('#fumetto').textContent.trim(); if (v.s === 200 ? f !== 'Eccomi!' : !/non risponde/.test(f)) return v.s === 200 ? 'Quando il server risponde, nel fumetto deve esserci il suo testo.' : 'Quando il server è spento il messaggio di errore deve restare.'; return s === 'Online' ? null : `Il server ${v.s === 200 ? 'ha risposto' : 'è spento'}, e lo stato dice ancora «${s}».`; },
  d: ['Perché lo stato non torna Online?', 'La riga è nel try, dopo il punto in cui scatta l\'errore', 'Il catch cancella la pagina', 'Perché manca un await sullo stato'],
  perche: 'Quando scatta l\'errore, il resto del <code>try</code> viene saltato. Quello che deve succedere <strong>comunque</strong> va dopo il <code>try/catch</code>.',
  ai: ['Lo stato deve tornare Online sia quando va bene sia quando va male.', 'Sposta <code>stato.textContent = \'Online\';</code> dopo la graffa che chiude il <code>catch</code>.'] });
