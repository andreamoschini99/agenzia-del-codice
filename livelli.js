// La storia: il livello 0 è il tutorial, poi un livello per ogni capitolo del manuale, dal più facile al più difficile. Un capitolo nuovo aggiunge da solo il suo livello, e il finale si sposta in fondo con lui. Un livello si apre quando il precedente è completato,
// e si lavora a un caso solo alla volta. 🤖 GENERATO: la storia di Zero è inventata per il gioco.

const LIVELLI = CASI.sort((a, b) => a.capitolo - b.capitolo);
const livelloDi = (c) => LIVELLI.indexOf(c); // il numero del livello è quello del capitolo
const ULTIMO = LIVELLI.length - 1;
// Esercizi di un livello: due allenamenti, una sfida da zero e, in fondo a ogni parte, un progetto con più file
const ESERCIZI = [...VERSIONI, ...SFIDE], eserciziDi = (n) => ESERCIZI.filter((x) => x.capitolo === n), nomeDi = (x) => (x.progetto ? 'Progetto' : x.sfida ? 'Sfida da zero' : 'Allenamento');
const quantiFatti = (l) => l.filter((x) => stelleDi(x)).length;
const casoDi = (x) => (ESERCIZI.includes(x) ? CASI.find((c) => c.capitolo === x.capitolo) : x);

