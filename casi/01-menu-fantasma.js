// Il caso del capitolo 28. Storia, indizi e codice sono inventati (GENERATO); l'errore viene dal manuale, sezione 28.10.
// Un caso è solo un oggetto di dati: il motore (motore.js) lo legge e costruisce le schermate.

const CASO_MENU_CODICE = `const indirizzoMenu = 'https://api.bar-di-ada.test/menu';
const lista = document.getElementById('menu');
const contatore = document.getElementById('contatore');

let piatti = [];

fetch(indirizzoMenu)
  .then((risposta) => risposta.json())
  .then((dati) => {
    piatti = dati.piatti;
  });

piatti.forEach((piatto) => {
  lista.innerHTML += \`<li>\${piatto.nome}: \${piatto.prezzo} €</li>\`;
});
contatore.textContent = \`Piatti di oggi: \${piatti.length}\`;
`;

const CASO_MENU_FANTASMA = {
  id: 'menu-fantasma',
  numero: 1,
  capitolo: 28,
  titolo: 'Il menu fantasma',
  sommario: 'Il menu del bar è vuoto, ma il fornitore giura di averlo mandato.',
  argomenti: 'fetch, risposte del server, codice asincrono',
  passiMaestro: 2,

  racconto: `
    <p>Ada, la titolare del bar all'angolo, entra senza bussare e appoggia il telefono sulla tua scrivania.</p>
    <blockquote>«Da ieri il menu del mio sito è vuoto. C'è scritto <em>Piatti di oggi: 0</em>, e i clienti pensano
    che la cucina sia chiusa. Ho chiamato il fornitore che tiene l'elenco dei piatti: giura di averlo mandato.
    Qualcuno mente, e io alle sette apro.»</blockquote>
    <p>Qui sotto c'è la pagina di Ada, così com'è adesso. È vera: il suo codice sta girando in questo momento.</p>`,

  // La pagina di Ada e i dati che il finto server restituisce
  cliente: { nome: 'Ada' }, file: 'script.js', tipo: 'js',
  indirizzo: 'https://api.bar-di-ada.test/menu',
  pagina: '<h1>Bar di Ada</h1><p id="contatore">…</p><ul id="menu"></ul>',
  codice: CASO_MENU_CODICE,
  riparato: CASO_MENU_CODICE.replace('let piatti = [];\n\n', '').replace('    piatti = dati.piatti;\n  });\n\n', '    const piatti = dati.piatti;\n').replace(/piatti\.forEach[\s\S]*$/, (r) => r.trimEnd().split('\n').map((x) => '    ' + x).join('\n') + '\n  });\n'),
  // Secondo controllo: altri piatti e un server più lento, per smascherare le soluzioni "a tempo"
  attesaTesto: 'I piatti ci sono. Ora riprovo con un fornitore lento e un altro menu…',
  varianti: [{ dati: { piatti: [
    { nome: 'Lasagne', prezzo: 9 }, { nome: 'Insalata di farro', prezzo: 8 },
    { nome: 'Toast', prezzo: 5 }, { nome: 'Crostata', prezzo: 4 } ] }, attesa: 600 },
  { ritardo: 2500, attesa: 2600, dati: { piatti: [
    { nome: 'Minestrone', prezzo: 7 }, { nome: 'Parmigiana', prezzo: 10 }, { nome: 'Focaccia', prezzo: 3 },
    { nome: 'Polpette', prezzo: 9 }, { nome: 'Tiramisù', prezzo: 5 } ] } }].map((v) => ({ ...v, v: v.dati })),

  giornale: [
    { titolo: 'Troppi clienti, server in ginocchio', testo: 'Pioggia di 503 in centro. «Non siamo chiusi, siamo pieni», dicono dalla sala macchine.' },
    { titolo: 'Il furgone torna vuoto, ma torna', testo: 'Con una bolla 404 il fornitore ha comunque risposto. Gli autisti: «Non chiamatela mancata consegna».' },
    { titolo: 'Al bar si serve anche durante le consegne', testo: 'Nessuno resta fermo sulla porta ad aspettare il furgone. Il servizio va avanti.' },
    { titolo: 'Cambia una chiave, spariscono i dati', testo: 'Scrive <code>dati.piato</code> e ottiene <code>undefined</code>. «Bastava guardare dentro il JSON.»' }
  ],

  sospettati: [
    { id: 'server', nome: 'Il Server', accusa: 'Si è rotto mentre preparava la risposta',
      luogo: 'network', alibi: 'Nella scheda Network la richiesta ha status <strong>200 OK</strong>. Un server rotto avrebbe risposto con un codice della famiglia 5xx.' },
    { id: 'indirizzo', nome: "L'Indirizzo", accusa: 'È sbagliato: lì il menu non c\'è',
      luogo: 'network', alibi: 'Nella scheda Network lo status è <strong>200</strong>, non 404: a quell\'indirizzo il menu c\'era.' },
    { id: 'rete', nome: 'La Rete', accusa: 'La risposta non è mai arrivata',
      luogo: 'network', alibi: 'La risposta è arrivata in 300 millisecondi, con i dati dentro. Se la rete fosse caduta, in console ci sarebbe un errore rosso.' },
    { id: 'json', nome: 'Il JSON', accusa: 'La chiave letta dal codice non esiste',
      luogo: 'network', alibi: 'Il corpo della risposta ha davvero una chiave <code>piatti</code>, la stessa che il codice legge con <code>dati.piatti</code>.' },
    { id: 'pagina', nome: 'La Pagina', accusa: 'Manca l\'elemento in cui scrivere i piatti',
      luogo: 'elements', alibi: 'In Elements ci sono sia <code>#menu</code> sia <code>#contatore</code>, e il contatore è stato riempito: JavaScript li trova.' },
    { id: 'tempo', nome: 'Il Tempo', accusa: 'Il codice usa i piatti prima che arrivino' }
  ],
  colpevole: 'tempo',

  luoghi: [
    { id: 'network', nome: 'Scheda Network', dove: 'Le consegne in arrivo', foglio: `
      <p>Il registro delle consegne. Una sola richiesta, partita quando la pagina si è aperta.</p>
      <div class="scorri"><table><thead><tr><th>Name</th><th>Method</th><th>Status</th><th>Time</th></tr></thead>
      <tbody><tr><td>menu</td><td>GET</td><td>200 OK</td><td>300 ms</td></tr></tbody></table></div>
      <p>Apri la riga e guardi il corpo della risposta:</p>
<pre>{
  "piatti": [
    { "nome": "Lasagne", "prezzo": 9 },
    { "nome": "Insalata di farro", "prezzo": 8 },
    { "nome": "Toast", "prezzo": 5 },
    { "nome": "Crostata", "prezzo": 4 }
  ]
}</pre>` },
    { id: 'codice', nome: 'script.js', dove: 'Il codice della pagina', codice: true, foglio: `
      <p>Il file che riempie il menu. Leggilo due volte: la prima dall'alto in basso, la seconda chiedendoti
      <strong>quando</strong> parte ogni riga.</p>` },
    { id: 'console', nome: 'Console', dove: 'Gli errori segnalati', foglio: `
      <pre class="vuota">(nessun messaggio)</pre>
      <p>Nessuna riga rossa. Dal punto di vista di JavaScript non c'è niente di rotto: il codice ha fatto
      esattamente quello che c'è scritto.</p>` },
    { id: 'elements', nome: 'Scheda Elements', dove: 'La pagina vista da dentro', foglio: `
<pre>&lt;body&gt;
  &lt;h1&gt;Bar di Ada&lt;/h1&gt;
  &lt;p id="contatore"&gt;Piatti di oggi: 0&lt;/p&gt;
  &lt;ul id="menu"&gt;&lt;/ul&gt;
&lt;/body&gt;</pre>
      <p>La lista c'è, ma è vuota. Nell'HTML di partenza il contatore conteneva solo «…»: qualcuno lo ha riscritto
      con uno zero.</p>` },
    { id: 'microfoni', nome: 'Due microfoni', dove: 'Ascolta il codice mentre gira', microfoni: true, foglio: `
      <p>Nascondi due <code>console.log</code> nel codice di Ada: il microfono <strong>A</strong> subito prima del
      <code>forEach</code>, il microfono <strong>B</strong> dentro il secondo <code>.then</code>, dopo che
      <code>piatti</code> è stato riempito.</p>` },
    { id: 'fornitore', nome: 'Il fornitore', dove: 'Una testimonianza', foglio: `
      <blockquote>«Senta, io l'elenco l'ho mandato. La pagina chiede, io preparo, io spedisco. Ci metto un attimo, ma
      un attimo ci vuole: il furgone mica vola. Se poi quando arrivo hanno già scritto la lavagna, non è affar mio.»</blockquote>` },
    { id: 'commit', nome: 'I commit', dove: 'Che cosa è cambiato ieri', foglio: `
<pre>* Legge i piatti dall'API del fornitore     (ieri)
* Cambia il colore del titolo              (3 giorni fa)
* Prima versione: piatti scritti nel file  (1 settimana fa)</pre>
      <p>Nella prima versione l'array era già pieno, scritto a mano:</p>
<pre>let piatti = [
  { nome: 'Lasagne', prezzo: 9 },
  { nome: 'Toast', prezzo: 5 },
];</pre>
      <p>Il <code>forEach</code> era identico a quello di oggi, e funzionava.</p>` }
  ],
  // Il codice di Ada con i due microfoni
  codiceMicrofoni: CASO_MENU_CODICE
    .replace("    piatti = dati.piatti;\n", "    piatti = dati.piatti;\n    console.log('Microfono B, dentro il .then: piatti =', piatti.length);\n")
    .replace("piatti.forEach(", "console.log('Microfono A, prima del forEach: piatti =', piatti.length);\npiatti.forEach("),
  righeMicrofoni: 2,

  archivio: [
    { cap: 22, ancora: '221-dal-for-al-foreach', nome: '22.1 Dal for al forEach' },
    { cap: 23, ancora: '232-selezionare-prima-trovo-lelemento', nome: "23.2 Selezionare: prima trovo l'elemento" },
    { cap: 28, ancora: '283-la-risposta-e-gli-status-code', nome: '28.3 La risposta e gli status code' },
    { cap: 28, ancora: '288-json-il-formato-delle-api', nome: '28.8 JSON, il formato delle API' },
    { cap: 28, ancora: '289-fetch-e-i-due-then', nome: '28.9 fetch e i due .then' },
    { cap: 28, ancora: '2810-asincrono-il-codice-non-aspetta', nome: '28.10 Asincrono: il codice non aspetta' },
    { cap: 28, ancora: '2811-quando-va-storto-404-e-catch', nome: '28.11 Quando va storto: 404 e .catch' },
    { cap: 28, ancora: '2814-gli-strumenti-network-postman-e-live-server', nome: '28.14 Gli strumenti: Network e gli altri' }
  ],

  proveValide: ['codice', 'microfoni'],
  provaSbagliata: 'Quella pista racconta qualcosa, ma non mostra il colpevole all\'opera. Serve una prova che dica in che punto, o in che momento, vengono usati i piatti.',
  ordine: {
    domanda: 'In che ordine succedono le cose nella pagina di Ada?',
    opzioni: [
      { id: 'a', testo: 'Parte la richiesta, arrivano i piatti, si scrive la lista' },
      { id: 'b', testo: 'Si scrive la lista, parte la richiesta, arrivano i piatti' },
      { id: 'c', testo: 'Parte la richiesta, si scrive la lista, arrivano i piatti' }
    ],
    giusta: 'c',
    sbagliata: 'L\'ordine non torna. Segui il file dall\'alto: quale riga manda la richiesta? E quali righe devono aspettare la risposta?'
  },

  riparazione: 'Il colpevole è stato fermato, ma il menu è ancora vuoto. Correggi il codice in modo che i piatti compaiano <strong>appena arrivano</strong>, che il fornitore sia veloce o lento.',
  aiuti: [
    'Chiediti in quale punto del codice <code>piatti</code> è pieno di sicuro.',
    'Quel punto è dentro il secondo <code>.then</code>, dopo <code>piatti = dati.piatti;</code>.',
    'Sposta lì dentro sia il <code>forEach</code> sia la riga del <code>contatore</code>: tutte e due usano <code>piatti</code>.'
  ],

  // Gira dentro la pagina, dopo il codice dello studente. Restituisce null se va bene, altrimenti un messaggio.
  verifica({ q, qq, v }) {
    const righe = qq('#menu li').map((e) => e.textContent.trim()), contatore = q('#contatore').textContent, n = v.piatti.length;
    const nomi = v.piatti.every((p, i) => (righe[i] || '').includes(p.nome) && righe[i].includes(String(p.prezzo)));
    const contatoreGiusto = (contatore.match(/\d+/g) || []).join() === String(n);
    if (righe.length === 0 && !contatoreGiusto) return 'La lista è ancora vuota: quando viene scritta, i piatti non ci sono.';
    if (righe.length === 0) return 'Il contatore è giusto, ma la lista è vuota. Anche il <code>forEach</code> ha bisogno dei piatti.';
    if (righe.length !== n) return `Nella lista ${righe.length === 1 ? 'c\'è 1 riga' : `ci sono ${righe.length} righe`}, ma i piatti sono ${n}.`;
    if (!nomi) return 'Le righe ci sono, ma non mostrano nome e prezzo di ogni piatto.';
    if (!contatoreGiusto) return `I piatti si vedono, ma il contatore dice «${contatore.replace(/[<>&]/g, '')}». Anche quella riga usa <code>piatti</code>.`;
    return null;
  },
  messaggioVarianti: 'Con il fornitore veloce funziona, ma quando il fornitore è lento (o cambia i piatti) il menu non torna. Non puoi sapere in anticipo quanto aspettare, né scrivere i piatti a mano: usa il punto del codice che parte <em>quando</em> i dati arrivano.',

  soluzione: `
    <p>Il fornitore diceva la verità. Il codice di Ada mandava la richiesta e <strong>non aspettava</strong>: andava
    subito alle righe dopo e scriveva la lista con l'array ancora vuoto. Trecento millisecondi più tardi i piatti
    arrivavano, ma nessuno scriveva più niente.</p>
<pre class="numerato"><span>fetch(indirizzoMenu)</span><span>  .then((risposta) =&gt; risposta.json())</span><span>  .then((dati) =&gt; {</span><span>    const piatti = dati.piatti;</span><span>    piatti.forEach((piatto) =&gt; {</span><span>      lista.innerHTML += \`&lt;li&gt;\${piatto.nome}: \${piatto.prezzo} €&lt;/li&gt;\`;</span><span>    });</span><span>    contatore.textContent = \`Piatti di oggi: \${piatti.length}\`;</span><span>  });</span></pre>
    <ul>
      <li><strong>Riga 1:</strong> parte la richiesta. Il resto del file va avanti senza aspettarla.</li>
      <li><strong>Riga 2:</strong> la risposta è arrivata, <code>.json()</code> la apre e la trasforma in un oggetto.</li>
      <li><strong>Riga 4:</strong> qui i piatti ci sono di sicuro. L'array dichiarato fuori non serve più.</li>
      <li><strong>Righe 5-7:</strong> una riga della lista per ogni piatto.</li>
      <li><strong>Riga 8:</strong> anche il contatore sta dentro, perché usa <code>piatti</code>.</li>
    </ul>
    <p class="fonte"><strong>📘 DAL CORSO</strong> «Tutto quello che usa i dati va scritto <strong>dentro</strong> il secondo
    <code>.then</code>.» (dispensa, citata nella sezione 28.10 del manuale)</p>`,
  piste: [
    ['Scheda Network', 'Scagiona in un colpo solo il Server, l\'Indirizzo, la Rete e il JSON.'],
    ['script.js', 'Mostra il <code>forEach</code> fuori dal <code>.then</code>.']
  ],
  finale: 'Alle sette il bar apre, e sul sito ci sono quattro piatti. Ada ti lascia una fetta di crostata sulla scrivania.'
};

CASI.push(CASO_MENU_FANTASMA);
