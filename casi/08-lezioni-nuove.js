// I casi dei capitoli aggiunti al manuale dopo il 31. Per ogni capitolo nuovo basta scrivere qui: il livello, il palazzo alla Riva Nuova,
// la parte della storia e i totali si aggiornano da soli. 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.
//
// nuovoCaso({
//   id: 'nome-breve', capitolo: 32, titolo: '…', cliente: { nome: '…', abito: '#……', testa: '#……' },
//   breve: 'Nome sull\'insegna',            // corto, sta sopra la porta del palazzo
//   chiacchiera: 'Una battuta del cliente', // quando gli si chiede «Come va?»
//   diario: 'Una pagina di Zero',           // si legge nel diario quando il livello non è più l'ultimo: sugli ultimi due ci sono la vigilia e la lettera finale
//   ritorno: ['Nome', 'mestiere', 'frase'],  // chi torna in città quando il livello è completato, e che cosa dice di quello che hai riparato
//   …                                       // il resto come negli altri casi (vedi 02-web-html-git.js e 00-modello.js)
// });
// versione(32, { … }); versione(32, { … }); // due allenamenti, su altri errori dello stesso capitolo (vedi 06-versioni.js)
//
// Poi, negli altri due file: sfida(32, { … }) in fondo a 09-sfide.js, e domande(32, [ … ]) con almeno cinque righe in fondo a 11-domande.js.


