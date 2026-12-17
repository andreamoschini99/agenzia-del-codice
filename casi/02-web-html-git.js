// Capitoli 1, 2 e 3. 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.

// ---------- Livello 0: il caso del tutorial. capitolo: 0 vuol dire che non conta per le stelle e non ha allenamenti ----------
nuovoCaso({
  id: 'sito-traslocato', capitolo: 0, chiacchiera: 'La pizza è pronta in sei minuti. Il DNS no.', titolo: 'Il sito traslocato', cliente: { nome: 'Gino', abito: '#a8483a', testa: '#3b2a22' },
  sommario: 'Gino ha cambiato server, ma il sito mostra ancora il cartello delle ferie.', argomenti: 'indirizzi IP, DNS, hosting',
  racconto: `<p>Gino, della pizzeria accanto alla tua agenzia, ha le mani ancora sporche di farina.</p>
    <blockquote>«Ieri ho cambiato hosting. Ho messo i file nuovi sul server nuovo, li ho visti coi miei occhi. Ma chi scrive
    <code>pizzeria-gino.example</code> trova ancora “Chiuso per ferie”. Ad agosto, va bene. Ma siamo a dicembre!»</blockquote>
    <p>Questo è quello che vedono i suoi clienti.</p>`,
  notizia: ['Cambia casa, ma la rubrica no', 'Il postino continua a suonare al vecchio indirizzo. «Io vado dove c\'è scritto», si difende.'],
  file: 'rubrica-dns.txt',
  codice: `# Rubrica DNS: nome del sito -> indirizzo IP del server
example.com           -> 203.0.113.25
pizzeria-gino.example -> 203.0.113.40
bar-ada.example       -> 203.0.113.77
`,
  ripara: [['203.0.113.40', '203.0.113.88']],
  simula(testo) {
    const voci = Object.fromEntries(testo.split('\n').map((r) => r.match(/^\s*([\w.-]+)\s*->\s*([\d.]+)\s*$/)).filter(Boolean).map((m) => [m[1], m[2]]));
    const ip = voci['pizzeria-gino.example'], log = (t, tipo = 'log') => ({ tipo, testo: t });
    const messaggi = [log('1. Il browser chiede al DNS: qual è l\'IP di pizzeria-gino.example?')];
    if (!ip) return { messaggi: [...messaggi, log('2. Il DNS non trova il nome.', 'errore')], html: '<p>Impossibile raggiungere il sito.</p>', problema: 'La riga di <code>pizzeria-gino.example</code> non c\'è più, o è scritta male: serve <code>nome -> numero</code>.' };
    messaggi.push(log(`2. Il DNS risponde: ${ip}`), log(`3. Il browser manda la richiesta al server ${ip}`));
    const pagine = { '203.0.113.40': '<h1>Pizzeria da Gino</h1><p>Chiuso per ferie. Ci vediamo a settembre!</p>', '203.0.113.88': '<h1>Pizzeria da Gino</h1><p>Aperti tutte le sere. Novità: pizza al forno a legna.</p>', '203.0.113.77': '<h1>Bar di Ada</h1>', '203.0.113.25': '<h1>Example</h1>' };
    if (!pagine[ip]) return { messaggi: [...messaggi, log('4. Nessun server risponde.', 'errore')], html: '<p>Impossibile raggiungere il sito.</p>', problema: `All'indirizzo ${ip} non c'è nessun server. Qual è il numero del server nuovo?` };
    messaggi.push(log(`4. Il server ${ip} risponde con i suoi file`));
    const altri = voci['example.com'] === '203.0.113.25' && voci['bar-ada.example'] === '203.0.113.77';
    return { messaggi, html: pagine[ip], problema: ip !== '203.0.113.88' ? 'Il nome porta ancora a un server sbagliato.' : altri ? null : 'Il sito di Gino va, ma hai cambiato anche l\'indirizzo di qualcun altro.' };
  },
  sospettati: [
    ['dns', 'Il DNS', 'Manda i clienti al vecchio server'],
    ['hosting', 'Il nuovo hosting', 'Non ha mai ricevuto i file nuovi', 'testimone', 'Il tecnico ha aperto il server nuovo usando il numero: la pagina nuova c\'è e risponde.'],
    ['html', 'L\'HTML', 'È la pagina a essere scritta male', 'network', 'La pagina arriva intera. È solo quella <strong>vecchia</strong>.'],
    ['browser', 'Il browser', 'Non riesce a raggiungere nessun server', 'network', 'Il browser ha contattato un server, e quel server ha risposto subito.']
  ],
  luoghi: {
    codice: '<p>La rubrica che traduce i nomi dei siti in numeri. Confronta ogni numero con quello che ti raccontano gli altri.</p>',
    network: '<p>Una sola richiesta, andata a buon fine.</p><pre>Nome richiesto:  pizzeria-gino.example\nServer contattato:  203.0.113.40\nRisposta:  "Chiuso per ferie"</pre>',
    testimone: ['Il tecnico dell\'hosting', 'Conosce il server nuovo', '<blockquote>«I file di Gino sono qui da ieri, sul server <strong>203.0.113.88</strong>. Se scrivo il numero, vedo il forno a legna. Dove porti il nome, però, non lo decido io: dominio e hosting sono due cose separate.»</blockquote>'],
    commit: '<pre>* Nuova home: forno a legna     (ieri, caricata sul server nuovo)\n* Cartello "Chiuso per ferie"   (agosto, sul server vecchio)</pre><p>Il server vecchio è ancora acceso, con i file di agosto.</p>'
  },
  proveValide: ['codice', 'network'], provaSbagliata: 'Quella pista dice dove sono i file nuovi, ma non dove finiscono i clienti. Serve la prova del numero sbagliato.',
  domanda: ['Che cosa succede prima, quando scrivi il nome di un sito?', 'Il browser chiede al DNS il numero, poi contatta il server', 'Il browser contatta il server, che chiede il nome al DNS', 'Il DNS scarica i file e li passa al browser', 'L\'ordine non torna: il browser conosce solo il nome. Da chi può avere il numero?'],
  riparazione: 'I file sono al posto giusto. Correggi la rubrica, in modo che il nome porti al <strong>server nuovo</strong>.',
  aiuti: ['I file nuovi stanno su un server con un altro numero.', 'Il tecnico dell\'hosting ti ha detto il numero: finisce con 88.', 'Nella riga di <code>pizzeria-gino.example</code> scrivi <code>203.0.113.88</code>.'],
  spiegazione: '<p>Gino aveva spostato i <strong>file</strong>, ma non aveva aggiornato il <strong>nome</strong>. Il DNS continuava a dare il numero del server vecchio, dove il cartello delle ferie era ancora appeso.</p>',
  regola: 'Il dominio è il nome, l\'hosting è il server. A collegarli è il DNS, e quando cambi server va aggiornato anche lui.',
  archivio: [{ cap: 1, ancora: '12-indirizzi-ip-dns-e-hosting', nome: '1.2 Indirizzi: IP, DNS e hosting' }, { cap: 1, ancora: '11-come-funziona-internet-client-e-server', nome: '1.1 Client e server' }, { cap: 1, ancora: '13-html-css-e-javascript-tre-ruoli', nome: '1.3 HTML, CSS e JavaScript' }],
  piste: [['Il tecnico dell\'hosting', 'Ti dà il numero giusto e scagiona il server nuovo.'], ['rubrica-dns.txt', 'Mostra il numero vecchio.']],
  finale: 'Il telefono di Gino ricomincia a squillare. Ti arriva una margherita, offerta dalla casa.'
});