// ---------- Stelle ----------
const stelleDi = (x) => salvati._stelle?.[x.id] || 0;
const completato = (c) => stelleDi(c) > 0;
// Errori: accuse o cause sbagliate, aiuti chiesti (i favori degli abitanti non contano), riparazioni che non funzionano
const errori = (s) => (s.accuse || 0) + (s.sbagli || 0) + s.aiuti - (s.gratis || 0) + (s.prove || 0) + (s.vista ? 3 : 0); // vista: la soluzione guardata prima di riuscire
const voto = (s) => (errori(s) === 0 ? 3 : errori(s) <= 2 ? 2 : 1);
const disegnaStelle = (n) => `<span class="stelle" role="img" aria-label="${n === 1 ? '1 stella' : `${n} stelle`} su 3">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
const stelleTotali = () => CASI.reduce((t, c) => t + (c.capitolo ? stelleDi(c) : 0), 0), stelleMassime = ULTIMO * 3; // il livello 0 è di prova e non conta
const REGOLE_STELLE = '<strong>3 stelle</strong>: nessun errore e nessun aiuto. <strong>2 stelle</strong>: uno o due. <strong>1 stella</strong>: tre o più, ma il livello è completato. Finiti gli aiuti puoi guardare la soluzione, e anche così la stella è una. Contano le accuse sbagliate, gli aiuti e le riparazioni che non funzionano. I luoghi visitati e il manuale sono sempre gratis. Il livello 0 è di prova: le sue stelle non entrano nel totale.';
function registra(x, s) { const v = voto(s); s.voto = v; delete s.prima; (salvati._stelle ||= {})[x.id] = Math.max(v, stelleDi(x)); segnaFinale(); salva(); return v; }
// Una riparazione sbagliata conta una volta sola: rilanciare lo stesso codice, o quello di partenza, non costa niente
function contaProva(x, s) { if (x.sfida) return; /* da zero si va per tentativi */ const c = s.codice.trim(); if (s.fase === 'chiuso' || c === x.codice.trim() || (s.bocciati ||= []).includes(c)) return; s.bocciati.push(c); s.prove = (s.prove || 0) + 1; salva(); }

// ---------- Un caso alla volta, in ordine ----------
const frontiera = () => LIVELLI.find((c) => !completato(c) && (c.capitolo || !salvati._saltato)); // chi salta il tutorial comincia dal livello 1
const sbloccato = (c) => !c.capitolo || completato(c) || c === frontiera() || avviato(c);
const avviato = (x) => { const s = salvati[x.id]; return !!s && s.fase !== 'chiuso' && (x.sfida ? s.codice !== x.codice || s.aiuti > 0 : ESERCIZI.includes(x) ? s.fase === 'ripara' || s.sbagli > 0 : s.sospetti.length > 0); };
const casoAperto = () => LIVELLI.find((c) => sbloccato(c) && avviato(c)) || ESERCIZI.find((v) => completato(casoDi(v)) && avviato(v)) || null;
// Perché non si può aprire adesso? null = si può
function blocco(x) {
  const c = casoDi(x), f = frontiera(), a = casoAperto();
  if (x !== c && !completato(c)) return `«${x.titolo}» si apre quando completi il livello ${livelloDi(c)}.`;
  if (!sbloccato(c)) return `Il livello ${livelloDi(c)} è ancora chiuso. Prima completa il livello ${livelloDi(f)}, «${f.titolo}».`;
  return a && a !== x ? `Un caso alla volta: stai già lavorando a «${a.titolo}». Finiscilo, oppure abbandonalo.` : null;
}
function abbandona(x) { const p = salvati[x.id]?.prima; if (p) salvati[x.id] = p; else delete salvati[x.id]; salva(); }
// Rigiocare: si riparte da zero, ma le stelle migliori restano. "prima" serve a tornare indietro se si abbandona
function rigioca(x) { const vecchio = salvati[x.id]; delete salvati[x.id]; const s = ESERCIZI.includes(x) ? statoVersione(x) : statoDi(x); if (vecchio?.fase === 'chiuso') s.prima = { ...vecchio, prima: undefined }; salva(); }
// Chi esce da una partita rigiocata senza averla cominciata ritrova la soluzione di prima
function ripulisci() { for (const x of [...CASI, ...ESERCIZI]) if (salvati[x.id]?.prima && !avviato(x)) abbandona(x); }
// Progressi di prima che esistessero i livelli: i casi già chiusi ricevono le loro stelle
function adotta() { for (const x of [...CASI, ...ESERCIZI]) if (salvati[x.id]?.fase === 'chiuso' && !stelleDi(x)) registra(x, salvati[x.id]); segnaFinale(); }
function daCapo() { // il tutorial già fatto resta fatto
  const prova = stelleDi(LIVELLI[0]); for (const x of [...CASI, ...ESERCIZI]) if (x.capitolo) delete salvati[x.id]; for (const k of ['_stelle', '_atto', '_caso', '_posizione', '_quiz', '_favori', '_aiuti', '_finali', '_ritorno', '_arrivo', '_festa', '_memoria', '_giorno', '_ora', '_serie']) delete salvati[k]; if (prova) salvati._stelle = { [LIVELLI[0].id]: prova }; salva(); }

// ---------- La storia ----------
// scena: il tipo di indizio (mondo/scene.js) e due frasi, per la scena che apre ogni parte dopo la prima. apertura: la stessa storia per intero, si rilegge in Livelli.
// Il finale sta sempre sull'ultimo livello che esiste. Finché i livelli sono 31 la storia si chiude nella sesta parte, dopo si chiude alla Riva Nuova.
const CRESCIUTA = ULTIMO > 31;
// L'arrivo in città (mondo/scene.js): una frase per inquadratura. {nome} è il nome del personaggio. Finché un livello non è completato il suo palazzo è in rovina
const ARRIVO = ['C\'era un\'isola fatta di codice. Ogni palazzo teneva acceso un pezzo del web.', 'Poi sono arrivati gli errori. Piccoli, uno ogni sera. Nessuno li ha corretti.', 'Finché una notte non ha funzionato più niente. Le luci si sono spente, i muri hanno ceduto.',
  'Zero, detective dell\'isola, stava indagando. Da quella notte non si trova più.', 'Stasera, però, qualcuno è venuto a riaprire l\'agenzia.', 'Tocca a te, {nome}.'];
const FESTA = ['Una finestra alla volta, l\'isola si è riaccesa.', 'Tutta. E al faro, da stasera, c\'è una luce in più.'];
const ATTI = [
  { da: 0, a: 3, nome: 'La scrivania vuota', grado: 'Apprendista', apertura: '<p>Oggi è il tuo primo giorno all\'Agenzia del Codice. Sulla porta c\'è ancora il nome di chi l\'ha fondata: <strong>Zero</strong>. Dentro, nessuno.</p><p>Sulla scrivania trovi un cappello, una chiave e un diario. Le sue pagine sono state strappate. Sulla copertina, un biglietto: «Qualcuno sta facendo a pezzi l\'isola. Comincia dal facile. I clienti hanno le mie pagine.»</p>' },
  { da: 4, a: 12, nome: 'Le colline storte', scena: ['muro', 'Quassù le case hanno perso le misure. Niente è rotto davvero: è solo fuori posto.', 'Su un muro, la firma senza nome che conosci già.'], grado: 'Agente', apertura: '<p>Tre pagine, e già una firma senza nome: «Tanto funziona». Qualcuno la lascia dove qualcosa si rompe.</p><p>Le altre tracce salgono verso le colline, dove le case hanno perso le misure. Lassù niente è rotto davvero. È solo fuori posto.</p>' },
  { da: 13, a: 15, nome: 'Il testimone artificiale', scena: ['corsa', 'Sulle Alture c\'è una macchina che risponde a tutto. Zero l\'ha interrogata prima di te.', 'Qualcuno attraversa la strada di corsa. Porta un cappello, e non si volta.'], grado: 'Agente esperto', gradoF: 'Agente esperta', apertura: '<p>Nove case raddrizzate. Nei racconti torna sempre una figura con il cappello che corre, di notte.</p><p>Dalle Alture arriva un invito: lì c\'è una macchina che risponde a tutto. Zero l\'ha interrogata prima di te. Vale la pena ascoltarla, e vale la pena non fidarsi.</p>' },
  { da: 16, a: 22, nome: 'Un nome in una variabile', scena: ['zeta', 'La macchina ha trovato una sola iniziale su tutte le pagine rotte.', 'Z. È Zero il colpevole? O qualcuno usa il suo nome?'], grado: 'Detective', apertura: '<p>La macchina ha trovato una sola iniziale su tutte le pagine rotte: Z.</p><p>È Zero il colpevole? O qualcuno usa il suo nome? La risposta è in centro, dove il codice smette di stare fermo e comincia a decidere.</p>' },
  { da: 23, a: 29, nome: 'La luce del faro', scena: ['faro', 'Le pagine che mancano parlano di cose che succedono quando qualcuno preme, aspetta, ricorda.', 'Da qualche sera il faro si accende da solo. E lì sotto c\'è qualcuno.'], grado: 'Detective scelto', gradoF: 'Detective scelta', apertura: '<p>Resta un solo nome, e una sola abitudine che nessuno sa dire.</p><p>Da qualche sera il faro si accende da solo. Le pagine che mancano parlano di cose che succedono quando qualcuno preme, aspetta, ricorda. Sono i casi più difficili: prenditi il tempo che serve.</p>' },
  CRESCIUTA
    ? { da: 30, a: 31, nome: 'La busta senza indirizzo', scena: ['busta', 'Quello che hai imparato finora serve tutto insieme.', 'Dalle Alture è partita una busta con il tuo nome. Chi l\'ha lasciata si allontana piano.'], grado: 'Guida dell\'agenzia', apertura: '<p>Dalle Alture è partita una busta con il tuo nome, ma nessuno riesce ad aprirla. E il diario non finisce qui: ogni volta che l\'isola cresce, Zero aggiunge una pagina.</p><p>Quello che hai imparato finora serve tutto insieme. Chi ti aspetta alla fine, forse, lo hai già capito.</p>' }
    : { da: 30, a: 31, nome: 'L\'ultima lettera', scena: ['busta', 'Due pagine ancora. Quello che hai imparato finora serve tutto insieme.', 'Dalle Alture è partita una busta con il tuo nome. Chi l\'ha lasciata si allontana piano.'], grado: 'Guida dell\'agenzia', apertura: '<p>Due pagine. Dalle Alture è partita una busta con il tuo nome, ma nessuno riesce ad aprirla.</p><p>Quello che hai imparato finora serve tutto insieme. Chi ti aspetta alla fine, forse, lo hai già capito.</p>' }
];
// I capitoli che il manuale guadagna lezione dopo lezione. Questa parte si allunga da sola, e in fondo c'è il finale.
if (CRESCIUTA) ATTI.push({ da: 32, a: ULTIMO, nome: 'La Riva Nuova', scena: ['riva', 'Dove c\'era solo erba hanno aperto una strada. A ogni lezione nuova si alza un palazzo.', 'L\'ultima lettera di Zero è passata di mano in mano, fino in fondo.'], grado: 'Titolare dell\'agenzia', apertura: `<p>L'isola cresce. A est, dove c'era solo erba, hanno aperto una strada: a ogni lezione nuova si alza un palazzo, e con lui arriva un cliente.</p><p>L'ultima lettera di Zero è passata di mano in mano fino in fondo alla strada. Ce l'ha il cliente del livello ${ULTIMO}.</p>` });
const attoDi = (c) => ATTI.find((a) => livelloDi(c) >= a.da && livelloDi(c) <= a.a);
// Una pagina del diario per ogni livello completato
const PAGINE = [
  'Ho cominciato anch\'io dal porto. Prima di chiederti chi ha rotto una pagina, impara da dove arriva.',
  'Sotto la porta di Nora ho trovato un biglietto: «Tanto funziona». Nessuna firma. Quella calligrafia l\'ho già vista.',
  'Il faro tiene nota di ogni commit: chi, quando, che cosa. Se cerchi una firma, comincia da lì.',
  'La scatola di Berta era giusta, il conto no. Sul retro della fattura, di nuovo: «Tanto funziona».',
  'Una cosa fuori posto si aggancia al primo punto fermo che trova. Succede anche alle persone.',
  'Due ordini opposti, e vince il più preciso. Chi ha scritto l\'altro non ha mai ricontrollato. Perché?',
  'Ho inseguito una figura con il cappello fino da Rosa. Era il mio riflesso nella vetrina.',
  'Elio ha visto qualcuno correre, quella notte. Non sa chi. Correva, dice, come chi è in ritardo.',
  'L\'ultimo biglietto del cinema di Bruno è intestato a «Z.». Strano: quel film non me lo ricordo.',
  'Si contano le linee, non le colonne. Ogni volta che conto bene ho un sospettato in meno.',
  'Una parola di troppo, e cade tutta la mappa. Chi l\'ha scritta non ha riaperto la pagina nemmeno una volta.',
  'Dalla collina si vede tutta l\'isola. I primi guasti sono tutti intorno a casa mia.',
  'Ho chiesto a una macchina chi fosse il colpevole. Ha risposto con grande sicurezza. Ha detto: il gatto.',
  'Se la domanda è vaga, la risposta è di qualcun altro. Ho riscritto la mia: chi ha toccato per ultimo tutte queste pagine?',
  'All\'agente ho dato una regola sola: fatti, non opinioni. Mi ha riportato un\'iniziale. Z.',
  'Z come Zero, so che cosa stai pensando. Tieni quel nome in una variabile: il valore può ancora cambiare.',
  'Se la colpa è mia, perché non me lo ricordo? Altrimenti, chi usa il mio nome?',
  'Ho rifatto lo stesso giro tre volte. Alla terza ho capito che era sbagliato il giro, non la strada.',
  'Ho messo in fila tutti i guasti e ho cercato il più vecchio. È nella mia agenzia.',
  'Ho chiesto a Carla che cosa fosse successo, e alla prima risposta ho smesso di ascoltare. Lo faccio da anni.',
  'Certe cose esistono solo dentro una stanza, e fuori nessuno ne sa niente. La stanza, stavolta, è il faro.',
  'Ho filtrato tutto. Resta un nome solo, e un\'abitudine. Il nome non basta a spiegare.',
  'La luce si è accesa prima che qualcuno premesse il pulsante. Al faro mi aspettavano.',
  'Aggiungere senza cancellare quello che c\'era. Vale per le liste, e per i ricordi.',
  'Ho aperto la mia scheda. Nome: Zero. Mestiere: detective. Abitudine: undefined.',
  'Credevo che il colpevole e il suo gemello fossero due. Era una persona sola, con due nomi.',
  'Ho salvato tutto per iscritto. Questa volta non posso fare finta di dimenticare.',
  'Volevo la risposta prima che arrivasse. Eccola, l\'abitudine: la fretta.',
  'Quando qualcosa va storto, dirlo è già metà della riparazione. Lo dirò.',
  'Ho scritto al posto giusto, con la chiave giusta. Questa volta ho aspettato la risposta, e l\'ho letta fino in fondo.',
  'Ho messo tutto quello che ho da dirti in una lettera. L\'ho affidata a chi arriva per ultimo: io, per una volta, non ho fretta.'
];
const VIGILIA = 'Busta chiusa bene, indirizzo giusto, chiave al suo posto. L\'ultima lettera è per te.'; // sul penultimo livello
const LETTERA = 'Non c\'è mai stato un sabotatore. «Tanto funziona» lo scrivevo io, ogni sera, per tornare a casa prima. L\'isola lo ha imparato da me. Tu invece hai riaperto ogni pagina, e l\'hai controllata. L\'agenzia è tua. Io resto al faro: passa quando vuoi, senza fretta. Zero';
// Chi era già arrivato in fondo, quando il manuale cresce trova la storia riaperta e, sul nuovo ultimo livello, un poscritto diverso
const finali = () => salvati._finali || [];
function segnaFinale() { // a quale livello finiva la storia, ogni volta che la si è completata
  const f = finali(); if (!frontiera() && !f.includes(ULTIMO)) salvati._finali = [...f, ULTIMO];
  else if (!f.length && CRESCIUTA && LIVELLI.slice(1, 32).every(completato)) salvati._finali = [31]; }
const daRiaprire = () => { const f = finali(); return f.length > 0 && !f.includes(ULTIMO) && salvati._ritorno !== ULTIMO; };
const RIAPERTA = '<p>Avevi letto la parola «fine». L\'aveva letta anche Zero, e non gli è piaciuta. Stamattina, nella cassetta dell\'agenzia:</p><p>«Ho riaperto la lettera. L\'isola è cresciuta, e io l\'avevo chiusa troppo in fretta. Di nuovo la fretta, vedi? La riscrivo: te la dà l\'ultimo cliente.»</p>';
const POSCRITTI = ['P.S. Questa lettera l\'ho riscritta. La prima volta credevo che l\'isola fosse finita.', 'P.S. Ogni volta che la finisco, qualcuno costruisce un palazzo. Ho smesso di usare la penna: adesso uso la matita.', 'P.S. Ormai la riscrivo volentieri. Una storia che cresce è un buon segno.'];
const lettera = () => { const n = finali().filter((x) => x < ULTIMO).length; return LETTERA + (n ? `</p><p>${POSCRITTI[(n - 1) % POSCRITTI.length]}` : ''); };
// I casi nuovi portano la loro pagina nel campo "diario": si legge nel diario quando il livello non è più l'ultimo. Il livello 0 ha un biglietto
const BIGLIETTO = 'Un biglietto: «Se lo leggi, sai già come si fa. Le mie pagine le ho date ai clienti: comincia dal porto. Zero».';
const paginaDi = (c) => (!c.capitolo ? BIGLIETTO : c.capitolo === ULTIMO ? lettera() : c.capitolo === ULTIMO - 1 ? VIGILIA : PAGINE[c.capitolo - 1] || c.diario);
const titoloPagina = (c) => (!c.capitolo ? 'Nel cartone della pizza' : c.capitolo === ULTIMO ? 'L\'ultima lettera di Zero' : `Dal diario di Zero, pagina ${c.capitolo}`);
const diario = () => LIVELLI.map((c) => (c.capitolo && completato(c) ? `<li value="${c.capitolo}"><p>${paginaDi(c)}</p></li>` : '')).join('');
// Il grado segue il livello più alto completato: un livello aggiunto dopo non lo fa scendere
const gradoOra = () => { const a = attoDi(LIVELLI[Math.min(ULTIMO, LIVELLI.reduce((m, c, i) => (completato(c) ? i : m), -1) + 1)]); return genere(a.grado, a.gradoF || a.grado); };