// ---------- Capitolo 32 ----------
// Un terminale finto con node e pnpm: conosce solo i comandi del capitolo 32, e un progetto scaricato senza node_modules
const pnpmFinto = (testo) => {
  const messaggi = [], di = (t, tipo = 'log') => messaggi.push({ tipo, testo: t }), errore = (t) => di(t, 'errore');
  let dentro = false, modules = false, axios = true, numero = false;
  const programmi = { 'ciao.js': () => di('Buongiorno dalla ricevitoria!'), 'estrazione.js': () => { if (modules && axios) { di('Il numero di oggi è 7'); numero = true; } else errore('Error [ERR_MODULE_NOT_FOUND]: Cannot find package \'axios\' imported from /ricevitoria/estrazione.js'); } };
  const installa = () => { if (!modules) di(axios ? 'Packages: +26\ndependencies:\n+ axios 1.22.0' : 'Already up to date'); else di('Already up to date'); modules = true; };
  for (const riga of testo.split('\n').map((r) => r.trim().replace(/^\$\s*/, '')).filter((r) => r && !r.startsWith('#'))) {
    di('$ ' + riga, 'domanda'); const [c, a, b] = riga.split(/\s+/), manca = () => errore('ERR_PNPM_NO_IMPORTER_MANIFEST_FOUND: qui non c\'è nessun package.json');
    if (c === 'cd') { const d = (a || '').replace(/^\.\/|\/$/g, ''); if (d === 'ricevitoria' && !dentro) dentro = true; else if (d === '..' && dentro) dentro = false; else errore(`cd: no such file or directory: ${a || ''}`); }
    else if (c === 'pwd') di(dentro ? '/ricevitoria' : '/');
    else if (c === 'ls' || c === 'dir') di(dentro ? `ciao.js  estrazione.js  ${modules ? 'node_modules  ' : ''}package.json  pnpm-lock.yaml` : 'ricevitoria');
    else if (c === 'node') { if (a === '-v') di('v24.24.0'); else if (!dentro || !programmi[a]) errore(`Error: Cannot find module '${dentro ? '/ricevitoria' : ''}/${a || ''}'`); else programmi[a](); }
    else if (c === 'pnpm') {
      if (a === '-v') { di('12.29.0'); continue; } if (!dentro) { manca(); continue; }
      const nome = a === 'run' ? b : a;
      if (a === 'install' || a === 'i') { if (b) errore('Per aggiungere un pacchetto il comando è pnpm add'); else installa(); }
      else if (a === 'add') { if (b === 'axios') { axios = true; installa(); } else errore('In questo terminale finto l\'unico pacchetto è axios'); }
      else if (a === 'remove') { if (b === 'axios') { axios = false; di('dependencies:\n- axios 1.22.0'); } else errore('Quel pacchetto non c\'è'); }
      else if (nome === 'estrazione' || nome === 'start') { installa(); di(nome === 'start' ? '$ node ciao.js' : '$ node estrazione.js'); programmi[nome === 'start' ? 'ciao.js' : 'estrazione.js'](); } // pnpm 12 controlla e installa prima di uno script
      else errore(`Command "${nome || ''}" not found`);
    }
    else if (c === 'npm') errore('npm error code EBADDEVENGINES\nnpm error EBADDEVENGINES Invalid name "pnpm" does not match "npm" for "packageManager"');
    else if (c === 'sudo') errore('sudo dentro un progetto no: crea file che poi non riesci più a modificare');
    else errore(`${c}: questo terminale finto conosce solo cd, ls, pwd, node e pnpm`);
  }
  return { messaggi, problema: numero ? null : !messaggi.some((m) => /estrazione/.test(m.testo) && m.tipo === 'domanda') ? 'Alla fine va lanciato <code>estrazione.js</code>: è il numero che aspettano tutti.' : modules ? 'I pacchetti ci sono, ma il numero non è uscito. Leggi la risposta all\'ultimo comando, e controlla l\'ordine.' : 'Il numero non è uscito: Node cerca <code>axios</code> e non lo trova.' };
};
nuovoCaso({
  id: 'dispensa-vuota', capitolo: 32, titolo: 'La dispensa vuota', cliente: { nome: 'Egidio', abito: '#4f7f5a', testa: '#8a8f96' },
  breve: 'Ricevitoria Egidio', chiacchiera: 'Il numero di oggi? Se lo sapessi, non farei il ricevitore.',
  diario: 'Un progetto viaggia leggero: porta con sé la lista, non la dispensa. Chi arriva dopo legge la lista e riempie gli scaffali. Anch\'io ti ho lasciato solo la lista.',
  ritorno: ['Corrado', 'postino', 'Da Egidio il numero è tornato a uscire. La lista dei pacchetti c\'era sempre stata, ma nessuno li aveva installati.'],
  sommario: 'Sul computer del nipote il programma funziona. Su quello di Egidio manca un pezzo.', argomenti: 'node_modules, package.json, pnpm install',
  racconto: `<p>Egidio, della ricevitoria, ha scaricato da GitHub il programma scritto dal nipote. Serve a estrarre il numero del giorno.</p>
    <blockquote>«Da lui va. Da me dice <em>Cannot find package 'axios'</em>. Ho telefonato: “Zio, axios c'è, l'ho messo io”.
    L'ho cercato anche sotto il bancone. Qui non c'è nessun axios.»</blockquote>
    <p>Questi sono i comandi che ha scritto nel terminale.</p>`,
  notizia: ['Trasloco riuscito, casa vuota', 'Nel camion c\'era solo l\'elenco dei mobili. «È tutto scritto», dice il traslocatore. «Basta ordinarli di nuovo.»'],
  file: 'Terminale', soloConsole: true,
  codice: 'cd ricevitoria\nnode ciao.js\nnode estrazione.js\n',
  ripara: [['cd ricevitoria\n', 'cd ricevitoria\npnpm install\n']],
  simula: pnpmFinto,
  sospettati: [
    ['dispensa', 'La cartella dei pacchetti', 'node_modules non è mai arrivata, e nessuno l\'ha ricreata'],
    ['node', 'Node', 'Non è installato bene', 'console', '<code>ciao.js</code> parte senza problemi: Node c\'è e funziona.'],
    ['nipote', 'Il nipote', 'Si è dimenticato di aggiungere axios', 'testimone', 'Nel <code>package.json</code> c\'è scritto <code>"axios": "^1.22.0"</code>: lui l\'ha aggiunto davvero.'],
    ['posto', 'La cartella sbagliata', 'Egidio lancia i comandi da un\'altra parte', 'console', 'Il primo programma della stessa cartella viene trovato ed eseguito.']
  ],
  luoghi: {
    codice: '<p>Tre comandi: entra nella cartella, saluta, estrae. Tra l\'arrivo di un progetto e il primo avvio, di solito, ce n\'è un altro.</p>',
    console: '<p>Un programma parte e l\'altro no. La differenza tra i due è una riga: <code>import axios from \'axios\'</code>.</p>',
    testimone: ['Il nipote', 'Al telefono, con la lista in mano', '<blockquote>«L\'ho aggiunto io, lo giuro. Apri il <code>package.json</code> e leggi.»</blockquote><pre>"type": "module",\n"dependencies": {\n  "axios": "^1.22.0"\n}</pre><p>La lista dice che cosa serve. Non è il pacchetto: è il suo nome.</p>'],
    commit: ['La cartella', 'Che cosa è arrivato da GitHub', '<pre>.gitignore\nciao.js\nestrazione.js\npackage.json\npnpm-lock.yaml</pre><p>Nel <code>.gitignore</code> c\'è una riga sola: <code>node_modules</code>.</p>']
  },
  proveValide: ['codice', 'console', 'commit'], provaSbagliata: 'La lista scagiona il nipote, ma non dice che cosa manca qui. Serve una prova di quello che su questo computer non c\'è.',
  domanda: ['Perché node_modules non arriva da GitHub?', 'Sta nel .gitignore: si ricrea dalla lista', 'GitHub la cancella dopo un mese', 'Funziona solo sul computer di chi l\'ha creata', 'Guarda il <code>.gitignore</code> nella cartella: è il nipote che ha scelto di non mandarla, ed è giusto così.'],
  riparazione: 'Aggiungi il comando che manca, al posto giusto, e fai uscire il numero.',
  aiuti: ['Il <code>package.json</code> sa già che cosa serve: bisogna solo dire a pnpm di leggerlo.', 'È il primo comando da dare quando si scarica un progetto, dopo essere entrati nella cartella.', 'Scrivi <code>pnpm install</code>, senza nomi, prima di <code>node estrazione.js</code>.'],
  spiegazione: '<p>Il codice dei pacchetti sta in <code>node_modules</code>, che pesa tanto e non va su GitHub. Viaggiano solo le liste: <code>package.json</code> e <code>pnpm-lock.yaml</code>. <code>pnpm install</code> le legge e riempie la dispensa.</p>',
  righe: [['Riga 2', '<code>pnpm install</code>: dentro la cartella del progetto, e prima di usare axios.']],
  regola: 'Hai scaricato un progetto? Il primo comando è sempre <code>pnpm install</code>.',
  archivio: [{ cap: 32, ancora: '328-nodemodules-non-si-condivide', nome: '32.8 node_modules non si condivide' }, { cap: 32, ancora: '327-aggiungere-un-pacchetto-axios', nome: '32.7 Aggiungere un pacchetto: Axios' }, { cap: 32, ancora: '3212-errori-comuni', nome: '32.12 Errori comuni' }],
  piste: [['Console', 'Un programma parte e l\'altro no: Node è innocente.'], ['La cartella', 'Cinque file, e nessuna cartella dei pacchetti.']],
  finale: '«Il numero di oggi è 7.» Egidio lo scrive sul cartello. Poi telefona al nipote, per dirgli che axios era sotto il bancone.'
});
versione(32, { titolo: 'La virgola di troppo', sez: '32.10', file: 'package.json',
  racconto: '«Ho aggiunto una scorciatoia per l\'estrazione, copiando da una slide. Adesso pnpm non parte più. Dice <em>trailing comma</em>. Non ho messo nessun comma!»',
  codice: '{\n  "name": "ricevitoria",\n  "type": "module",\n  "scripts": {\n    "start": "node ciao.js",\n    "estrazione": "node estrazione.js",\n  }\n}\n', ripara: [['estrazione.js",', 'estrazione.js"']],
  simula(t) { const messaggi = [{ tipo: 'domanda', testo: '$ pnpm estrazione' }], no = (testo, problema) => { messaggi.push({ tipo: 'errore', testo }); return { messaggi, problema }; }; let p; try { p = JSON.parse(t); } catch { return /,\s*[}\]]/.test(t) ? no('ERR_PNPM_PACKAGE_MANIFEST_SERIALIZATION_ERROR: trailing comma', 'C\'è ancora una virgola prima di una graffa che chiude.') : no('ERR_PNPM_PACKAGE_MANIFEST_SERIALIZATION_ERROR', 'Il file non è JSON valido: controlla virgolette doppie, virgole e graffe.'); }
    const s = p?.scripts || {}; if (!s.estrazione) return no('Command "estrazione" not found', 'Lo script <code>estrazione</code> deve restare.'); if (s.estrazione !== 'node estrazione.js' || s.start !== 'node ciao.js') return no('$ ' + s.estrazione, 'I comandi dei due script erano giusti: rimettili com\'erano.');
    messaggi.push({ tipo: 'log', testo: '$ node estrazione.js\nIl numero di oggi è 7' }); return { messaggi, problema: p.type === 'module' ? null : 'Senza <code>"type": "module"</code> il programma non può usare <code>import</code>.' }; },
  d: ['Perché quella virgola ferma pnpm?', 'Il package.json è JSON, e il JSON non la ammette', 'In JavaScript è sempre un errore', 'Gli script vanno scritti in ordine alfabetico'],
  perche: 'Un oggetto JavaScript perdona la virgola dopo l\'ultima voce, il <strong>JSON</strong> no. <em>Trailing comma</em> vuol dire «virgola finale».',
  ai: ['Guarda la fine dell\'ultima riga dentro <code>"scripts"</code>.', 'Dopo l\'ultimo script c\'è subito la graffa che chiude: la virgola va tolta.'] });