// ---------- Capitolo 1 ----------
nuovoCaso({
  id: 'vetrina-sbiadita', radice: 'sito-traslocato', // radice: il nome che gli allenamenti del capitolo 1 hanno nei salvataggi
  capitolo: 1, titolo: 'La vetrina sbiadita', cliente: { nome: 'Marina', abito: '#3f7f95', testa: '#a8693c' },
  sommario: 'Il negozio di Marina è online, ma ha perso colori e impaginazione.', argomenti: 'client e server, i file di una pagina, il ruolo di HTML, CSS e JavaScript',
  racconto: `<p>Marina vende corde, bussole e salvagenti davanti al molo. Ti mostra due schermi.</p>
    <blockquote>«Ieri ho messo il sito sul server, da sola. Sul mio computer è bellissimo. Ma chi lo apre da casa vede una
    lista della spesa! Le parole ci sono tutte. Il blu, i riquadri, la mia vetrina: spariti.»</blockquote>
    <p>Questo è quello che vedono i suoi clienti.</p>`,
  notizia: ['Arrivano i mobili, manca la vernice', 'Trasloco a metà in riva al mare. «Le stanze ci sono», dice il vicino, «ma sono tutte bianche».'],
  file: 'file-del-sito.txt',
  codice: `# File del sito -> dove si trova adesso (server oppure computer)
index.html -> server
style.css  -> computer
script.js  -> server
barca.jpg  -> server
`,
  ripara: [['computer\nscript', 'server\nscript']],
  simula(testo) {
    const nomi = ['index.html', 'style.css', 'script.js', 'barca.jpg'], log = (t, tipo = 'log') => ({ tipo, testo: t });
    const voci = Object.fromEntries(testo.split('\n').map((r) => r.trim()).filter((r) => r && !r.startsWith('#')).map((r) => r.split('->').map((x) => x.trim())));
    const c = (n) => voci[n]?.toLowerCase() === 'server', messaggi = nomi.map((n) => log(c(n) ? `Il browser chiede ${n}: arrivato` : `Il browser chiede ${n}: sul server non c'è`, c(n) ? 'log' : 'errore'));
    const strano = nomi.find((n) => !['server', 'computer'].includes(voci[n]?.toLowerCase()));
    if (!c('index.html')) return { messaggi: messaggi.slice(0, 1), html: '<p>Pagina non trovata.</p>', problema: 'Senza <code>index.html</code> sul server il browser non ha niente da mostrare.' };
    const stile = c('style.css') ? '<style>body{margin:0;font-family:sans-serif;background:#e4f1f7;color:#14233a}h1{margin:0;padding:14px 18px;background:#1f5f85;color:#fff}ul{list-style:none;display:flex;gap:10px;padding:0 18px}li{background:#fff;border-radius:8px;padding:12px;flex:1}p{padding:0 18px}button{background:#e0a93a;border:0;border-radius:8px;padding:8px 14px}</style>' : '';
    const html = `${stile}<h1>Da Marina, tutto per la barca</h1><p>${c('barca.jpg') ? '⛵ ' : ''}Aperti dalle 8 alle 18.</p><ul><li>Corda, 12 €</li><li>Bussola, 25 €</li><li>Salvagente, 30 €</li></ul><p><button>Chiama il negozio</button></p>`;
    return { messaggi, html, problema: strano ? `Nella riga di <code>${strano}</code>, dopo la freccia, scrivi <code>server</code> oppure <code>computer</code>.` : !c('style.css') ? 'I colori mancano ancora: il browser chiede un file che sul server non c\'è.' : nomi.every(c) ? null : 'I colori sono tornati, ma ora manca un altro file. Sul server servono tutti.' };
  },
  sospettati: [
    ['carico', 'Il caricamento', 'Ha lasciato un file sul computer di Marina'],
    ['html', 'L\'HTML', 'Ha perso dei pezzi per strada', 'network', '<code>index.html</code> è arrivato intero: titolo, orari e prezzi ci sono tutti. Il suo lavoro è il contenuto, e l\'ha fatto.'],
    ['js', 'JavaScript', 'Ha spento i colori', 'network', '<code>script.js</code> è arrivato. E poi JavaScript si occupa di che cosa succede quando premi, non dei colori della pagina.'],
    ['dns', 'Il DNS', 'Manda i clienti sul server sbagliato', 'testimone', 'I clienti arrivano sul server giusto: i testi che leggono sono proprio quelli di Marina.']
  ],
  luoghi: {
    codice: '<p>L\'elenco che Marina ha tenuto durante il trasloco. Per ogni file del sito, dice dove si trova.</p>',
    network: '<p>Una pagina sola, quattro richieste.</p><pre>index.html   arrivato\nstyle.css    non trovato sul server\nscript.js    arrivato\nbarca.jpg    arrivato</pre>',
    testimone: ['Il custode del server', 'Sa che cosa è arrivato', '<blockquote>«I clienti di Marina bussano qui, al posto giusto. Da lei ho ricevuto <strong>tre file</strong>. Loro però me ne chiedono quattro, tutte le volte. Io quello che non ho non lo posso dare.»</blockquote>'],
    commit: '<pre>* Vetrina blu e riquadri bianchi   (ieri mattina, in style.css)\n* Pulsante "Chiama il negozio"     (sabato, in script.js)\n* Orari e prezzi                   (venerdì, in index.html)</pre><p>Ogni file ha il suo mestiere.</p>'
  },
  proveValide: ['codice', 'network', 'testimone'], provaSbagliata: 'Quella pista dice chi si occupa dei colori, ma non dove si è fermato il file. Serve la prova che al server manca qualcosa.',
  domanda: ['Che cosa succede quando apri una pagina?', 'Il browser riceve l\'HTML, poi chiede gli altri file che servono', 'Il server manda tutto il sito in un file solo', 'Il browser prende i file dal computer di chi ha fatto il sito', 'Una pagina non è un solo file, e chi la visita riceve solo quello che c\'è sul server.'],
  riparazione: 'Il file dei colori è rimasto a casa. Correggi l\'elenco, in modo che sul <strong>server</strong> ci sia tutto quello che il browser chiede.',
  aiuti: ['Dei tre linguaggi, chi decide l\'aspetto della pagina?', 'Nella scheda Network c\'è un file che il server non trova.', 'Nella riga di <code>style.css</code>, dopo la freccia, scrivi <code>server</code>.'],
  spiegazione: '<p>Marina aveva caricato tre file su quattro. Sul suo computer <code>style.css</code> c\'era, quindi lei vedeva i colori. I clienti ricevono solo quello che c\'è sul <strong>server</strong>: l\'HTML con i testi, ma non il CSS con l\'aspetto.</p>',
  regola: 'Una pagina è fatta di molti file. Pubblicare un sito vuol dire mettere sul server tutti quelli che il browser chiederà.',
  archivio: [{ cap: 1, ancora: '11-come-funziona-internet-client-e-server', nome: '1.1 Client e server' }, { cap: 1, ancora: '13-html-css-e-javascript-tre-ruoli', nome: '1.3 HTML, CSS e JavaScript' }, { cap: 1, ancora: '12-indirizzi-ip-dns-e-hosting', nome: '1.2 Indirizzi: IP, DNS e hosting' }],
  piste: [['Scheda Network', 'Quattro richieste, e una non trova il file.'], ['file-del-sito.txt', '<code>style.css</code> è ancora sul computer.']],
  finale: 'La vetrina torna blu come il mare. Marina ti regala una bussola: «Così trovi sempre la strada per tornare».'
});

