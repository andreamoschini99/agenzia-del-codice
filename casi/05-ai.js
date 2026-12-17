// Capitoli 13, 14, 15, 30 e 31. 🤖 GENERATO: storie e codice sono inventati, gli errori vengono dal manuale.
// Nessun caso usa un'AI vera: i modelli e i server sono imitazioni in miniatura, e il gioco lo dice.

// ---------- Capitolo 13 ----------
nuovoCaso({
  id: 'gatto-nero', capitolo: 13, titolo: 'Il gatto che abbaiava', cliente: { nome: 'Nella', abito: '#7a5aa0', testa: '#e0c27a' },
  sommario: 'La porticina automatica riconosce i gatti. Tranne uno, che resta fuori al freddo.', argomenti: 'dati, addestramento, valutazione',
  racconto: `<p>Nella ha una porticina intelligente: si apre ai gatti e resta chiusa ai cani.</p>
    <blockquote>«L'abbiamo addestrata con sei foto, e su quelle non ha sbagliato un colpo. Poi è arrivato Notte, il gatto nuovo. Nero.
    La porta ha detto: cane. Notte non l'ha presa bene.»</blockquote>
    <p class="piccolo">Il modello del gioco è una miniatura: cerca la caratteristica che separa meglio gli esempi. Però impara davvero, da quello che scrivi.</p>`,
  notizia: ['Ha visto solo cigni bianchi', 'L\'esperto, davanti a quello nero: «Sarà un\'oca». Aveva studiato tantissimo, sempre sullo stesso laghetto.'],
  file: 'esempi.txt', soloConsole: true,
  codice: `# pelo, muso -> etichetta
bianco, corto -> gatto
bianco, corto -> gatto
bianco, corto -> gatto
nero, lungo -> cane
nero, lungo -> cane
nero, lungo -> cane
`,
  ripara: [['nero, lungo -> cane\n', 'nero, corto -> gatto\nbianco, lungo -> cane\nnero, lungo -> cane\n']],
  simula(testo) { // un modello minuscolo: sceglie UNA caratteristica, quella che separa meglio gli esempi
    const messaggi = [], di = (t, tipo = 'log') => messaggi.push({ tipo, testo: t }), esempi = [];
    for (const r of testo.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#'))) {
      const m = r.toLowerCase().match(/^([a-zà-ù]+)\s*,\s*(corto|lungo)\s*->\s*(gatto|cane)$/);
      if (!m) return { messaggi: [{ tipo: 'errore', testo: `Riga non chiara: ${r}` }], problema: 'Una riga non è scritta nel formato <code>pelo, muso -> etichetta</code>. Il muso è <code>corto</code> o <code>lungo</code>, l\'etichetta <code>gatto</code> o <code>cane</code>.' };
      if ((m[2] === 'corto') !== (m[3] === 'gatto')) return { messaggi: [{ tipo: 'errore', testo: `Etichetta sbagliata: ${r}` }], problema: 'C\'è un\'etichetta sbagliata: qui i gatti hanno il muso corto e i cani il muso lungo. Con esempi sbagliati il modello impara cose sbagliate.' };
      esempi.push({ pelo: m[1], muso: m[2], e: m[3] });
    }
    if (!esempi.some((x) => x.e === 'gatto') || !esempi.some((x) => x.e === 'cane')) return { messaggi, problema: 'Servono esempi sia di gatti sia di cani.' };
    const impara = (c) => { const regola = {}; for (const x of esempi) (regola[x[c]] ||= { gatto: 0, cane: 0 })[x.e]++; for (const k in regola) regola[k] = regola[k].gatto >= regola[k].cane ? 'gatto' : 'cane'; return { c, regola, errori: esempi.filter((x) => regola[x[c]] !== x.e).length }; };
    const m = [impara('pelo'), impara('muso')].sort((a, b) => a.errori - b.errori)[0];
    di(`Addestramento su ${esempi.length} esempi: ${esempi.length - m.errori} giusti.`);
    di(`Regola imparata, guardando il ${m.c}: ${Object.entries(m.regola).map(([k, v]) => `${k} = ${v}`).join(', ')}`);
    di('Valutazione su animali mai visti:', 'domanda');
    let sbagli = 0;
    for (const [nome, pelo, muso, vero] of [['Notte', 'nero', 'corto', 'gatto'], ['Fiocco', 'bianco', 'lungo', 'cane'], ['Neve', 'bianco', 'corto', 'gatto'], ['Rex', 'nero', 'lungo', 'cane']]) {
      const r = m.regola[{ pelo, muso }[m.c]] || 'non so', ok = r === vero; sbagli += !ok; di(`${nome} (${pelo}, muso ${muso}): dice ${r}${ok ? '' : `, ma è un ${vero}`}`, ok ? 'log' : 'errore'); }
    return { messaggi, problema: sbagli ? `Sugli animali mai visti sbaglia ancora ${sbagli} ${sbagli === 1 ? 'volta' : 'volte'}: guarda quale regola ha imparato.` : null };
  },
  sospettati: [
    ['dati', 'I dati', 'Tutti i gatti erano bianchi, tutti i cani neri'],
    ['addestramento', 'L\'addestramento', 'È durato troppo poco', 'console', 'Sui suoi esempi il modello fa 6 su 6: quello che c\'era da imparare l\'ha imparato.'],
    ['camera', 'La telecamera', 'Di notte non vede', 'testimone', 'Era mezzogiorno, e il veterinario riconosce Notte benissimo dalla foto.'],
    ['compito', 'Il compito', 'Serviva una regressione, non una classificazione', 'codice', 'Gatto o cane: si sceglie tra categorie. È proprio una classificazione.']
  ],
  luoghi: { codice: '<p>Gli esempi usati per l\'addestramento. Che cosa hanno in comune i gatti, oltre a essere gatti?</p>', console: '<p>L\'addestramento, la regola che il modello si è fatto, e la prova su animali nuovi:</p>',
    testimone: ['Il veterinario', 'Guarda il muso, non il pelo', '<blockquote>«Notte? Gattissimo. La foto è chiara, scattata a mezzogiorno. Io guardo il muso. Quella porta, secondo me, guarda il vestito.»</blockquote>'] },
  proveValide: ['codice', 'console'], provaSbagliata: 'Il veterinario sa riconoscere un gatto. Serve una prova di quello che ha imparato la <em>porta</em>.',
  domanda: ['Perché un modello si valuta su esempi mai visti?', 'Per capire se ha imparato la regola giusta o solo quegli esempi', 'Per renderlo più veloce', 'Perché gli esempi vecchi sono finiti', 'Sui suoi sei esempi la porta era perfetta. Eppure Notte è rimasto fuori.'],
  riparazione: 'Aggiungi esempi agli esempi di addestramento, finché la porta non riconosce anche gli animali mai visti. Le etichette devono essere vere.',
  aiuti: ['Con questi esempi «bianco» e «gatto» sono la stessa cosa.', 'Servono esempi che separino il colore dall\'animale.', 'Aggiungi <code>nero, corto -> gatto</code> e <code>bianco, lungo -> cane</code>.'],
  spiegazione: '<p>La porta non aveva imparato «gatto»: aveva imparato «<strong>bianco</strong>». Negli esempi le due cose coincidevano sempre, e nessuno poteva accorgersene guardando solo quelli.</p>',
  regola: 'Un modello è bravo solo in ciò che ha visto. Contano la quantità degli esempi, ma soprattutto la <strong>varietà</strong>.',
  archivio: [{ cap: 13, ancora: '131-cosè-lai-e-come-si-costruisce-un-modello', nome: '13.1 Come si costruisce un modello' }, { cap: 13, ancora: '132-machine-learning-regressione-e-classificazione', nome: '13.2 Regressione e classificazione' }, { cap: 13, ancora: '133-uso-etico-e-critico-dellai', nome: '13.3 Uso etico e critico' }],
  piste: [['Console', 'Sei su sei in addestramento: il problema è nella valutazione.'], ['esempi.txt', 'Nessun gatto nero.']],
  finale: 'La porticina si apre. Notte entra, si siede, e ti guarda come se fosse stata colpa tua.'
});