versione(32, { titolo: 'Dodici più quattro', sez: '32.4', filePrima: 'il comando: node conto.js 12 4', prima: "const process = { argv: ['/bin/node', '/ricevitoria/conto.js', '12', '4'] };\n",
  racconto: '«Due giocate, dodici euro e quattro euro. Il totale, dice il terminale, è 124. A quel prezzo chiudo e vado al mare.»',
  codice: 'const prima = process.argv[2];\nconst seconda = process.argv[3];\n\nconsole.log(`Totale: ${prima + seconda} €`);\n', ripara: [['= process.argv[2]', '= Number(process.argv[2])'], ['= process.argv[3]', '= Number(process.argv[3])']],
  varianti: [{ v: { r: ['Totale: 16 €'] } }, { prima: "const process = { argv: ['/bin/node', '/ricevitoria/conto.js', '5.5', '3'] };\n", v: { r: ['Totale: 8.5 €'] } }],
  d: ['Che cosa contiene process.argv?', 'Sempre stringhe, anche se scrivi numeri', 'Numeri, se scrivi numeri', 'Solo il nome del file'],
  perche: 'Le parole scritte nel terminale arrivano come <strong>testo</strong>, come da un <code>prompt</code>. Tra due stringhe il <code>+</code> attacca, quindi prima serve <code>Number()</code>.',
  ai: ['Il problema non è il <code>+</code>: è quello che gli arriva.', '<code>Number(process.argv[2])</code>, e lo stesso per il <code>[3]</code>.'] });