// ---------- Capitolo 2 ----------
nuovoCaso({
  id: 'menu-che-grida', capitolo: 2, titolo: 'Il menu che grida', cliente: { nome: 'Nora', abito: '#7a5aa0', testa: '#8a8a92' },
  sommario: 'Da una certa riga in poi tutta la pagina è in grassetto.', argomenti: 'tag, chiusura dei tag, annidamento',
  racconto: `<p>Nora gestisce la trattoria del borgo e parla sottovoce, al contrario del suo sito.</p>
    <blockquote>«Volevo far notare che il lunedì siamo chiusi. Solo quello. Adesso grida tutto: i piatti, le prenotazioni,
    tutto in neretto. Mio nipote dice che è colpa del CSS. Io il CSS non ce l'ho nemmeno.»</blockquote><p>Ecco la pagina.</p>`,
  notizia: ['Apre una porta e se ne va', 'La corrente d\'aria attraversa tutte le stanze. I vicini: «Bastava chiuderla uscendo».'],
  file: 'index.html', tipo: 'html',
  codice: `<h1>Trattoria da Nora</h1>
<p>Aperti a pranzo. <strong>Chiusi il lunedì.</p>
<h2>Oggi</h2>
<ul>
  <li>Ribollita</li>
  <li>Pappa al pomodoro</li>
</ul>
<p>Si prenota al banco.</p>
`,
  ripara: [['Chiusi il lunedì.</p>', 'Chiusi il lunedì.</strong></p>']],
  esamina({ qq, stile }) { return qq('p, li').map((e) => `${e.tagName.toLowerCase().padEnd(3)} "${e.textContent.trim()}"  dentro a <strong>: ${e.closest('strong') || e.querySelector('strong') ? 'sì' : 'no'}`).join('\n'); },
  verifica({ q, qq, codice }) {
    if (/<\/p>\s*<\/strong>/i.test(codice)) return 'A vederla sembra giusta, ma i tag sono incrociati: si chiude prima l\'ultimo aperto, quindi <code>&lt;/strong&gt;</code> e poi <code>&lt;/p&gt;</code>.';
    const s = qq('strong').filter((e) => e.textContent.trim());
    if (qq('li').length !== 2 || !q('h1') || !q('h2') || qq('p').length < 2) return 'Manca un pezzo della pagina: titoli, piatti e paragrafi devono restare tutti.';
    if (!s.length) return 'Ora non grida più niente, ma Nora voleva in evidenza il giorno di chiusura.';
    if (s.some((e) => e.querySelector('li,h2') || e.closest('li')) || qq('li').some((e) => e.closest('strong')) || s.some((e) => e.textContent.includes('prenota'))) return 'Il grassetto continua ancora oltre «Chiusi il lunedì».';
    if (s.length > 1 || s[0].textContent.replace(/\s+/g, ' ').trim().replace('.', '') !== 'Chiusi il lunedì') return 'In grassetto deve esserci solo «Chiusi il lunedì.», né di più né di meno.';
    return null;
  },
  sospettati: [
    ['tag', 'Il tag aperto', 'Nessuno l\'ha chiuso, e vale per tutto il resto'],
    ['css', 'Il CSS', 'Una regola mette tutto in grassetto', 'network', 'La pagina non carica nessun foglio di stile: tra i file c\'è solo <code>index.html</code>.'],
    ['titoli', 'I titoli', 'Nora ha usato <code>h2</code> per scrivere tutto', 'elements', 'Piatti e prenotazioni sono <code>li</code> e <code>p</code>, non titoli.'],
    ['browser', 'Il browser', 'Su questo computer è impostato un carattere pesante', 'testimone', 'Il nipote ha provato altri due browser: stesso grassetto, dalla stessa riga in poi.']
  ],
  luoghi: {
    codice: '<p>Tutto quello che c\'è nella pagina. Prova a leggere i tag a coppie: ogni apertura cerca la sua chiusura.</p>',
    elements: '<p>Il browser ha letto il file e ha costruito la pagina. Ecco chi è finito dentro a un <code>strong</code>:</p>',
    network: '<pre>index.html   200</pre><p>Un file solo. Nessun <code>.css</code>.</p>',
    testimone: ['Il nipote di Nora', 'Ha già fatto qualche prova', '<blockquote>«L\'ho aperta con tre browser e anche dal telefono. Sempre uguale: le prime parole normali, poi da “Chiusi il lunedì” in avanti grida tutto. Boh, sarà il CSS.»</blockquote>']
  },
  proveValide: ['codice', 'elements'], provaSbagliata: 'Quella pista esclude qualcuno, ma non mostra dove comincia e dove dovrebbe finire il grassetto.',
  domanda: ['Dove finisce un elemento, per il browser?', 'Dove trova il suo tag di chiusura', 'Dove finisce la riga', 'Dove comincia il tag successivo', 'Prova a pensarci: se bastasse andare a capo, i piatti sarebbero normali.'],
  riparazione: 'In grassetto deve restare <strong>solo</strong> «Chiusi il lunedì.».',
  aiuti: ['Conta le aperture e le chiusure della riga 2.', 'C\'è un <code>&lt;strong&gt;</code> senza il suo <code>&lt;/strong&gt;</code>.', 'Scrivi <code>&lt;/strong&gt;</code> dopo «lunedì.», prima di <code>&lt;/p&gt;</code>.'],
  spiegazione: '<p>Il tag <code>&lt;strong&gt;</code> era aperto e mai chiuso. Il browser non segnala errori: prova a indovinare, e continua ad applicare il grassetto a tutto quello che segue.</p>',
  righe: [['Riga 2', '<code>&lt;/strong&gt;</code> viene prima di <code>&lt;/p&gt;</code>: si chiude prima l\'ultimo tag aperto.']],
  regola: 'Ogni tag che apri va chiuso, nell\'ordine inverso a quello in cui li hai aperti.',
  archivio: [{ cap: 2, ancora: '28-errori-comuni', nome: '2.8 Errori comuni' }, { cap: 2, ancora: '22-tag-e-attributi', nome: '2.2 Tag e attributi' }, { cap: 2, ancora: '23-titoli-paragrafi-liste-link-e-immagini', nome: '2.3 Titoli, paragrafi, liste' }],
  piste: [['Scheda Network', 'Nessun CSS: il nipote si sbaglia.'], ['index.html', 'Alla riga 2 manca una chiusura.']],
  finale: 'Il menu di Nora torna a parlare piano. Ti resta un posto a tavola, di martedì.'
});