// ---------- Capitolo 14 ----------
nuovoCaso({
  id: 'sito-di-nessuno', capitolo: 14, titolo: 'Il sito di nessuno', cliente: { nome: 'Cosimo', abito: '#4a5f8f', testa: '#6b4a35' },
  sommario: 'Cosimo ha chiesto un sito all\'AI. È arrivato quello di un\'azienda qualunque.', argomenti: 'prompt, schema RACE',
  racconto: `<p>Cosimo ha una libreria per bambini e un foglio stampato in mano.</p>
    <blockquote>«Ho chiesto un sito all'AI. È bello, per carità. Ma parla di “soluzioni innovative per il tuo business” e ha la
    foto di un grattacielo. Io vendo libri con gli orsetti! È stupida o ce l'ha con me?»</blockquote>
    <p class="piccolo">La risposta dell'AI qui è simulata: il gioco controlla quante informazioni ci sono nella richiesta.</p>`,
  notizia: ['«Un vestito», disse al sarto. E uscì', 'Il sarto ne ha fatto uno medio, di un colore medio. «Non mi ha lasciato neanche le misure.»'],
  file: 'prompt.txt', soloConsole: true, aCapo: true,
  codice: `Fammi un sito per il mio negozio.
`,
  ripara: [[/^[\s\S]*$/, `Ruolo: sei uno sviluppatore web che scrive HTML e CSS semplici.
Azione: crea la home page della mia libreria.
Contesto: è una libreria per bambini da 0 a 10 anni, aperta dalle 9 alle 19, e il sabato leggiamo storie ad alta voce.
Aspettativa: una sola pagina con 3 sezioni (novità, letture del sabato, orari), senza testi inventati.
`]],
  simula(testo) {
    const voci = {}; let ora = null;
    for (const r of testo.split('\n')) { const m = r.match(/^\s*[-*#]*\s*(ruolo|azione|contesto|aspettativa|espettativa)\s*:\s*(.*)$/i); if (m) { ora = m[1].toLowerCase().replace('espe', 'aspe'); voci[ora] = m[2]; } else if (ora) voci[ora] += ' ' + r; }
    const ricca = (k) => (voci[k] || '').trim().split(/\s+/).filter(Boolean).length >= 4, messaggi = [], di = (t, tipo = 'log') => messaggi.push({ tipo, testo: t });
    const inventa = { ruolo: 'con che competenza rispondere', azione: 'che cosa fare, di preciso', contesto: 'chi sei, per chi è il sito, che cosa vendi', aspettativa: 'quanto lungo, con quali parti, in che formato' };
    di('Che cosa c\'è nella richiesta:', 'domanda');
    for (const k of Object.keys(inventa)) di(ricca(k) ? `✓ ${k}` : `✗ ${k}: l'AI deve inventare ${inventa[k]}`, ricca(k) ? 'log' : 'errore');
    const mancano = Object.keys(inventa).filter((k) => !ricca(k)), tipico = /libr|bambin/i.test(voci.contesto || ''), misura = /\d|html|sezion|pagin|rig(a|he)/i.test(voci.aspettativa || '');
    di('Risposta (simulata):', 'domanda');
    di(mancano.length > 2 ? '«Benvenuti! Soluzioni innovative per il tuo business.»' : mancano.length || !tipico || !misura ? '«Benvenuti nel nostro negozio! Ecco una pagina… credo.»' : '«Ecco la pagina della libreria per bambini, con le parti che hai chiesto.»');
    return { messaggi, problema: mancano.length ? `Nella richiesta manca qualcosa: ${mancano.join(', ')}. Scrivi ogni parte su una riga, con la sua etichetta (<code>Contesto: …</code>) e almeno quattro parole.`
      : !tipico ? 'Nel contesto non si capisce che è una libreria per bambini.' : !misura ? 'L\'aspettativa non si può controllare: di\' quante sezioni, quale formato, quante righe.' : null };
  },
  sospettati: [
    ['prompt', 'Il prompt', 'È così vago che l\'AI ha dovuto inventare'],
    ['modello', 'Il modello', 'È troppo debole per fare un sito', 'testimone', 'La vicina usa lo stesso modello e ottiene quello che chiede.'],
    ['privacy', 'La privacy', 'L\'AI nasconde i dati di Cosimo', 'codice', 'Nella richiesta non c\'è nessun dato sul negozio: non ha nascosto niente, non sapeva niente.'],
    ['lingua', 'La lingua', 'L\'AI non capisce l\'italiano', 'console', 'Ha risposto in italiano, e a tono con quello che le è stato chiesto.']
  ],
  luoghi: { codice: '<p>Tutto quello che l\'AI sapeva di Cosimo. Mettiti nei suoi panni.</p>', console: '<p>Ogni buco nella richiesta viene riempito con qualcosa di medio:</p>',
    testimone: ['La vicina di Cosimo', 'Stessa AI, altri risultati', '<blockquote>«Uso la stessa! Ma io le scrivo chi deve essere, che cosa deve fare, per chi è, e come lo voglio. Il primo appunto me lo ricordo con una parola: RACE. Ruolo, Azione, Contesto, Aspettativa.»</blockquote>'],
    commit: ['Il biglietto del negozio', 'Quello che l\'AI non sapeva', '<pre>LIBRERIA L\'ORSO CHE LEGGE\nLibri per bambini da 0 a 10 anni\nAperto dalle 9 alle 19\nIl sabato: storie ad alta voce</pre>'] },
  proveValide: ['codice', 'console', 'testimone'], provaSbagliata: 'Serve una prova di quello che mancava nella richiesta.',
  domanda: ['Che cosa fa l\'AI quando un\'informazione manca?', 'La riempie con qualcosa di plausibile', 'Si ferma e la chiede sempre', 'La cerca nel negozio di Cosimo', 'Il grattacielo è venuto da qualche parte: nessuno l\'aveva chiesto.'],
  riparazione: 'Riscrivi la richiesta con lo schema RACE: quattro righe che cominciano con <code>Ruolo:</code>, <code>Azione:</code>, <code>Contesto:</code>, <code>Aspettativa:</code>.',
  aiuti: ['Il biglietto del negozio contiene il contesto.', 'L\'aspettativa deve potersi controllare: un numero di sezioni, un formato.', 'Per esempio: <code>Contesto: è una libreria per bambini da 0 a 10 anni, aperta dalle 9 alle 19.</code>'],
  spiegazione: '<p>L\'AI non era stupida: non sapeva niente di Cosimo, e ha scritto la media di tutti i siti di negozi. Le informazioni mancanti le ha <strong>inventate</strong>.</p>',
  regola: 'Uno schema come RACE è una lista di controllo: serve a non dimenticare i pezzi importanti, soprattutto il contesto.',
  archivio: [{ cap: 14, ancora: '142-quattro-schemi-race-craft-tag-ape', nome: '14.2 Quattro schemi: RACE e gli altri' }, { cap: 14, ancora: '141-cosè-un-prompt-e-perché-conta-come-lo-scrivi', nome: '14.1 Che cos\'è un prompt' }, { cap: 14, ancora: '147-una-modifica-alla-volta-e-validare-il-codice', nome: '14.7 Una modifica alla volta' }],
  piste: [['La vicina di Cosimo', 'Stesso modello, risultati diversi: il modello è innocente.'], ['prompt.txt', 'Sette parole, nessun contesto.']],
  finale: 'Sulla home c\'è un orso con gli occhiali. Cosimo ti regala un libro con le finestrelle.'
});

// ---------- Capitolo 15 ----------
nuovoCaso({
  id: 'ricettario-vago', capitolo: 15, titolo: 'Il ricettario vago', cliente: { nome: 'Pina', abito: '#c98f4a', testa: '#3b2a22', cappello: '#f2f5fa' },
  sommario: 'La skill c\'è, l\'agente la legge, ma ogni pagina esce diversa.', argomenti: 'skill, regole verificabili',
  racconto: `<p>Pina guida una squadra di apprendisti, uno dei quali è un agente AI.</p>
    <blockquote>«Gli ho scritto le regole in una skill. “Codice pulito”, “design moderno”. Lui dice: fatto! Lunedì due
    breakpoint, martedì cinque. Un giorno blu, un giorno quasi blu. E io non posso nemmeno dirgli che ha sbagliato.»</blockquote>
    <p class="piccolo">Nessuna AI viene chiamata davvero: il gioco controlla se le tue regole si possono verificare.</p>`,
  notizia: ['«Sale quanto basta», e il cuoco licenziato', 'Tre zuppe, tre sapori. Il giudice: «Nel ricettario non c\'è scritto quanto».'],
  file: 'SKILL.md', soloConsole: true, aCapo: true,
  codice: `---
name: css-di-pina
description: Regole per scrivere il CSS. Usala quando devi creare o modificare una pagina.
---

- Scrivi codice pulito.
- Fai un design moderno.
- Il sito deve essere responsive.
- Se una regola non funziona, usa !important.
`,
  ripara: [['- Scrivi codice pulito.', '- Colori solo come custom properties: var(--blu-notte), mai un esadecimale nelle regole.'], ['- Fai un design moderno.', '- Elementi uguali: una classe sola.'], ['- Il sito deve essere responsive.', '- Mobile first: solo min-width, con breakpoint 576px e 768px.'], ['- Se una regola non funziona, usa !important.', '- Mai !important.']],
  simula(testo) {
    const messaggi = [], di = (t, tipo = 'log') => messaggi.push({ tipo, testo: t }), fm = testo.match(/^---\n([\s\S]*?)\n---/), regole = testo.replace(/^---\n[\s\S]*?\n---/, '').split('\n').map((r) => r.trim()).filter((r) => /^[-*]\s+\S/.test(r));
    const giudica = (r) => (/!\s*important/i.test(r) && !/\b(mai|niente|no|non|senza|vietato)\b(?!.*\bfunziona)/i.test(r) ? 'va contro lo stile del corso' : /pulit|modern|bell|accattivant|ordinat|elegant|professional|\bbuon/i.test(r) ? 'non si può controllare: che cosa vuol dire, di preciso?' : /\d|var\(|classe|!important|float|flex|grid|alt|rem|min-width|:root|framework/i.test(r) ? null : 'è troppo generica: manca un nome o un numero');
    di('Controllo delle regole, una per una:', 'domanda');
    const no = regole.filter((r) => { const g = giudica(r); di(`${g ? '✗' : '✓'} ${r.replace(/^[-*]\s+/, '')}${g ? `\n   ${g}` : ''}`, g ? 'errore' : 'log'); return g; });
    const ha = (q) => regole.some((r) => q.test(r));
    const problema = !fm || !/name:\s*\S/.test(fm[1]) || !/description:\s*\S/.test(fm[1]) ? 'All\'inizio servono ancora <code>name</code> e <code>description</code>, tra le due righe <code>---</code>.'
      : regole.length < 3 ? 'Scrivi almeno tre regole, una per riga, che comincino con un trattino.'
      : no.length ? `${no.length === 1 ? 'C\'è una regola' : `Ci sono ${no.length} regole`} che un collega non saprebbe controllare, o che va contro lo stile del corso.`
      : !ha(/576/) || !ha(/768/) ? 'Manca una regola sui breakpoint del corso: 576 e 768.' : !ha(/var\(/) ? 'Manca una regola sui colori: con quale scrittura si usano? (<code>var(--nome)</code>)' : null;
    return { messaggi, problema };
  },
  sospettati: [
    ['regole', 'Le regole vaghe', 'Nessuno può dire se sono state rispettate'],
    ['agente', 'L\'agente', 'Non ha letto la skill', 'network', 'Nel registro c\'è: l\'agente ha aperto <code>SKILL.md</code> prima di ogni lavoro.'],
    ['descrizione', 'La description', 'Non dice quando usare la skill', 'codice', 'Dice «Usala quando devi creare o modificare una pagina»: chiara, e infatti si accende.'],
    ['token', 'I token', 'Sono finiti a metà del lavoro', 'network', 'Tutti i lavori risultano completati.']
  ],
  luoghi: { codice: '<p>Per ogni regola fatti una domanda: se l\'agente non la rispetta, come faccio a dimostrarlo?</p>', console: '<p>Lo stesso controllo, fatto riga per riga:</p>',
    network: ['Registro dell\'agente', 'Che cosa ha fatto', '<pre>lunedì    letto SKILL.md   scritto style.css   completato\nmartedì   letto SKILL.md   scritto style.css   completato\nmercoledì letto SKILL.md   scritto style.css   completato</pre>'],
    testimone: ['L\'apprendista umano', 'Ha letto le stesse regole', '<blockquote>«Io per “moderno” ho fatto tutto nero. Pina voleva il blu notte. Ma quale blu? E quanti breakpoint? Se mi scrivi 576 e 768, metto 576 e 768.»</blockquote>'] },
  proveValide: ['codice', 'console', 'testimone'], provaSbagliata: 'Il registro scagiona l\'agente. Adesso serve una prova contro le regole.',
  domanda: ['Quale di queste è una buona regola per una skill?', 'Breakpoint solo 576px e 768px', 'Fai un sito moderno e accattivante', 'Scrivi codice pulito', 'Una buona regola si può controllare dopo: sì, no, e basta.'],
  riparazione: 'Riscrivi le regole in modo che si possano <strong>controllare</strong>. Devono esserci i breakpoint del corso (576 e 768) e i colori con <code>var(--nome)</code>.',
  aiuti: ['Sostituisci gli aggettivi con numeri e nomi.', '<code>!important</code> può restare solo in una regola che lo vieta.', 'Per esempio: <code>- Mobile first: breakpoint 576px e 768px.</code> e <code>- Colori solo con var(--nome).</code>'],
  spiegazione: '<p>«Pulito» e «moderno» sono desideri. L\'agente li interpretava ogni volta a modo suo, e nessuno poteva dargli torto. Una regola buona contiene un <strong>nome</strong> o un <strong>numero</strong>.</p>',
  regola: 'Se dopo non puoi controllarla, non è una regola.', citazione: 'Una regola buona è precisa e verificabile',
  archivio: [{ cap: 15, ancora: '155-la-skill-le-nostre-regole', nome: '15.5 La skill: le nostre regole' }, { cap: 15, ancora: '154-asset-componenti-e-custom-properties', nome: '15.4 Custom properties' }, { cap: 15, ancora: '158-errori-comuni', nome: '15.8 Errori comuni' }],
  piste: [['Registro dell\'agente', 'La skill viene letta sempre: l\'agente è innocente.'], ['SKILL.md', 'Nemmeno un numero.']],
  finale: 'Lunedì, martedì, mercoledì: stesso blu. Pina appende le tue regole in cucina, accanto a «sale: 8 grammi».'
});

// ---------- Capitolo 30 ----------
nuovoCaso({
  id: 'busta-illeggibile', capitolo: 30, titolo: 'La busta illeggibile', cliente: { nome: 'Ettore', abito: '#2f5d62', testa: '#a8693c' },
  sommario: 'Il barista virtuale non risponde: il server rifiuta ogni domanda.', argomenti: 'POST, JSON.stringify, API di un LLM',
  racconto: `<p>Ettore vuole un barista virtuale sul sito. Ha la chiave, ha l'indirizzo, ha il modello.</p>
    <blockquote>«Gli faccio una domanda semplice, e mi risponde con un numero: quattrocento. Ho ricontrollato la chiave lettera per
    lettera. Ho cambiato la domanda. Quattrocento. Sempre quattrocento.»</blockquote>
    <p class="piccolo">Il server qui è finto e la chiave pure: nessuna richiesta esce dal gioco.</p>`,
  notizia: ['Spedisce la torta senza scatola', 'All\'arrivo il destinatario trova un\'etichetta: «oggetto». «Indirizzo perfetto. Ma che cosa c\'era dentro?»'],
  file: 'script.js', tipo: 'js', filePrima: 'config.js', pagina: '<h1>Barista virtuale</h1>\n<p id="risposta">…</p>',
  prima: `const configurazioneAI = {
  indirizzo: 'https://llm-finto.test/v1/chat/completions',
  modello: 'modello-finto',
  chiave: 'chiave-di-prova',
};
const domanda = 'Mi consigli un dolce?';
`,
  codice: `const rispostaInPagina = document.getElementById('risposta');

const chiediAllAI = async () => {
  const risposta = await fetch(configurazioneAI.indirizzo, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: \`Bearer \${configurazioneAI.chiave}\`,
    },
    body: {
      model: configurazioneAI.modello,
      messages: [{ role: 'user', content: domanda }],
    },
  });
  if (!risposta.ok) {
    rispostaInPagina.textContent = \`Il server ha risposto \${risposta.status}\`;
    return;
  }
  const dati = await risposta.json();
  rispostaInPagina.textContent = dati.choices[0].message.content;
};

chiediAllAI();
`,
  ripara: [['body: {', 'body: JSON.stringify({'], ['    },\n  });', '    }),\n  });']],
  server: (u, o) => {
    const no = (status, m) => ({ status, corpo: { error: { message: m } } }), h = Object.fromEntries(Object.entries(o.headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
    if (u.pathname !== '/v1/chat/completions') return no(404, 'indirizzo sconosciuto'); if (o.method !== 'POST') return no(405, 'serve POST');
    if (h.authorization !== 'Bearer chiave-di-prova') return no(401, 'chiave non valida');
    let b; try { b = JSON.parse(String(o.body)); } catch { return no(400, 'il body non è JSON'); }
    if (h['content-type'] !== 'application/json' || b.model !== 'modello-finto' || !Array.isArray(b.messages) || !b.messages.length) return no(400, 'richiesta incompleta');
    const d = b.messages.at(-1).content; return { status: 200, corpo: { choices: [{ message: { role: 'assistant', content: `Hai chiesto: "${d}" Ti consiglio la crostata.` } }] } };
  },
  varianti: [{ v: { d: 'Mi consigli un dolce?' } }, { prima: `const configurazioneAI = { indirizzo: 'https://llm-finto.test/v1/chat/completions', modello: 'modello-finto', chiave: 'chiave-di-prova' };\nconst domanda = 'Avete il caffè freddo?';`, v: { d: 'Avete il caffè freddo?' } }],
  verifica({ q, v }) {
    const t = q('#risposta').textContent, n = (t.match(/risposto (\d+)/) || [])[1];
    const perche = { 400: 'il contenuto non si legge, oppure è incompleto', 401: 'la chiave non è arrivata bene', 404: 'l\'indirizzo è cambiato', 405: 'il metodo deve restare POST' };
    if (n) return `Il server risponde ancora ${n}: ${perche[n] || 'qualcosa non va'}.`;
    return t.includes(v.d) && t.includes('crostata') ? null : 'Nella pagina non compare la risposta del barista.';
  },
  sospettati: [
    ['body', 'Il body', 'È un oggetto, e in viaggio diventa testo senza senso'],
    ['chiave', 'La chiave', 'È sbagliata', 'network', 'Questo server con la chiave sbagliata risponde 401. Qui è 400: la chiave l\'ha accettata.'],
    ['limite', 'Il limite', 'Troppe richieste in poco tempo', 'network', 'In quel caso lo status sarebbe 429.'],
    ['indirizzo', 'L\'indirizzo', 'Il server è quello sbagliato', 'testimone', 'Il portiere del server riceve le richieste: l\'indirizzo è giusto.']
  ],
  luoghi: { codice: '<p>Metodo, intestazioni, contenuto. Il contenuto deve viaggiare come testo: lo è?</p>',
    network: '<pre>POST https://llm-finto.test/v1/chat/completions\nStatus:   400 Bad Request\nPayload:  [object Object]\nRisposta: { "error": { "message": "il body non è JSON" } }</pre>',
    testimone: ['Il portiere del server', 'Apre le buste', '<blockquote>«Arrivano, arrivano. Chiave a posto, li faccio passare. Poi apro la busta, e dentro c\'è un biglietto con scritto “oggetto”. Oggetto che cosa? Io so leggere solo il JSON.»</blockquote>'] },
  proveValide: ['codice', 'network', 'testimone'], provaSbagliata: 'Serve una prova di quello che c\'è davvero dentro la richiesta.',
  domanda: ['Perché serve JSON.stringify nel body?', 'Perché fetch manda testo, e un oggetto va trasformato in testo JSON', 'Perché rende la richiesta più veloce', 'Perché nasconde la chiave', 'Guarda il Payload: al posto della domanda c\'è <code>[object Object]</code>.'],
  riparazione: 'Fai arrivare la domanda al server in un formato leggibile.',
  aiuti: ['Il body deve essere una stringa in formato JSON.', 'C\'è una funzione che trasforma un oggetto in JSON: l\'hai usata anche con il localStorage.', 'Scrivi <code>body: JSON.stringify({ … }),</code> e ricordati di chiudere la tonda.'],
  spiegazione: '<p><code>fetch</code> spedisce testo. Un oggetto, trasformato in testo alla buona, diventa <code>[object Object]</code>: il server apre la busta e non capisce. <code>JSON.stringify</code> lo trasforma in JSON.</p>',
  righe: [['Riga 10', 'qui si apre <code>JSON.stringify(</code>…'], ['Riga 13', '…e qui si chiude: graffa, poi tonda.']],
  regola: 'Se nel Payload leggi <code>[object Object]</code>, manca <code>JSON.stringify</code>. E ricorda: una chiave vera non va mai su GitHub.',
  archivio: [{ cap: 30, ancora: '305-la-richiesta-una-post-con-la-chiave', nome: '30.5 La richiesta: una POST con la chiave' }, { cap: 30, ancora: '306-la-risposta-dove-sta-il-testo', nome: '30.6 La risposta: dove sta il testo' }, { cap: 27, ancora: '276-jsonstringify-e-jsonparse', nome: '27.6 JSON.stringify e JSON.parse' }, { cap: 30, ancora: '3012-errori-comuni', nome: '30.12 Errori comuni' }],
  piste: [['Scheda Network', 'Status 400 e Payload <code>[object Object]</code>: la chiave è innocente.'], ['script.js', 'Il body è un oggetto.']],
  finale: '«Ti consiglio la crostata.» Ettore guarda te, tu guardi la crostata di Ada. È d\'accordo anche la macchina.'
});

// ---------- Capitolo 31 ----------
nuovoCaso({
  id: 'amica-smemorata', capitolo: 31, titolo: 'L\'amica smemorata', cliente: { nome: 'Leo', abito: '#3f8f7a', testa: '#3b2a22' },
  sommario: 'Silvia risponde sempre, ma a ogni messaggio dimentica tutto.', argomenti: 'storia della chat, ruoli, map',
  racconto: `<p>Leo chatta con Silvia su Boolzapp. Silvia è un'AI, e Leo un po' ci è rimasto male.</p>
    <blockquote>«Mi sono presentato. Lei: “Piacere, Leo!”. Due righe dopo le chiedo come mi chiamo, e mi dice che non gliel'ho mai
    detto. Siamo amici da un minuto e si è già scordata di me.»</blockquote>
    <p class="piccolo">La Silvia del gioco è finta: cerca il nome nei messaggi che riceve, e risponde solo con quello.</p>`,
  notizia: ['Ogni lettera la prima', 'Il medico riceve dal paziente una sola riga: «Come l\'altra volta». «Quale altra volta?», risponde. Sempre.'],
  file: 'script.js', tipo: 'js', pagina: '<h1>Silvia</h1>\n<div id="chat"></div>', css: '#chat p{padding:8px 12px;border-radius:8px;background:#e8eef4;max-width:80%}#chat p.inviato{background:#d8f3dc;margin-left:auto}',
  filePrima: 'messaggi.js', prima: `const messaggi = [
  { tipo: 'inviato', testo: 'Ciao, mi chiamo Leo!' },
  { tipo: 'ricevuto', testo: 'Piacere, Leo!' },
  { tipo: 'inviato', testo: 'Come mi chiamo?' },
];
const istruzioniSilvia = 'Sei Silvia. Rispondi in italiano.';
`,
  codice: `const preparaMessaggiPerAI = () => {
  const ultimo = messaggi[messaggi.length - 1];
  return [
    { role: 'system', content: istruzioniSilvia },
    { role: 'user', content: ultimo.testo },
  ];
};
`,
  ripara: [[/^[\s\S]*$/, `const preparaMessaggiPerAI = () => {
  const messaggiPerAI = messaggi.map((messaggio) => ({
    role: messaggio.tipo === 'inviato' ? 'user' : 'assistant',
    content: messaggio.testo,
  }));
  return [{ role: 'system', content: istruzioniSilvia }, ...messaggiPerAI];
};
`]],
  fileDopo: 'invio.js', dopo: `const chat = document.getElementById('chat');
const mostra = (tipo, testo) => {
  const fumetto = document.createElement('p');
  fumetto.className = tipo;
  fumetto.textContent = testo;
  chat.append(fumetto);
};
messaggi.forEach((messaggio) => mostra(messaggio.tipo, messaggio.testo));

const chiediRisposta = async () => {
  const risposta = await fetch('https://silvia-finta.test/chat', {
    method: 'POST',
    body: JSON.stringify({ messages: preparaMessaggiPerAI() }),
  });
  const dati = await risposta.json();
  mostra('ricevuto', dati.choices[0].message.content);
};
chiediRisposta();
`,
  server: (u, o) => {
    const m = JSON.parse(o.body).messages, dice = (t) => ({ status: 200, corpo: { choices: [{ message: { content: t } }] } });
    if (!Array.isArray(m) || m.some((x) => !x || !['system', 'user', 'assistant'].includes(x.role) || typeof x.content !== 'string')) return dice('(formato sbagliato: servono role e content, e i ruoli sono system, user e assistant)');
    const nome = m.filter((x) => x.role === 'user').map((x) => x.content.match(/mi chiamo (\p{Lu}\p{L}+)/u)).filter(Boolean).pop(); return dice(nome ? `Ti chiami ${nome[1]}, me l'hai detto tu!` : 'Non me l\'hai mai detto!');
  },
  varianti: [{ v: { n: 'Leo' } }, { prima: 'const messaggi = [{ tipo: \'inviato\', testo: \'Buongiorno!\' }, { tipo: \'ricevuto\', testo: \'Ciao!\' }, { tipo: \'inviato\', testo: \'Io mi chiamo Ines.\' }, { tipo: \'ricevuto\', testo: \'Bel nome!\' }, { tipo: \'inviato\', testo: \'Come mi chiamo?\' }];\nconst istruzioniSilvia = \'Sei Silvia.\';', v: { n: 'Ines' } }],
  verifica({ qq, v }) {
    if (typeof preparaMessaggiPerAI !== 'function') return 'La funzione <code>preparaMessaggiPerAI</code> deve restare: la usa <code>invio.js</code>.';
    const m = preparaMessaggiPerAI(), t = (qq('#chat p').at(-1) || {}).textContent || '';
    if (!Array.isArray(m)) return 'La funzione deve restituire un array di messaggi.';
    if (m[0]?.role !== 'system') return 'Le istruzioni di Silvia devono restare al primo posto, con <code>role: \'system\'</code>.';
    if (t.startsWith('(formato')) return 'Ogni messaggio deve avere <code>role</code> e <code>content</code>. I ruoli sono <code>system</code>, <code>user</code> e <code>assistant</code>.';
    if (m.length !== messaggi.length + 1) return `Alla chat di ${messaggi.length} messaggi dovrebbero corrispondere ${messaggi.length + 1} elementi (le istruzioni più tutta la chat), invece sono ${m.length}.`;
    if (messaggi.some((x, i) => m[i + 1].role !== (x.tipo === 'inviato' ? 'user' : 'assistant') || m[i + 1].content !== x.testo)) return 'I messaggi ci sono tutti, ma a qualcuno hai dato il ruolo o il testo sbagliato: i tuoi sono <code>user</code>, quelli di Silvia <code>assistant</code>.';
    return t.includes(v.n) ? null : 'Silvia non ricorda ancora il nome.';
  },
  sospettati: [
    ['storia', 'La storia tagliata', 'All\'AI arriva solo l\'ultimo messaggio'],
    ['modello', 'Il modello', 'Ha una memoria che si guasta', 'testimone', 'Un modello non ha memoria tra una richiesta e l\'altra: non può guastarsi quello che non c\'è.'],
    ['array', 'L\'array', 'Il messaggio con il nome non è stato salvato', 'elements', 'Il fumetto «mi chiamo Leo» è in pagina: il messaggio è stato salvato.'],
    ['sistema', 'Le istruzioni', 'Dicono a Silvia di non ricordare', 'codice', 'Le istruzioni dicono solo chi è e in che lingua risponde.']
  ],
  luoghi: { codice: '<p>Questa funzione prepara la busta per l\'AI. Che cosa ci mette dentro?</p>', elements: '<p>La chat, come la vede Leo:</p>',
    network: '<p>Quello che è partito davvero:</p><pre>Payload: { "messages": [\n  { "role": "system", "content": "Sei Silvia. Rispondi in italiano." },\n  { "role": "user", "content": "Come mi chiamo?" }\n] }</pre>',
    testimone: ['La bibliotecaria', 'Conosce quei modelli', '<blockquote>«Immagina una persona gentilissima che si sveglia a ogni domanda senza ricordare nulla. Se vuoi che sappia com\'è andata la conversazione, gliela devi far rileggere. Tutta. Ogni volta.»</blockquote>'] },
  proveValide: ['codice', 'network', 'testimone'], provaSbagliata: 'In pagina il nome c\'è. Ma all\'AI è arrivato? Serve una prova di quello che le è stato spedito.',
  domanda: ['Che cosa ricorda l\'AI tra una richiesta e l\'altra?', 'Niente: ogni volta bisogna mandarle tutta la chat', 'Gli ultimi due messaggi', 'Tutto quello che compare nella pagina', 'La pagina la vede Leo, non l\'AI. A lei arriva solo il contenuto della richiesta.'],
  riparazione: 'La funzione deve restituire le istruzioni <strong>e tutta la chat</strong>, nel formato <code>{ role, content }</code>.',
  aiuti: ['Serve un oggetto per ogni messaggio: è un lavoro da <code>map</code>.', 'I messaggi <code>\'inviato\'</code> hanno il ruolo <code>\'user\'</code>, quelli <code>\'ricevuto\'</code> il ruolo <code>\'assistant\'</code>.', 'Restituisci <code>[{ role: \'system\', content: istruzioniSilvia }, ...messaggiPerAI]</code>, dove <code>messaggiPerAI</code> è il risultato di <code>map</code>.'],
  spiegazione: '<p>Silvia non dimentica: <strong>non ha mai saputo</strong>. A ogni richiesta riceveva solo l\'ultima riga. La memoria della chat la tiene il tuo codice, e va spedita tutta, ogni volta.</p>',
  righe: [['Riga 2', '<code>map</code> trasforma ogni messaggio nel formato dell\'AI.'], ['Riga 3', 'i tuoi sono <code>user</code>, quelli di Silvia <code>assistant</code>.'], ['Riga 6', 'prima le istruzioni, poi tutta la chat con lo spread.']],
  regola: 'La memoria di una chat è l\'array che mandi.', citazione: 'L\'AI non ricorda niente tra una richiesta e l\'altra',
  archivio: [{ cap: 31, ancora: '315-il-formato-per-lai', nome: '31.5 Il formato per l\'AI' }, { cap: 31, ancora: '316-la-risposta-di-silvia', nome: '31.6 La risposta di Silvia' }, { cap: 22, ancora: '223-map-un-array-nuovo-trasformato', nome: '22.3 map' }, { cap: 31, ancora: '3110-errori-comuni', nome: '31.10 Errori comuni' }],
  piste: [['Scheda Network', 'Nel Payload c\'è solo l\'ultima domanda.'], ['script.js', '<code>messaggi[messaggi.length - 1]</code>.']],
  finale: '«Ti chiami Leo, me l\'hai detto tu!» Leo sorride allo schermo. Tu, piano, chiudi la porta.'
});