// ---------- Capitolo 33 ----------
// jsx: true fa passare il codice dal React in miniatura di jsx.js. La pagina è index.html, con il solo div#root.
const ROOT = '<div id="root"></div>';
const BOTTEGA = 'export default function Insegna() {\n  return (\n    <header className="insegna">\n      <h1>Cornici Ombretta</h1>\n      <p>Aperto dalle 9 alle 18</p>\n    </header>\n  );\n}\n';
nuovoCaso({
  id: 'insegna-minuscola', capitolo: 33, titolo: 'L\'insegna minuscola', cliente: { nome: 'Ombretta', abito: '#7a5fa0', testa: '#c9773f' },
  breve: 'Cornici Ombretta', chiacchiera: 'Una cornice storta si vede. Una cornice vuota, invece, sembra arte moderna.',
  diario: 'Una pagina si costruisce a pezzi, e ogni pezzo ha un nome con la maiuscola. Se lo chiami piano, non si volta nessuno. Tu il mio l\'hai sempre scritto bene.',
  ritorno: ['Elsa', 'pittrice', 'L\'insegna di Ombretta è tornata. Il componente c\'era, ma lo chiamavano con la minuscola e React cercava un tag.'],
  sommario: 'Il componente è scritto bene, ma nella pagina l\'insegna non c\'è.', argomenti: 'componenti, PascalCase, import',
  racconto: `<p>Ombretta fa cornici, e da ieri ha il sito in React. L'ha diviso in componenti, come le hanno insegnato.</p>
    <blockquote>«La frase sotto si vede. L'insegna no. Il file c'è, l'ho importato, l'ho messo al suo posto. Nessuna pagina bianca,
    nessun riquadro rosso. È come una cornice senza il quadro.»</blockquote>`,
  notizia: ['Convocato «rossi», si presenta nessuno', 'All\'appello il maestro legge i cognomi sottovoce. I ragazzi sono tutti in classe, ma non alza la mano nessuno.'],
  file: 'src/App.jsx', tipo: 'js', jsx: true, pagina: ROOT, css: '.insegna{background:#7a5fa0;color:#fff;padding:14px 18px;border-radius:8px;margin-bottom:14px}.insegna h1{margin:0}.insegna p{color:#fff;margin:0}',
  filePrima: 'src/components/Insegna.jsx', prima: BOTTEGA,
  codice: `import Insegna from './components/Insegna.jsx';

export default function App() {
  return (
    <>
      <insegna />
      <p>Cornici su misura, anche per quadri storti.</p>
    </>
  );
}
`,
  ripara: [['<insegna />', '<Insegna />']],
  verifica({ q, messaggi }) {
    if (q('#vite')) return 'Vite non riesce a tradurre il file: leggi il riquadro rosso.';
    if (!q('#root').textContent) return 'La pagina è bianca: leggi la console.';
    if (q('#root insegna')) return 'Nella pagina c\'è un tag <code>&lt;insegna&gt;</code> vuoto: React non ha usato il componente.';
    if (q('#root .insegna h1')?.textContent !== 'Cornici Ombretta') return 'L\'insegna di <code>Insegna.jsx</code> non si vede ancora.';
    if (q('#root').querySelectorAll('.insegna').length !== 1) return 'L\'insegna va messa una volta sola.';
    if (!q('#root').textContent.includes('quadri storti')) return 'La frase sotto l\'insegna deve restare.';
    return messaggi.some((m) => m.tipo === 'errore') ? 'La pagina va bene, ma la console avvisa ancora.' : null;
  },
  sospettati: [
    ['minuscola', 'La minuscola', 'React crede che insegna sia un tag HTML'],
    ['importazione', 'L\'import', 'Il percorso del file è sbagliato', 'console', 'Nessun <code>Failed to resolve import</code>: il file è stato trovato.'],
    ['esportazione', 'Il componente', 'Dentro Insegna.jsx c\'è un errore', 'testimone', 'La funzione ha il nome giusto, <code>export default</code> e un solo elemento esterno.'],
    ['stile', 'Il CSS', 'Nasconde l\'insegna', 'elements', 'Non c\'è niente da nascondere: il titolo dell\'insegna nella pagina non esiste.']
  ],
  luoghi: {
    codice: '<p>Il componente radice. Guarda come viene chiamato il pezzo importato nella prima riga.</p>',
    console: '<p>È un avviso, non un blocco: la pagina va avanti lo stesso. Ma dice tutto.</p>',
    elements: '<p>Cerca l\'insegna dentro <code>#root</code>: che cosa c\'è, al suo posto?</p>',
    testimone: ['Il garzone', 'Ha scritto Insegna.jsx', `<blockquote>«Il componente l\'ho fatto io. Legga pure, capo.»</blockquote><pre>${BOTTEGA.trimEnd().replace(/</g, '&lt;')}</pre><p>Da solo è in ordine.</p>`]
  },
  proveValide: ['codice', 'console', 'elements'], provaSbagliata: 'Il componente da solo è a posto. Serve una prova di come viene chiamato.',
  domanda: ['Come distingue React un componente da un tag HTML?', 'Dall\'iniziale maiuscola', 'Dal fatto che è importato', 'Dallo slash finale', 'L\'import c\'è, e lo slash pure. Eppure nella pagina c\'è un tag vuoto.'],
  riparazione: 'Fai comparire l\'insegna nella pagina.',
  aiuti: ['Il nome nella prima riga e il nome nel tag sono davvero uguali?', 'Un componente si scrive in PascalCase ovunque: funzione, file, import e tag.', 'Nella riga 6 scrivi <code>&lt;Insegna /&gt;</code>.'],
  spiegazione: '<p>Con l\'iniziale minuscola React cerca un tag HTML che si chiama <code>insegna</code>. Non esiste, quindi la pagina mostra un elemento vuoto, e la console avvisa. Con la maiuscola chiama la tua funzione.</p>',
  righe: [['Riga 6', '<code>&lt;Insegna /&gt;</code>: la maiuscola dice a React che è un componente.']],
  regola: 'Un componente si usa come un tag, ma con l\'iniziale <strong>maiuscola</strong>.',
  archivio: [{ cap: 33, ancora: '336-i-componenti', nome: '33.6 I componenti' }, { cap: 33, ancora: '334-il-giro-dei-file', nome: '33.4 Il giro dei file' }, { cap: 33, ancora: '3310-errori-comuni', nome: '33.10 Errori comuni' }],
  piste: [['Console', 'Un tag sconosciuto: l\'import è innocente.'], ['Scheda Elements', 'Un elemento vuoto al posto dell\'insegna.']],
  finale: 'L\'insegna è al suo posto, dritta. Ombretta la guarda a lungo. Poi la storce di un grado: «Così si nota».'
});
versione(33, { titolo: 'La pagina bianca', sez: '33.7', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  racconto: '«Volevo mettere in vetrina la cornice del mese. Ho creato la sua scheda, l\'ho messa tra le graffe, e il sito è sparito. Tutto. Bianco.»',
  codice: "export default function App() {\n  const cornice = { nome: 'Barocca', prezzo: 45 };\n\n  return (\n    <main>\n      <h1>La cornice del mese</h1>\n      <p>{cornice}</p>\n    </main>\n  );\n}\n",
  ripara: [['<p>{cornice}</p>', '<p>{cornice.nome}: {cornice.prezzo} €</p>']],
  verifica({ q }) { const t = q('#root').textContent; return q('#vite') ? 'Vite non riesce a tradurre il file: leggi il riquadro rosso.' : !t ? 'La pagina è ancora bianca: leggi la console.' : !q('#root h1') ? 'Il titolo deve restare.' : t.includes('Barocca') && t.includes('45') ? null : 'Nella vetrina devono leggersi il nome e il prezzo della cornice.'; },
  d: ['Che cosa non si può stampare tra le graffe?', 'Un oggetto intero', 'Un numero', 'Il risultato di un calcolo'],
  perche: 'React sa scrivere testi e numeri. Davanti a un <strong>oggetto</strong> intero si ferma, e la pagina diventa bianca: si stampano le sue proprietà, una per una.',
  ai: ['La console elenca le chiavi dell\'oggetto: scegli quelle da mostrare.', '<code>{cornice.nome}</code> e <code>{cornice.prezzo}</code>, ognuna con le sue graffe.'] });
versione(33, { titolo: 'Due quadri, nessuna parete', sez: '33.8', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  racconto: '«Un titolo e una riga sotto: più semplice di così! Invece un riquadro rosso mi dice che gli elementi <em>adiacenti</em> vanno <em>avvolti</em>. Come i cioccolatini?»',
  codice: 'export default function App() {\n  return (\n    <h1>Mostra di cornici</h1>\n    <p>Ingresso libero, uscita pure.</p>\n  );\n}\n',
  ripara: [['    <h1>Mostra di cornici</h1>\n    <p>Ingresso libero, uscita pure.</p>\n', '    <>\n      <h1>Mostra di cornici</h1>\n      <p>Ingresso libero, uscita pure.</p>\n    </>\n']],
  verifica({ q }) { const r = q('#root'); return q('#vite') ? 'Vite non riesce ancora a tradurre il file: leggi il riquadro rosso.' : !r.textContent ? 'La pagina è bianca: leggi la console.' : r.querySelector('h1')?.textContent !== 'Mostra di cornici' || !r.querySelector('p') ? 'Il titolo e la riga sotto devono esserci tutti e due.' : r.querySelector('h1 p') ? 'La riga è finita dentro il titolo: serve un contenitore che li tenga insieme.' : null; },
  d: ['Quanti elementi esterni può restituire un componente?', 'Uno solo', 'Al massimo due', 'Quanti ne vuoi'],
  perche: 'Un componente restituisce <strong>un solo</strong> elemento esterno. Il Fragment, <code>&lt;&gt;…&lt;/&gt;</code>, tiene insieme gli altri senza aggiungere niente alla pagina.',
  ai: ['Serve un contenitore attorno ai due elementi.', 'Apri con <code>&lt;&gt;</code> prima del titolo e chiudi con <code>&lt;/&gt;</code> dopo il paragrafo.'] });