// ---------- Capitolo 3 ----------
nuovoCaso({
  id: 'pacco-vuoto', capitolo: 3, titolo: 'Il pacco mai partito', cliente: { nome: 'Ugo', abito: '#3f6a8f', testa: '#3b2a22', cappello: '#8a3f2a' },
  sommario: 'Il listino dell\'officina non arriva su GitHub, e il terminale parla inglese.', argomenti: 'git add, commit, push',
  racconto: `<p>Ugo, dell'officina, ti gira verso lo schermo. C'è una scritta minacciosa.</p>
    <blockquote>«Dovevo mandare il listino su GitHub. Ho creato il repository, l'ho collegato, ho fatto push. E lui:
    <em>src refspec main does not match any</em>. Che cosa non corrisponde a che cosa? Su GitHub non c'è niente!»</blockquote>
    <p>Questi sono i comandi che ha scritto, e le risposte che ha avuto.</p>`,
  notizia: ['Spedizione record: zero colli', 'Il corriere è arrivato puntuale. «Furgone pronto, indirizzo giusto. Solo che nessuno aveva preparato il pacco.»'],
  file: 'Terminale', soloConsole: true,
  codice: `git init
git remote add origin https://github.com/officina-ugo/listino.git
git push -u origin main
`,
  ripara: [['git init\n', 'git init\ngit add .\ngit commit -m "Primo listino"\n']],
  simula(testo) { // un piccolo Git finto: conosce solo i comandi del capitolo 3
    const file = ['listino.html', 'foto.jpg'], messaggi = [], di = (t, tipo = 'log') => messaggi.push({ tipo, testo: t });
    let repo = false, pronti = [], salvati = [], commit = 0, remoto = null, inviati = 0, ramo = 'main';
    for (const riga of testo.split('\n').map((r) => r.trim().replace(/^\$\s*/, '')).filter((r) => r && !r.startsWith('#'))) {
      di('$ ' + riga, 'domanda');
      const p = riga.match(/"[^"]*"|'[^']*'|\S+/g) || [];
      if (p[0] !== 'git') { di(`${p[0]}: questo terminale finto conosce solo i comandi git`, 'errore'); continue; }
      const c = p[1];
      if (c !== 'init' && !repo) { di('fatal: not a git repository (or any of the parent directories): .git', 'errore'); continue; }
      if (c === 'init') { repo = true; di('Initialized empty Git repository'); }
      else if (c === 'status') di(pronti.length ? `Changes to be committed: ${pronti.join(', ')}` : salvati.length < file.length ? 'Untracked files: ' + file.filter((f) => !salvati.includes(f)).join(', ') : 'nothing to commit, working tree clean');
      else if (c === 'add') { const q = p.slice(2); if (!q.length) { di('Nothing specified, nothing added.', 'errore'); continue; }
        for (const f of q) { if (['.', '-A', '--all'].includes(f)) pronti = file.filter((x) => !salvati.includes(x)); else if (file.includes(f)) pronti.push(f); else di(`fatal: pathspec '${f}' did not match any files`, 'errore'); } }
      else if (c === 'commit') {
        const i = p.findIndex((x) => x === '-m' || x === '-am');
        if (i < 0) { di('(senza -m si apre l\'editor Vim: il commit non è stato fatto)', 'errore'); continue; }
        if (!p[i + 1]) { di('error: switch `m\' requires a value', 'errore'); continue; }
        if (p.length > i + 2) { di(`error: pathspec '${p[i + 2]}' did not match any file(s) known to git`, 'errore'); continue; }
        if (!pronti.length) { di('nothing added to commit but untracked files present', 'errore'); continue; }
        commit++; salvati.push(...new Set(pronti)); di(`[${ramo}] ${p[i + 1].replace(/["']/g, '')}: ${new Set(pronti).size} file salvati`); pronti = [];
      }
      else if (c === 'log') di(commit ? `${commit} commit sul branch ${ramo}` : `fatal: your current branch '${ramo}' does not have any commits yet`, commit ? 'log' : 'errore');
      else if (c === 'branch') { if (p[2] === '-M' && p[3]) ramo = p[3]; else di('* ' + ramo); }
      else if (c === 'remote') { if (p[2] === 'add') { if (remoto) di('error: remote origin already exists.', 'errore'); else remoto = p[4]; } else if (p[2] === 'set-url') remoto = p[4]; else di(remoto ? `origin  ${remoto}` : '(nessun remoto)'); }
      else if (c === 'push') {
        if (!remoto) { di('fatal: No configured push destination.', 'errore'); continue; }
        if (!commit || ramo !== 'main') { di(`error: src refspec main does not match any\nerror: failed to push some refs to '${remoto}'`, 'errore'); continue; }
        inviati = salvati.length; di(`To ${remoto}\n * [new branch]      main -> main`);
      } else di(`git: '${c}' non è tra i comandi di questo terminale finto`, 'errore');
    }
    const problema = inviati === file.length && /officina-ugo\/listino/.test(remoto) ? null
      : inviati ? (inviati < file.length ? 'Il push è partito, ma nel commit manca un file: i file sono <code>listino.html</code> e <code>foto.jpg</code>.' : 'Il push è partito verso l\'indirizzo sbagliato.')
      : !commit ? 'Non c\'è ancora nessun commit: il push non ha niente da spedire.' : 'Il commit c\'è, ma su GitHub non è arrivato. Controlla l\'ordine: il <code>push</code> viene per ultimo.';
    return { messaggi, problema };
  },
  sospettati: [
    ['commit', 'Il commit fantasma', 'Non è mai stato fatto, e il push non ha niente da spedire'],
    ['indirizzo', 'L\'indirizzo', 'Il repository su GitHub non esiste', 'testimone', 'Il repository esiste e ha proprio quell\'indirizzo. È solo vuoto.'],
    ['password', 'La password', 'GitHub ha rifiutato l\'accesso', 'console', 'Il messaggio non parla di accesso: si è fermato prima, cercando <code>main</code>.'],
    ['cartella', 'La cartella', 'Ugo è nella cartella sbagliata', 'console', '<code>git init</code> ha risposto, e non c\'è nessun <code>not a git repository</code>.']
  ],
  luoghi: {
    codice: '<p>I comandi di Ugo, in ordine. Da una cartella a GitHub ci sono dei passaggi obbligati: ci sono tutti?</p>',
    console: '<p>La prima parola dice chi parla (<code>error</code>), il resto dice che cosa cercava senza trovarlo.</p>',
    commit: '<pre>$ git log\nfatal: your current branch \'main\' does not have any commits yet</pre><p>Il faro è spento: nessuna fotografia del progetto, neanche una.</p>',
    testimone: ['Il magazziniere di GitHub', 'Aspetta un pacco', '<blockquote>«officina-ugo/listino? Sì, lo scaffale c\'è, l\'ha creato stamattina. Vuoto, senza nemmeno un README. Io registro quello che arriva, e qui non è arrivato niente.»</blockquote>']
  },
  proveValide: ['codice', 'commit', 'console'], provaSbagliata: 'Lo scaffale vuoto dice che non è arrivato niente, ma non perché. Serve una prova di quello che manca dalla parte di Ugo.',
  domanda: ['Che strada fa un file per arrivare su GitHub?', 'add, poi commit, poi push', 'push, poi commit, poi add', 'commit, poi add, poi push', 'L\'ordine non torna: prima si sceglie che cosa mettere nel pacco, poi lo si chiude, poi lo si spedisce.'],
  riparazione: 'Nella cartella ci sono <code>listino.html</code> e <code>foto.jpg</code>. Riscrivi i comandi dall\'inizio, in modo che arrivino tutti e due su GitHub. Il terminale è finto: non spedisce niente davvero.',
  aiuti: ['<code>push</code> spedisce i commit, non i file.', 'Prima del push servono due comandi: uno sceglie i file, l\'altro li salva nella storia.', 'Dopo <code>git init</code> aggiungi <code>git add .</code> e <code>git commit -m "Primo listino"</code>.'],
  spiegazione: '<p>Il branch <code>main</code> nasce con il <strong>primo commit</strong>. Ugo non ne aveva fatto nessuno, quindi <code>main</code> non esisteva ancora: ecco che cosa «non corrispondeva».</p>',
  righe: [['Riga 2', 'mette tutti i file nella staging area.'], ['Riga 3', 'li salva nella storia, con un messaggio tra virgolette.'], ['Riga 5', 'ora <code>main</code> esiste, e il push ha qualcosa da spedire.']],
  regola: 'Il push spedisce commit. Se vedi <code>src refspec main does not match any</code>, controlla per prima cosa di averne fatto almeno uno.',
  citazione: 'Leggi il messaggio di errore: quasi sempre dice già cosa manca.',
  archivio: [{ cap: 3, ancora: '312-errori-comuni', nome: '3.12 Errori comuni' }, { cap: 3, ancora: '35-stati-dei-file-e-commit', nome: '3.5 Stati dei file e commit' }, { cap: 3, ancora: '38-github-e-i-repository-remoti', nome: '3.8 GitHub e i repository remoti' }],
  piste: [['Console', 'Scagiona la password e la cartella.'], ['I commit', 'Non ce n\'è nemmeno uno.']],
  finale: 'Il listino è online. Ugo appende il tuo biglietto da visita accanto al calendario.'
});