// ---------- Capitolo 34 ----------
// Liste, key, props, default e rendering condizionale, con il React in miniatura di jsx.js (che ora conosce anche key e children).
const GUSTI = "// I gusti della vetrina: un array di oggetti, ognuno con un id diverso\nconst gusti = [\n  { id: 1, nome: 'Pistacchio', prezzo: 2.5 },\n  { id: 2, nome: 'Nocciola', prezzo: 2.5 },\n  { id: 3, nome: 'Fragola', prezzo: 2 },\n  { id: 4, nome: 'Limone', prezzo: 2 },\n];\n\nexport default gusti;\n";
nuovoCaso({
  id: 'vetrina-vuota', capitolo: 34, titolo: 'La vetrina vuota', cliente: { nome: 'Gemma', abito: '#3f9e8a', testa: '#6b3e26' },
  breve: 'Gelati Gemma', chiacchiera: 'Il gelato si scioglie, il menu no. Il mio, a quanto pare, non arriva nemmeno a sciogliersi.',
  diario: 'Una lista si scrive una volta sola, e poi si ripete da sé, una riga per ogni cosa. Ma se la mano che la scrive non consegna niente, resta il foglio bianco, e nessuno protesta. Le cose che mancano in silenzio sono le più difficili da trovare.',
  ritorno: ['Rebecca', 'cameriera', 'Da Gemma la vetrina dei gusti è piena. La funzione di map lavorava, ma con le graffe e senza return non consegnava niente.'],
  sommario: 'I dati ci sono, la console tace, ma la vetrina dei gusti è vuota.', argomenti: 'map, liste in JSX, tonde e graffe dopo la freccia',
  racconto: `<p>Gemma ha una gelateria e un sito in React. Ieri ha messo i gusti in un file a parte, come si fa: un array di oggetti, e un <code>map</code> che li disegna.</p>
    <blockquote>«Il titolo c'è. La vetrina no. Niente pagina bianca, niente riquadro rosso, niente di niente in console. Se ci fosse un errore, almeno saprei con chi prendermela.»</blockquote>`,
  notizia: ['Il cameriere prende le ordinazioni e non le porta', 'Annota tutto con cura, tavolo per tavolo. In cucina però non arriva nessun foglietto: li tiene in tasca.'],
  file: 'src/App.jsx', tipo: 'js', jsx: true, pagina: ROOT, css: 'body{font-family:system-ui,sans-serif}.vetrina{list-style:none;padding:0;display:grid;gap:8px}.vetrina li{background:#e8f6f2;border-left:6px solid #3f9e8a;border-radius:8px;padding:10px 14px}',
  filePrima: 'src/dati/gusti.js', prima: GUSTI,
  codice: `import gusti from './dati/gusti.js';

export default function App() {
  console.log(gusti.length);

  return (
    <main>
      <h1>Gelati Gemma</h1>
      <ul className="vetrina">
        {gusti.map((gusto) => {
          <li key={gusto.id}>{gusto.nome}: {gusto.prezzo.toFixed(2)} €</li>;
        })}
      </ul>
    </main>
  );
}
`,
  ripara: [['{gusti.map((gusto) => {\n          <li', '{gusti.map((gusto) => (\n          <li'], ['€</li>;\n        })}', '€</li>\n        ))}']],
  verifica({ q, messaggi }) {
    if (q('#vite')) return 'Vite non riesce a tradurre il file: leggi il riquadro rosso.';
    if (!q('#root').textContent) return 'La pagina è bianca: leggi la console.';
    if (!q('#root h1')) return 'Il titolo deve restare.';
    const voci = [...q('#root').querySelectorAll('.vetrina li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim());
    if (!voci.length) return 'La vetrina è ancora vuota.';
    if (voci.length !== 4) return `Nella vetrina ci sono ${voci.length} gusti: devono essere i quattro del file.`;
    if (voci[0] !== 'Pistacchio: 2.50 €' || voci[2] !== 'Fragola: 2.00 €') return `Ogni gusto deve mostrare nome e prezzo, come prima: <em>Pistacchio: 2.50 €</em>. Ora si legge «${voci[0].replace(/</g, '&lt;')}».`;
    return messaggi.some((m) => m.tipo === 'errore') ? 'La vetrina è piena, ma la console avvisa ancora.' : null;
  },
  sospettati: [
    ['graffe', 'Le graffe della freccia', 'La funzione dentro map non restituisce niente'],
    ['dati', 'Il file dei gusti', 'I gusti non arrivano nel componente', 'console', 'La console scrive <code>4</code>: l\'array è arrivato, intero.'],
    ['chiave', 'La key', 'Una key sbagliata nasconde le voci', 'testimone', 'Una key che manca o si ripete fa protestare la console, ma non toglie niente dalla pagina. E qui la console tace.'],
    ['stile', 'Il CSS', 'Le voci ci sono, ma non si vedono', 'elements', 'La lista nella pagina è vuota davvero: dentro la <code>ul</code> non c\'è nessun <code>li</code> da nascondere.']
  ],
  luoghi: {
    codice: '<p>Il componente: guarda bene che cosa c\'è subito dopo la freccia del <code>map</code>, e che cosa manca dentro.</p>',
    console: '<p>Un solo numero, e nessun avviso. Anche il silenzio è un indizio.</p>',
    elements: '<p>Cerca le voci dentro <code>#root</code>: che cosa c\'è nella <code>ul</code>?</p>',
    testimone: ['Il garzone', 'Ha scritto il file dei gusti', `<blockquote>«I gusti li ho messi io, con un id ciascuno. Le key, sa, servono a React per riconoscerli: se mancano lui brontola, ma li disegna lo stesso.»</blockquote><pre>${GUSTI.trimEnd().replace(/</g, '&lt;')}</pre>`]
  },
  proveValide: ['codice', 'console', 'elements'], provaSbagliata: 'Questo scagiona qualcuno, ma non dice perché la lista resta vuota.',
  domanda: ['Perché la lista resta vuota senza errori?', 'Con le graffe dopo la freccia serve return: map produce undefined', 'La key fa sparire gli elementi', 'map ha svuotato l\'array dei gusti', 'La console dice 4 e non protesta: i dati ci sono, e la key non c\'entra.'],
  riparazione: 'Riempi la vetrina con i quattro gusti, nome e prezzo.',
  aiuti: ['La funzione dentro <code>map</code> che cosa restituisce, alla fine di ogni giro?', 'Dopo la freccia: con le tonde il JSX viene restituito da solo, con le graffe serve <code>return</code>.', 'Cambia <code>{</code> e <code>}</code> della freccia in <code>(</code> e <code>)</code>, e togli il punto e virgola dopo <code>&lt;/li&gt;</code>. Oppure scrivi <code>return</code> davanti alla <code>&lt;li&gt;</code>.'],
  spiegazione: '<p>Con le graffe dopo la freccia la funzione ha un corpo, e senza <code>return</code> non restituisce niente: <code>map</code> produce quattro <code>undefined</code>, e React non disegna <code>undefined</code>. Nessun errore, solo una lista vuota. Con le tonde il JSX viene restituito da solo.</p>',
  righe: [['Righe 10-12', '<code>(gusto) =&gt; ( &lt;li …&gt;…&lt;/li&gt; )</code>: le tonde restituiscono la voce a ogni giro.']],
  regola: 'Nel <code>map</code> del JSX: tonde dopo la freccia, oppure graffe <strong>con</strong> <code>return</code>.',
  archivio: [{ cap: 34, ancora: '342-map-dai-dati-agli-elementi', nome: '34.2 map: dai dati agli elementi' }, { cap: 34, ancora: '343-la-key-unetichetta-per-ogni-elemento', nome: '34.3 La key' }, { cap: 34, ancora: '3413-errori-comuni', nome: '34.13 Errori comuni' }],
  piste: [['Console', 'I dati arrivano, e nessuno protesta.'], ['Scheda Elements', 'Una lista senza voci.']],
  finale: 'La vetrina si riempie, quattro gusti in fila. Gemma ne assaggia uno per controllare. Poi un altro, per sicurezza.'
});
versione(34, { titolo: 'Il prezzo tra virgolette', sez: '34.6', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  filePrima: 'src/components/CartellinoGusto.jsx', prima: 'export default function CartellinoGusto({ nome, prezzo }) {\n  return (\n    <li className="gusto">\n      {nome}: {prezzo.toFixed(2)} €\n    </li>\n  );\n}\n',
  racconto: '«Due cartellini, scritti uguali. Quello della fragola funziona. Quello del pistacchio mi fa sparire tutta la vetrina, fragola compresa.»',
  codice: "import CartellinoGusto from './components/CartellinoGusto.jsx';\n\nexport default function App() {\n  return (\n    <ul>\n      <CartellinoGusto nome=\"Pistacchio\" prezzo=\"2.5\" />\n      <CartellinoGusto nome=\"Fragola\" prezzo={2} />\n    </ul>\n  );\n}\n",
  ripara: [['prezzo="2.5"', 'prezzo={2.5}']],
  verifica({ q }) { const t = q('#root').textContent.replace(/\s+/g, ' '); return q('#vite') ? 'Vite non riesce a tradurre il file: leggi il riquadro rosso.' : !t.trim() ? 'La pagina è ancora bianca: leggi la console.' : !t.includes('Pistacchio: 2.50 €') ? 'Il cartellino del pistacchio deve mostrare <em>Pistacchio: 2.50 €</em>.' : !t.includes('Fragola: 2.00 €') ? 'Il cartellino della fragola deve restare com\'era.' : null; },
  d: ['Che cosa arriva al componente con prezzo="2.5"?', 'Una stringa', 'Un numero', 'undefined'],
  perche: 'Tra virgolette il valore è sempre una <strong>stringa</strong>, e le stringhe non hanno <code>toFixed</code>: il componente si rompe, e con lui tutta la pagina. Numeri, booleani e variabili si passano tra graffe.',
  ai: ['La console dice <code>toFixed is not a function</code>: quale prezzo è arrivato come testo?', 'Scrivi <code>prezzo={2.5}</code>, come per la fragola.'] });
versione(34, { titolo: 'Lo zero sul cartellino', sez: '34.10', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  racconto: '«Accanto a ogni gusto scrivo quante vaschette restano. Quando una è finita, invece di non scrivere niente, compare uno zero tutto solo. I clienti pensano che costi zero.»',
  codice: "export default function App() {\n  const vaschette = [\n    { id: 1, gusto: 'Cioccolato', rimaste: 3 },\n    { id: 2, gusto: 'Menta', rimaste: 0 },\n  ];\n\n  return (\n    <ul>\n      {vaschette.map((vaschetta) => (\n        <li key={vaschetta.id}>\n          {vaschetta.gusto} {vaschetta.rimaste && <span>· ancora {vaschetta.rimaste}</span>}\n        </li>\n      ))}\n    </ul>\n  );\n}\n",
  ripara: [['{vaschetta.rimaste && ', '{vaschetta.rimaste > 0 && ']],
  verifica({ q }) { const li = [...q('#root').querySelectorAll('li')].map((x) => x.textContent.replace(/\s+/g, ' ').trim()); return q('#vite') ? 'Vite non riesce a tradurre il file: leggi il riquadro rosso.' : li.length !== 2 ? 'Le due vaschette devono restare nella lista.' : li[1] !== 'Menta' ? `Accanto alla menta si legge ancora «${li[1].replace(/</g, '&lt;')}»: lì non deve comparire niente.` : li[0] !== 'Cioccolato · ancora 3' ? 'Il cioccolato deve ancora dire quante vaschette restano.' : null; },
  d: ['Perché accanto alla menta compare uno 0?', '&& restituisce lo 0, e React stampa i numeri', 'Manca una key', 'La menta non è nell\'array'],
  perche: '<code>&&</code> restituisce il primo valore falso. Se è <code>false</code> React non disegna niente, ma se è il numero <strong>0</strong> lo stampa. Con i numeri si scrive la condizione intera: <code>rimaste &gt; 0 &&</code>.',
  ai: ['Che cosa restituisce <code>0 && qualcosa</code>?', 'Scrivi una condizione che vale <code>true</code> o <code>false</code>: <code>vaschetta.rimaste &gt; 0 &&</code>.'] });

// ---------- Capitolo 35 ----------
// Eventi e useState: il React in miniatura di jsx.js ora ha i click, lo stato e gli stessi errori di React 19.
nuovoCaso({
  id: 'fila-invisibile', capitolo: 35, titolo: 'La fila invisibile', cliente: { nome: 'Isotta', abito: '#c8506e', testa: '#2f2a3a' },
  breve: 'La giostra di Isotta', chiacchiera: 'La mia giostra gira benissimo. È la fila davanti che, a sentire il tabellone, non esiste.',
  diario: 'Cambiare una cosa non basta: bisogna che qualcuno se ne accorga. Si può scrivere sul foglio vecchio quanto si vuole, ma chi guarda vede lo stesso foglio e tira dritto. Per farsi notare ne serve uno nuovo.',
  ritorno: ['Fosca', 'bigliettaia', 'Da Isotta il tabellone segna la fila vera. L\'array cresceva, ma con push era sempre lo stesso, e React non ridisegnava.'],
  sommario: 'La console conta le persone in fila, il tabellone dice sempre zero.', argomenti: 'useState, array nello stato, push e spread',
  racconto: `<p>Isotta ha una giostra con i cavalli di legno e un tabellone in React. A ogni persona che arriva si preme un pulsante, e la fila si allunga. Dovrebbe.</p>
    <blockquote>«Premo, premo, e il tabellone dice zero. Ma la console le persone le conta: una, due… Allora la fila esiste! Perché la vedo solo io?»</blockquote><p>La pagina è vera: premi i pulsanti anche tu.</p>`,
  notizia: ['Il registro è pieno, la bacheca è vuota', 'L\'usciere annota ogni ospite sul registro di sempre. In bacheca nessuno appende niente: «È lo stesso registro di ieri», dicono.'],
  file: 'src/App.jsx', tipo: 'js', jsx: true, pagina: ROOT, css: 'body{font-family:system-ui,sans-serif}button{font:inherit;padding:8px 14px;margin:0 6px 10px 0}.fila{padding-left:24px}.conto{font-size:20px;font-weight:700;color:#c8506e}',
  codice: `import { useState } from 'react';

export default function App() {
  const [fila, setFila] = useState([]);

  function aggiungi(chi) {
    const persona = { numero: fila.length + 1, chi };
    fila.push(persona);
    console.log('In fila: ' + fila.length);
    setFila(fila);
  }

  return (
    <main>
      <h1>La giostra di Isotta</h1>
      <button onClick={() => aggiungi('Bambino')}>Arriva un bambino</button>
      <button onClick={() => aggiungi('Adulto')}>Arriva un adulto</button>
      <p className="conto">Persone in fila: {fila.length}</p>
      <ol className="fila">
        {fila.map((persona) => (
          <li key={persona.numero}>{persona.chi}</li>
        ))}
      </ol>
    </main>
  );
}
`,
  ripara: [["    fila.push(persona);\n    console.log('In fila: ' + fila.length);\n    setFila(fila);", '    setFila([...fila, persona]);']],
  async esamina({ q, qq, aspetta }) { const b = qq('#root button'); if (b.length < 2) return 'I pulsanti non ci sono.'; b[0].click(); await aspetta(20); qq('#root button')[1]?.click(); await aspetta(20); return `Dopo due click, uno per pulsante:\n${q('#root .conto')?.outerHTML || ''}\n${q('#root .fila')?.outerHTML || ''}`; },
  async verifica({ q, qq, messaggi, aspetta }) {
    if (q('#vite')) return 'Vite non riesce a tradurre il file: leggi il riquadro rosso.';
    if (!q('#root').textContent) return 'La pagina è bianca: leggi la console.';
    const premi = async (t) => { const b = qq('#root button').find((x) => x.textContent.includes(t)); if (!b) return false; b.click(); await aspetta(20); return true; };
    const voci = () => qq('#root .fila li').map((x) => x.textContent.trim()), prima = voci().length;
    if (!await premi('bambino') || !await premi('adulto')) return q('#root').textContent ? 'I due pulsanti devono restare.' : 'Dopo un click la pagina diventa bianca: leggi la console.';
    const dopo = voci();
    if (dopo.length === prima) return 'Ho premuto i due pulsanti, e la fila sul tabellone non si è mossa.';
    if (dopo.length !== prima + 2) return `Dopo altri due arrivi in fila devono esserci ${prima + 2} persone, non ${dopo.length}: le persone di prima non devono sparire.`;
    if (dopo[prima] !== 'Bambino' || dopo[prima + 1] !== 'Adulto') return 'Chi arriva va in fondo alla fila, con la sua scritta.';
    if (!q('#root .conto')?.textContent.includes(String(dopo.length))) return 'Il conto sul tabellone deve essere uguale alle persone in fila.';
    return messaggi.some((m) => m.tipo === 'errore') ? 'La fila si muove, ma la console avvisa ancora.' : null;
  },
  sospettati: [
    ['push', 'Il push', 'Lo stato riceve lo stesso array di prima'],
    ['click', 'I pulsanti', 'Il click non arriva alla funzione', 'console', 'A ogni click la console scrive una riga: la funzione parte, eccome.'],
    ['map', 'La lista', 'Il map non disegna le persone', 'testimone', 'Con una fila già piena il <code>map</code> disegna tutti. È la fila nuova che non gli arriva.'],
    ['stile', 'Il CSS', 'Le persone ci sono, ma non si vedono', 'elements', 'Nella pagina la <code>ol</code> è vuota davvero, e il conto dice 0: non c\'è niente da nascondere.']
  ],
  luoghi: {
    codice: '<p>Guarda dentro <code>aggiungi</code>: che cosa succede all\'array, e che cosa riceve <code>setFila</code>?</p>',
    console: '<p>Due click, due righe. La fila cresce, almeno qui.</p>',
    elements: '<p>La pagina dopo gli stessi due click. Confrontala con la console.</p>',
    testimone: ['Il macchinista', 'Ha provato il tabellone', '<blockquote>«Ieri, per prova, ho messo due nomi già dentro <code>useState</code>: si vedevano tutti e due. Poi ho premuto il pulsante e niente, sempre due. Il tabellone, se gli porti lo stesso foglio di prima, non alza nemmeno gli occhi.»</blockquote>']
  },
  proveValide: ['codice', 'console', 'elements'], provaSbagliata: 'Questo scagiona qualcuno, ma non dice perché il tabellone resta fermo.',
  domanda: ['Perché la pagina non cambia, se l\'array cresce?', 'push modifica lo stesso array: React non vede differenze e non ridisegna', 'setFila funziona solo con i numeri', 'Manca una key nella lista', 'La console conta, quindi la funzione parte e l\'array cresce. Il problema è che cosa vede React.'],
  riparazione: 'Fai in modo che ogni persona che arriva compaia nella fila.',
  aiuti: ['React confronta quello che dai a <code>setFila</code> con quello che aveva. Dopo un <code>push</code>, è un array diverso?', 'Serve un array nuovo, con le persone di prima più quella appena arrivata: lo spread.', 'Al posto delle tre righe con <code>push</code>, <code>console.log</code> e <code>setFila(fila)</code>: <code>setFila([...fila, persona]);</code>'],
  spiegazione: '<p><code>push</code> aggiunge la persona all\'array che c\'è già, e a <code>setFila</code> arriva <strong>lo stesso array</strong>. React lo confronta con quello di prima, vede che è lo stesso e non ridisegna. Nessun errore: solo una pagina ferma. Lo spread <code>[...fila, persona]</code> crea un array nuovo, e React se ne accorge.</p>',
  righe: [['Riga 8', '<code>setFila([...fila, persona])</code>: le persone di prima, più quella nuova, in un array nuovo.']],
  regola: 'Array nello stato: si crea un array <strong>nuovo</strong> con lo spread. Mai <code>push</code>.',
  archivio: [{ cap: 35, ancora: '359-array-nello-stato-spread-mai-push', nome: '35.9 Array nello stato' }, { cap: 35, ancora: '354-usestate', nome: '35.4 useState' }, { cap: 35, ancora: '3514-errori-comuni', nome: '35.14 Errori comuni' }],
  piste: [['Console', 'La fila cresce a ogni click.'], ['Scheda Elements', 'La stessa fila, nella pagina, è vuota.']],
  finale: 'Il tabellone si aggiorna a ogni arrivo. Isotta lo guarda salire e si mette in fila anche lei: «Solo per vedere se conta giusto».'
});
versione(35, { titolo: 'La campana che suona da sola', sez: '35.2', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  racconto: '«La campana annuncia il giro numero tre, quando premo io. Invece ha suonato appena ho aperto la pagina, e adesso che premo sta zitta. Si sarà offesa.»',
  codice: "export default function App() {\n  function annuncia(giro) {\n    console.log(`Giro numero ${giro}: si parte!`);\n  }\n\n  return (\n    <main>\n      <h1>La giostra di Isotta</h1>\n      <button onClick={annuncia(3)}>Suona la campana</button>\n    </main>\n  );\n}\n",
  ripara: [['onClick={annuncia(3)}', 'onClick={() => annuncia(3)}']],
  async verifica({ q, messaggi, aspetta }) { const suoni = () => messaggi.filter((m) => m.tipo === 'log').map((m) => m.testo); if (q('#vite')) return 'Vite non riesce a tradurre il file: leggi il riquadro rosso.'; if (!q('#root button')) return 'Il pulsante deve restare.'; if (suoni().length) return 'La campana suona ancora da sola, prima di ogni click.'; q('#root button').click(); await aspetta(20); const s = suoni(); return !s.length ? 'Adesso la campana non suona da sola, ma nemmeno quando premo.' : s.length > 1 ? 'Un click, un suono solo.' : s[0] !== 'Giro numero 3: si parte!' ? `Premendo si legge «${s[0].replace(/</g, '&lt;')}», e non il giro numero 3.` : null; },
  d: ['Che cosa riceve onClick con {annuncia(3)}?', 'Il risultato della funzione, già eseguita', 'La funzione, da eseguire al click', 'Il numero 3'],
  perche: 'Con le tonde la funzione parte <strong>subito</strong>, mentre React disegna, e a <code>onClick</code> arriva <code>undefined</code>. Se serve un valore si avvolge la chiamata in una freccia: <code>() =&gt; annuncia(3)</code>.',
  ai: ['A <code>onClick</code> serve una funzione, non il suo risultato.', 'Avvolgi la chiamata in una arrow function: <code>onClick={() =&gt; annuncia(3)}</code>.'] });
versione(35, { titolo: 'Il contagiri fermo', sez: '35.3', jsx: true, file: 'src/App.jsx', pagina: ROOT,
  racconto: '«Ogni giro premo il pulsante, e il contagiri dovrebbe salire. In console sale. Sul cartello, zero. I cavalli cominciano a sentirsi presi in giro.»',
  codice: "export default function App() {\n  let giri = 0;\n\n  function nuovoGiro() {\n    giri = giri + 1;\n    console.log(giri);\n  }\n\n  return (\n    <main>\n      <p>Giri: {giri}</p>\n      <button onClick={nuovoGiro}>Un altro giro</button>\n    </main>\n  );\n}\n",
  ripara: [['export default', "import { useState } from 'react';\n\nexport default"], ['let giri = 0;', 'const [giri, setGiri] = useState(0);'], ['    giri = giri + 1;\n    console.log(giri);\n', '    setGiri(giri + 1);\n']],
  async verifica({ q, aspetta }) { const c = () => (q('#root p')?.textContent || '').replace(/\s+/g, ' ').trim(); if (q('#vite')) return 'Vite non riesce a tradurre il file: leggi il riquadro rosso.'; if (!q('#root').textContent) return 'La pagina è bianca: leggi la console.'; if (c() !== 'Giri: 0') return `Prima di ogni click il cartello deve dire «Giri: 0», non «${c().replace(/</g, '&lt;')}».`; for (let i = 1; i <= 3; i++) { if (!q('#root button')) return 'Il pulsante è sparito: leggi la console.'; q('#root button').click(); await aspetta(20); if (c() !== `Giri: ${i}`) return `Dopo ${i} click il cartello dice «${c().replace(/</g, '&lt;')}».`; } return null; },
  d: ['Perché il cartello resta a 0?', 'React non sa che una variabile normale è cambiata', 'let non si può modificare', 'Manca innerText nella funzione'],
  perche: 'Una variabile normale cambia senza che React lo sappia, e la pagina non viene ridisegnata. Lo <strong>stato</strong> sì: <code>setGiri</code> cambia il valore e fa ridisegnare il componente.',
  ai: ['Il numero deve stare nello stato: <code>import { useState } from \'react\';</code> in cima al file.', '<code>const [giri, setGiri] = useState(0);</code> al posto di <code>let</code>, e nella funzione <code>setGiri(giri + 1);</code>.'] });
