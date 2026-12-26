// Domande in più su ogni capitolo, per il ripasso, gli abitanti e le tre porte. 🤖 GENERATO a partire dalle sezioni del manuale indicate.
// Ogni riga: [sezione, domanda, risposta giusta, sbagliata, sbagliata, perché]. Domanda e risposte sono testo semplice, senza tag; il perché può avere codice.
// L'id di una domanda è il suo posto nell'elenco del capitolo ("4-d2"), e i salvataggi lo ricordano: aggiungi le domande nuove in fondo al capitolo, senza spostare le altre.
const DOMANDE = [];
const domande = (cap, righe) => righe.forEach(([sez, testo, si, no1, no2, perche], i) => DOMANDE.push({ id: `${cap}-d${i + 1}`, cap, sez, testo, perche, giusta: 'a', opzioni: [{ id: 'a', testo: si }, { id: 'b', testo: no1 }, { id: 'c', testo: no2 }] }));

domande(1, [
  ['1.1', 'Quando apri un sito, chi fa la richiesta?', 'Il client, cioè il browser', 'Il server', 'Il DNS', 'Il <strong>client</strong> chiede, il <strong>server</strong> risponde con i file della pagina.'],
  ['1.2', 'Che differenza c\'è tra dominio e hosting?', 'Il dominio è il nome, l\'hosting tiene i file', 'Nessuna: sono due parole per la stessa cosa', 'Il dominio tiene i file, l\'hosting è il nome', 'Il dominio è il nome del sito. L\'hosting è il server, sempre acceso, che conserva i file. Spesso si comprano separatamente.'],
  ['1.3', 'Chi decide che cosa succede quando clicchi un pulsante?', 'JavaScript', 'HTML', 'CSS', 'HTML fa la struttura, CSS l\'aspetto, <strong>JavaScript il comportamento</strong>.'],
  ['1.4', 'Una pagina usa prompt e alert. Come la apri?', 'Con un doppio clic sul file', 'Con Live Server', 'Dal terminale', '<code>alert</code> e <code>prompt</code> bloccano la pagina, e Live Server la ricaricherebbe di continuo.'],
  ['1.5', 'Un\'AI ti chiede la chiave di un servizio per aiutarti. Che fai?', 'Non la incollo mai, nemmeno in uno screenshot', 'La incollo, e poi cancello la chat', 'Mando uno screenshot, così non è testo', 'Chi ha la chiave può entrare nei tuoi account. Quello che invii a un servizio esterno esce dal tuo controllo.']
]);
domande(2, [
  ['2.1', 'Che cosa va dentro head?', 'Le informazioni sulla pagina, come il titolo della scheda', 'La testata con il menu', 'Il primo titolo che si legge', '<code>head</code> contiene charset, viewport e <code>title</code>. Quello che si vede sta nel <code>body</code>, anche la testata, che è <code>header</code>.'],
  ['2.2', 'Qual è la differenza tra id e class?', 'L\'id è unico nella pagina, la class si ripete', 'La class è unica nella pagina, l\'id si ripete', 'L\'id è per il CSS, la class per JavaScript', 'Un <code>id</code> indica un elemento solo. Una <code>class</code> si può dare a quanti elementi vuoi.'],
  ['2.5', 'Un link dentro un paragrafo va a capo?', 'No, è un elemento inline', 'Sì, ogni tag va a capo', 'Solo se il testo è lungo', 'Gli elementi <strong>inline</strong> (<code>a</code>, <code>span</code>, <code>strong</code>) restano nella riga. I <strong>block</strong> (<code>p</code>, <code>div</code>) vanno a capo.'],
  ['2.6', 'Sei in pagine/contatti.html. Come arrivi a img/foto.jpg?', '../img/foto.jpg', 'img/foto.jpg', 'pagine/img/foto.jpg', 'Il percorso parte dal file in cui scrivi. <code>../</code> esce dalla cartella <code>pagine</code>, poi si entra in <code>img</code>.'],
  ['2.4', 'Quanti tag main ci vogliono in una pagina?', 'Uno solo', 'Uno per sezione', 'Quanti ne servono', '<code>main</code> è il contenuto principale, e ce n\'è uno. Per dividere il contenuto si usa <code>section</code>.'],
  ['2.7', 'In un file HTML vuoto scrivi un punto esclamativo e premi Tab. Che cosa ottieni?', 'Lo scheletro completo della pagina', 'Un commento', 'Un messaggio di errore', 'È <strong>Emmet</strong>: scrive lo scheletro al posto tuo, compresa la riga del viewport.']
]);
domande(3, [
  ['3.1', 'Che differenza c\'è tra Git e GitHub?', 'Git sta sul tuo computer, GitHub è online', 'Sono lo stesso programma, GitHub è il nome nuovo', 'Git è per chi lavora da solo, GitHub per le aziende', '<strong>Git</strong> registra la storia del progetto. <strong>GitHub</strong> è un servizio che ospita i repository e permette di condividerli.'],
  ['3.5', 'Hai fatto git add. Dove sono le tue modifiche?', 'Nella staging area', 'Nel repository', 'Su GitHub', 'Il percorso è: cartella di lavoro, <code>git add</code>, staging area, <code>git commit</code>, repository, <code>git push</code>, GitHub.'],
  ['3.6', 'Quale git reset può farti perdere lavoro?', 'Quello con --hard', 'Quello con --soft', 'Quello senza opzioni', '<code>--soft</code> lascia le modifiche in staging, quello normale nei file. <code>--hard</code> le cancella.'],
  ['3.7', 'Perché il file .env va nel .gitignore fin dal primo commit?', 'Contiene chiavi, e nella storia ci resterebbero', 'È un file troppo pesante', 'Git non sa leggere i file che iniziano con il punto', 'Quello che entra in un commit resta nella storia. Una chiave finita online va rigenerata.'],
  ['3.8', 'Hai già il repository sul computer, e vuoi i commit nuovi. Quale comando usi?', 'git pull', 'git clone', 'git init', '<code>git clone</code> copia un repository la prima volta. <code>git pull</code> scarica le novità in una copia che hai già.'],
  ['3.10', 'Per consegnare un esercizio, quale repository cloni?', 'Il mio fork', 'Quello originale del corso', 'Nessuno: si carica uno zip', 'Prima il <strong>fork</strong>, poi il clone del <strong>tuo</strong> fork. Sull\'originale non hai il permesso di fare push.']
]);
domande(4, [
  ['4.1', 'Il colore è scritto nel file esterno e anche in style="" sul tag. Chi vince?', 'Quello in style, sul tag', 'Quello nel file esterno', 'Nessuno dei due: è un errore', 'Lo stile inline vince sul tag <code>style</code> e sul file esterno. Proprio per questo va evitato.'],
  ['4.2', 'Che cosa seleziona .card h2?', 'Gli h2 dentro una card', 'Le card e tutti gli h2', 'Gli h2 che hanno la classe card', 'Lo spazio vuol dire <strong>dentro</strong>: prima il genitore, poi il discendente.'],
  ['4.5', 'Che cosa vuol dire padding: 10px 20px?', '10 sopra e sotto, 20 ai lati', '10 ai lati, 20 sopra e sotto', '10 sopra, 20 sotto', 'Con due valori: prima il verticale, poi l\'orizzontale. Con quattro si va in senso orario, partendo da sopra.'],
  ['4.5', 'Un blocco ha margin-bottom 30px, quello sotto margin-top 50px. Quanto distano?', '50px', '80px', '30px', 'I margini verticali <strong>collassano</strong>: vale il più grande, non la somma.'],
  ['4.6', 'width 100px, padding 10px, bordo 2px, border-box. Quanto è larga la scatola?', '100px', '124px', '112px', 'Con <code>border-box</code> la <code>width</code> comprende padding e bordo. Con <code>content-box</code> farebbe 124.'],
  ['4.4', 'Hai cambiato un colore nell\'inspector. Dopo un ricaricamento che cosa succede?', 'La modifica sparisce', 'La modifica resta nel file CSS', 'Il browser chiede se salvarla', 'L\'inspector serve per provare. Quello che funziona va ricopiato nel file.']
]);
domande(5, [
  ['5.1', 'Il contenuto è più alto della scatola. Che cosa fa overflow: auto?', 'Aggiunge una barra per scorrere, se serve', 'Taglia quello che avanza', 'Allarga la scatola', '<code>hidden</code> taglia, <code>auto</code> mette la barra di scorrimento solo quando serve.'],
  ['5.6', 'Rispetto a che cosa si posiziona un elemento absolute?', 'Al primo antenato con position non static', 'Sempre alla finestra', 'Sempre al genitore diretto', 'Per questo la ricetta è: contenitore <code>relative</code>, figlio <code>absolute</code>. Se non trova nessuno, si aggancia alla pagina.'],
  ['5.7', 'Quale position scorre con la pagina, e poi si ferma in alto?', 'sticky', 'fixed', 'relative', '<code>sticky</code> resta nel flusso e si ferma quando arriva alla distanza indicata. <code>fixed</code> è sempre agganciato alla finestra.'],
  ['5.7', 'Scrivi z-index: 10 su un elemento static. Che cosa succede?', 'Niente', 'Passa davanti a tutti', 'Va dietro agli altri', '<code>z-index</code> funziona sugli elementi con una <code>position</code> diversa da <code>static</code>.'],
  ['5.4', 'Scrivi background: lightgray sotto background-image. Dov\'è finita l\'immagine?', 'La shorthand l\'ha azzerata', 'È sotto il grigio, coperta', 'Il file non si è caricato', 'Una shorthand reimposta <strong>tutte</strong> le proprietà del gruppo, anche quelle che non scrivi.'],
  ['5.5', 'Che cosa vuol dire min-height: 100vh?', 'Alto almeno quanto la finestra', 'Alto al massimo quanto la finestra', 'Alto 100 pixel', '<code>vh</code> è una percentuale dell\'altezza della finestra. <code>min-</code> vuol dire «almeno».']
]);
domande(6, [
  ['6.1', 'Che differenza c\'è tra .card p e .card > p?', 'Il secondo prende solo i figli diretti', 'Il primo prende solo i figli diretti', 'Nessuna', 'Lo spazio scende a qualunque profondità. Il segno <code>&gt;</code> si ferma al primo livello.'],
  ['6.2', 'Che cosa seleziona div.card, tutto attaccato?', 'Un div che ha la classe card', 'Una card dentro un div', 'Tutti i div e tutte le card', 'Attaccato: lo stesso elemento. Con lo spazio, <code>div .card</code>: una card <strong>dentro</strong> un div.'],
  ['6.6', 'Quale di queste proprietà si eredita?', 'color', 'border', 'padding', 'Si ereditano le proprietà del <strong>testo</strong>. Quelle della scatola no: altrimenti ogni paragrafo avrebbe il bordo del genitore.'],
  ['6.7', 'Chi vince tra .menu li a e .voce.attiva?', '.voce.attiva, perché ha più classi', '.menu li a, perché è più lungo', 'Quello scritto per ultimo', 'Valgono 0-1-2 e 0-2-0. Si confronta da sinistra, e due classi battono una classe.'],
  ['6.7', 'Due regole hanno la stessa specificità. Quale vince?', 'Quella scritta dopo', 'Quella scritta prima', 'Quella più corta', 'A parità vince l\'ultima, anche tra file diversi: quello collegato dopo.'],
  ['6.8', 'Nell\'inspector una regola è barrata. Che cosa vuol dire?', 'Arriva all\'elemento, ma ha perso contro un\'altra', 'Ha un errore di scrittura', 'Vale solo sul telefono', 'Un\'altra regola è più specifica, oppure è scritta dopo. Nel pannello Styles leggi quale.']
]);
domande(7, [
  ['7.2', 'Su quale elemento si scrive display: flex?', 'Sul genitore degli elementi da mettere in fila', 'Su ogni elemento della fila', 'Sul body, una volta sola', 'Diventano item solo i <strong>figli diretti</strong>. I nipoti restano come prima.'],
  ['7.4', 'Con justify-content: space-between, dove va lo spazio?', 'Solo tra gli elementi', 'Anche prima del primo e dopo l\'ultimo', 'Tutto a destra', 'Il primo e l\'ultimo toccano i bordi. Con <code>space-evenly</code> gli spazi sono uguali, bordi compresi.'],
  ['7.4', 'Perché a volte justify-content non sposta niente?', 'Non avanza spazio da distribuire', 'Funziona solo in verticale', 'Serve anche position', '<code>justify-content</code> distribuisce lo <strong>spazio residuo</strong>. Se gli elementi riempiono la riga, non ce n\'è.'],
  ['7.5', 'Perché le card di una riga flex sono alte uguali?', 'Per align-items, che di base vale stretch', 'Per flex-wrap', 'Perché hanno lo stesso testo', '<code>stretch</code> allunga gli elementi senza altezza fino a riempire la riga.'],
  ['7.7', 'A che cosa serve flex-shrink: 0?', 'A non far stringere l\'elemento', 'A nasconderlo se non c\'è spazio', 'A farlo partire da zero', 'Di base gli elementi flex si stringono quando lo spazio manca. Con 0 restano della loro misura.'],
  ['7.6', 'Che differenza c\'è tra gap e margin?', 'gap non mette spazio sui bordi esterni', 'gap funziona solo in verticale', 'gap si scrive sui figli', '<code>gap</code> si scrive sul contenitore, e vale solo <strong>tra</strong> gli elementi.']
]);
domande(8, [
  ['8.2', 'Quali sono le due regole di un container?', 'max-width e margin: 0 auto', 'width e padding: 0', 'display: flex e gap', 'Il limite massimo, e lo spazio che avanza diviso a metà tra destra e sinistra.'],
  ['8.2', 'L\'header ha lo sfondo a tutta larghezza. Dove metti il container?', 'Dentro l\'header', 'Intorno all\'header', 'Al posto dell\'header', 'Così lo sfondo resta largo quanto la finestra, e il contenuto si allinea al resto della pagina.'],
  ['8.4', 'Perché calc(100%/3-16px) non funziona?', 'Mancano gli spazi attorno al meno', 'Non si possono mescolare % e px', 'La divisione è vietata', 'Attorno a <code>+</code> e <code>-</code> gli spazi sono obbligatori. <code>calc()</code> serve proprio a mescolare unità diverse.'],
  ['8.4', 'Contenitore da 1200px, 4 colonne, gap 24px. Quanto è larga una card?', '282px', '300px', '276px', '1200 / 4 meno (24 × 3) / 4: 300 meno 18. Gli spazi sono uno in meno delle colonne.'],
  ['8.3', 'A che cosa serve la min-width delle card?', 'È la soglia sotto la quale vanno a capo', 'A renderle alte uguali', 'A metterle al centro', 'Sotto quella misura la card non si stringe più, e con <code>flex-wrap: wrap</code> scende nella riga dopo.']
]);
domande(9, [
  ['9.7', 'Che cosa vuol dire mobile first?', 'Le regole base sono per il telefono, poi si aggiunge', 'Il sito funziona solo sul telefono', 'Le media query usano max-width', 'Si parte dallo schermo piccolo e si aggiunge con <code>min-width</code>, man mano che lo schermo cresce.'],
  ['9.8', 'In che ordine scrivi le media query con min-width?', 'Dalla più piccola alla più grande', 'Dalla più grande alla più piccola', 'L\'ordine non conta', 'Su uno schermo largo sono accese tutte. Deve vincere la più grande, quindi va per ultima.'],
  ['9.8', 'Una regola dentro una media query è più specifica?', 'No, pesa come la stessa regola fuori', 'Sì, vale come un id', 'Sì, ma solo sul telefono', 'Non aggiunge specificità. Per questo le regole base vanno in cima, e le media query dopo.'],
  ['9.3', 'Manca il meta viewport. Che cosa vedi sul telefono?', 'Il sito per computer, minuscolo', 'Una pagina bianca', 'Solo il testo, senza stile', 'Il telefono impagina a circa 980px e rimpicciolisce tutto. Le media query per il telefono non si accendono.'],
  ['9.6', 'Dove conviene mettere un breakpoint?', 'Dove il layout smette di funzionare', 'Sulla misura dell\'ultimo telefono uscito', 'Ogni 100 pixel', 'I telefoni cambiano ogni anno. Trascina la finestra, e metti la soglia dove la pagina si rompe.']
]);
domande(10, [
  ['10.3', 'Una griglia ha 4 colonne. Quante linee verticali ci sono?', '5', '4', '3', 'Le linee sono i bordi delle colonne: una in più delle colonne.'],
  ['10.4', 'Colonne 1fr 2fr in un contenitore da 600px, senza gap. Quanto misurano?', '200 e 400px', '300 e 300px', '100 e 200px', 'Le frazioni sono tre, e ognuna vale 200px. <code>fr</code> divide lo spazio che resta dopo px, % e gap.'],
  ['10.6', 'Quante colonne occupa grid-column: 1 / 3?', 'Due', 'Tre', 'Una', 'I numeri sono <strong>linee</strong>: dalla linea 1 alla linea 3 ci sono due colonne.'],
  ['10.1', 'Qual è la differenza tra Flexbox e Grid?', 'Grid lavora su righe e colonne insieme', 'Grid è solo per le immagini', 'Flexbox è vecchio e non si usa più', 'Flexbox lavora su una direzione alla volta. Di solito Grid fa la struttura, e Flexbox sta dentro i pezzi.'],
  ['10.5', 'Vuoi spostare in orizzontale un solo elemento nella sua cella. Che cosa usi?', 'justify-self', 'justify-items', 'justify-content', '<code>-content</code> sposta la griglia, <code>-items</code> tutti gli elementi, <code>-self</code> uno solo.']
]);
domande(11, [
  ['11.2', 'In grid-template-areas, che cosa rappresenta ogni stringa?', 'Una riga', 'Una colonna', 'Un elemento', 'Una stringa per riga, una parola per cella.'],
  ['11.2', 'Che cosa vuol dire un punto nella mappa delle aree?', 'Una cella vuota', 'La fine della riga', 'Una cella uguale a quella prima', 'Il punto occupa il posto, ma la cella non appartiene a nessuna area.'],
  ['11.2', 'Un\'area della mappa ha la forma di una L. Che cosa succede?', 'Il browser scarta tutta la mappa', 'Il browser la raddrizza', 'Funziona, ma solo su schermi larghi', 'Le aree devono essere <strong>rettangolari</strong>, e le righe devono avere lo stesso numero di celle.'],
  ['11.5', 'Che cosa fa repeat(auto-fit, minmax(280px, 1fr))?', 'Crea le colonne che ci stanno, da 280px in su', 'Crea sempre 280 colonne', 'Crea una colonna larga 280px', 'Il numero di colonne cambia da solo con lo spazio, senza media query.'],
  ['11.6', 'Devi fare la barra del menu di un sito. Flexbox o Grid?', 'Flexbox: decide il contenuto, su una riga', 'Grid: è più moderno', 'Nessuno dei due: serve float', '<strong>Contenuto</strong>: Flexbox. <strong>Struttura</strong> della pagina: Grid.']
]);
domande(12, [
  ['12.1', 'Che differenza di idea c\'è tra Bootstrap e Tailwind?', 'Bootstrap ha componenti pronti, Tailwind solo utility', 'Tailwind ha componenti pronti, Bootstrap no', 'Bootstrap è per i telefoni, Tailwind per i computer', 'In Tailwind ogni classe è una proprietà. In Bootstrap <code>card</code> e <code>navbar</code> sono già fatti.'],
  ['12.3', 'Perché la griglia di Bootstrap ha 12 colonne?', '12 si divide per 2, 3, 4 e 6', '12 è il massimo per un browser', 'Sono i mesi dell\'anno', 'Con 12 parti si fanno facilmente righe da due, tre, quattro e sei colonne uguali.'],
  ['12.4', 'Che cosa vuol dire col-md-6?', 'Metà riga da 768px in su', 'Sei colonne per riga sul telefono', 'Larga 6 pixel sugli schermi medi', 'Sono 6 dodicesimi dal breakpoint <code>md</code> in poi. Sotto, vale la classe senza breakpoint.'],
  ['12.5', 'Come leggi la classe mt-3 di Bootstrap?', 'Margine sopra, misura 3', 'Margine su tre lati', 'Menu a tre voci', '<code>m</code> sta per margin, <code>t</code> per top, e il 3 vale 1rem.'],
  ['12.2', 'Quando serve il file JavaScript di Bootstrap?', 'Per i componenti che si aprono e si chiudono', 'Sempre, anche solo per la griglia', 'Mai', 'Navbar, accordion, modal e dropdown. Griglia e utility sono solo CSS.'],
  ['12.9', 'Puoi usare Bootstrap e Tailwind nella stessa pagina?', 'Meglio di no: alcune classi hanno lo stesso nome', 'Sì, si completano a vicenda', 'Sì, se Tailwind è collegato per primo', 'Per esempio <code>p-3</code> esiste in tutti e due, con valori diversi. Uno per progetto.']
]);
domande(13, [
  ['13.1', 'Come impara un modello?', 'Da molti esempi', 'Da regole scritte una per una', 'Copiando un altro programma', 'Nessuno scrive tutte le regole: il modello le ricava dai <strong>dati</strong>.'],
  ['13.1', 'Quali sono i passi per costruire un modello, in ordine?', 'Dati, addestramento, valutazione, uso', 'Addestramento, dati, uso, valutazione', 'Valutazione, dati, addestramento, uso', 'Prima si raccolgono gli esempi, poi si impara, poi si controlla, poi si usa.'],
  ['13.1', 'Perché un modello linguistico può dire cose false e convincenti?', 'Prevede il testo più probabile, non la verità', 'Mente per gioco', 'Ha letto troppo poco', 'Continua il testo nel modo più probabile. Il tono sicuro non dice niente sulla correttezza.'],
  ['13.2', 'Vuoi sapere se una mail è spam oppure no. Che problema è?', 'Classificazione', 'Regressione', 'Traduzione', 'La risposta è una <strong>categoria</strong>. Se fosse un numero, come un prezzo, sarebbe regressione.'],
  ['13.1', 'Che cosa ha un agente in più di un LLM da solo?', 'Può usare strumenti, come leggere file', 'Non sbaglia mai', 'Parla più lingue', 'Un LLM produce testo. Un <strong>agente</strong> è un LLM che può anche fare: aprire file, eseguire comandi.']
]);
domande(14, [
  ['14.1', 'Che cosa rende buono un prompt?', 'Ruolo, compito, contesto e formato della risposta', 'Essere più corto possibile', 'Le parole gentili', 'Chi risponde, che cosa vuoi, in che situazione, in che forma. Quello che non dici, l\'AI lo inventa.'],
  ['14.3', 'Che cos\'è una Gem di Gemini?', 'Un assistente con istruzioni fisse', 'Un modello più costoso', 'Un\'icona da scaricare', 'Le istruzioni si scrivono una volta, e valgono per ogni conversazione con quell\'assistente.'],
  ['14.5', 'Quali sono le tre tappe del vibe coding?', 'Wireframe, grafica, codice', 'Codice, grafica, wireframe', 'Grafica, test, pubblicazione', 'Prima la struttura, poi l\'aspetto, poi il codice. A ogni tappa decidi e controlli tu.'],
  ['14.6', 'Separi un file generato dall\'AI. Dove va il collegamento allo script?', 'In fondo al body', 'In cima al CSS', 'Dentro il titolo', 'Il <code>link</code> al CSS va nell\'<code>head</code>, lo <code>script</code> in fondo al <code>body</code>.'],
  ['14.7', 'Perché chiedere all\'AI una modifica alla volta?', 'Se qualcosa si rompe, sai quale modifica è stata', 'Perché costa meno', 'Perché l\'AI ne capisce una sola', 'Dopo ogni modifica guardi la pagina, leggi il codice, e magari fai un commit.']
]);
domande(15, [
  ['15.1', 'Che cos\'è il plan mode?', 'L\'agente propone un piano e aspetta il tuo sì', 'L\'agente lavora di notte', 'L\'agente disegna il sito', 'Prima proporre, poi modificare. Serve perché alcuni strumenti cambiano davvero i file.'],
  ['15.2', 'Che cos\'è un MCP?', 'Un modo standard per dare strumenti a un agente', 'Un modello linguistico più piccolo', 'Un formato per le immagini', 'È la «presa standard»: un programma espone i suoi strumenti, e un agente compatibile si collega.'],
  ['15.3', 'Perché la chiave MCP non va in un file del progetto?', 'Finirebbe su GitHub insieme al progetto', 'Il progetto diventerebbe più lento', 'L\'agente non saprebbe leggerla', 'Chi ha quell\'indirizzo può leggere e modificare i tuoi file. Se la chiave esce, si rigenera.'],
  ['15.5', 'Che differenza c\'è tra AGENTS.md e una skill?', 'AGENTS.md vale sempre, la skill quando serve', 'La skill vale sempre, AGENTS.md mai', 'Sono lo stesso file con due nomi', 'La skill si accende quando il compito la riguarda. Lo decide la sua <code>description</code>.'],
  ['15.5', 'Quale di queste è una buona regola per una skill?', 'Solo min-width, con soglie 576px e 768px', 'Il sito deve essere moderno', 'Scrivi codice pulito', 'Una regola buona è <strong>precisa e verificabile</strong>: ha numeri e nomi, e dopo puoi controllare.']
]);
domande(16, [
  ['16.5', 'Da quale parola parti per dichiarare una variabile?', 'const', 'let', 'var', 'Si parte da <code>const</code>, e si passa a <code>let</code> solo se il valore dovrà cambiare. <code>var</code> non si usa.'],
  ['16.1', 'Nel file c\'è un SyntaxError alla riga 20. Quante righe vengono eseguite?', 'Nessuna', 'Le prime 19', 'Tutte tranne la 20', 'Il browser prima legge tutto il file. Se la sintassi è rotta, non parte. Con un <code>ReferenceError</code> invece le righe sopra sono già state eseguite.'],
  ['16.9', 'Che cosa stampa console.log(\'Ciao ${name}\'), con gli apici normali?', 'Proprio Ciao ${name}', 'Ciao e il nome', 'Un errore', 'Il segnaposto <code>${…}</code> funziona solo tra i <strong>backtick</strong>.'],
  ['16.11', 'Che tipo di valore restituisce toFixed(2)?', 'Una stringa', 'Un numero', 'Un booleano', 'Per questo si usa solo alla fine: <code>\'1.20\' + 1</code> dà <code>\'1.201\'</code>.'],
  ['16.7', 'Quale di questi è un nome valido per una variabile?', 'userName', 'user-name', '2user', 'Niente trattini, che sembrano un meno, e niente numeri all\'inizio. Nel corso si usa camelCase.'],
  ['16.5', 'Quanto vale una variabile dichiarata con let e mai assegnata?', 'undefined', '0', 'Una stringa vuota', 'La variabile esiste, ma dentro non c\'è ancora niente.']
]);
domande(17, [
  ['17.1', 'In una catena if / else if, due condizioni sono vere. Che cosa succede?', 'Si esegue solo il primo blocco vero', 'Si eseguono tutti e due', 'Si esegue l\'ultimo', 'La catena si legge dall\'alto, e il primo ramo vero vince. Per questo l\'ordine conta.'],
  ['17.2', 'Quale operatore si usa nel corso per confrontare due valori?', '===', '==', '=', '<code>=</code> assegna. <code>==</code> converte i tipi prima di confrontare. <code>===</code> guarda valore e tipo.'],
  ['17.4', 'Come controlli che un valore sia NaN?', 'Con isNaN(numero)', 'Con numero === NaN', 'Con numero === \'NaN\'', 'Qualunque confronto con <code>NaN</code> è falso, anche <code>NaN === NaN</code>.'],
  ['17.6', 'Quale di questi valori è falsy?', 'La stringa vuota', 'La stringa \'0\'', 'Il numero -1', 'I falsy visti nel corso: <code>false</code>, <code>0</code>, <code>\'\'</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code>.'],
  ['17.8', 'Che cosa dà Math.floor(Math.random() * 6) + 1?', 'Un intero da 1 a 6', 'Un intero da 0 a 6', 'Un decimale da 1 a 7', 'Il prodotto va da 0 a 5,99. <code>Math.floor</code> toglie i decimali, e il <code>+ 1</code> sposta tutto di uno.'],
  ['17.9', 'Come scrivi che n è pari?', 'n % 2 === 0', 'n / 2 === 0', 'n % 2 === 1', 'Il modulo <code>%</code> dà il <strong>resto</strong> della divisione. Se il resto è zero, il numero è pari.']
]);
domande(18, [
  ['18.2', 'Quale pezzo di un for viene eseguito una volta sola?', 'La creazione del contatore', 'La condizione', 'L\'incremento', 'L\'ordine è: contatore una volta, poi condizione, corpo, incremento, e di nuovo condizione.'],
  ['18.3', 'Un for gira 5 volte. Quante volte controlla la condizione?', '6', '5', '1', 'C\'è sempre un controllo in più: l\'ultimo, quello che risulta falso e ferma il ciclo.'],
  ['18.9', 'Che differenza c\'è tra while e do / while?', 'do / while gira almeno una volta', 'while gira almeno una volta', 'do / while è più veloce', '<code>while</code> controlla prima, e può non partire mai. <code>do / while</code> controlla dopo.'],
  ['18.10', 'Non sai quante volte ripetere, conosci solo la condizione di uscita. Che ciclo usi?', 'while', 'for', 'Nessuno: serve un if', '<code>for</code> quando sai il numero di giri, anche se lo sceglie l\'utente. <code>while</code> quando non lo sai.'],
  ['18.6', 'Scrivi console.log(i) dopo un for con let i. Che cosa succede?', 'Un ReferenceError', 'Stampa l\'ultimo valore', 'Stampa undefined', 'Il contatore dichiarato tra le tonde esiste solo <strong>dentro</strong> il ciclo.'],
  ['18.11', 'In FizzBuzz, quale controllo va per primo?', 'Multiplo di 3 e di 5', 'Multiplo di 3', 'Multiplo di 5', 'Il primo ramo vero vince. Se parti da 3, con il 15 ti fermi a Fizz.']
]);
domande(19, [
  ['19.2', 'Che cosa succede se leggi un indice che non esiste?', 'Ottieni undefined, senza errori', 'Il programma si ferma con un errore', 'Ottieni l\'ultimo elemento', 'Nessun messaggio rosso: il programma va avanti con <code>undefined</code>, e l\'errore è difficile da trovare.'],
  ['19.3', 'Un array è dichiarato con const. Puoi fare push?', 'Sì: cambia il contenuto, non la scatola', 'No: const blocca tutto', 'Sì, ma solo una volta', 'Con <code>const</code> non puoi <strong>riassegnare</strong> la variabile. Il contenuto dell\'array invece cambia.'],
  ['19.5', 'Che cosa restituisce indexOf se il valore non c\'è?', '-1', '0', 'false', '0 sarebbe il primo elemento. -1 non può essere la posizione di nessuno.'],
  ['19.4', 'Quale metodo toglie il primo elemento?', 'shift', 'pop', 'unshift', '<code>shift</code> e <code>unshift</code> lavorano in cima, <code>pop</code> e <code>push</code> in fondo.'],
  ['19.7', 'Per la media di un array, per che cosa dividi la somma?', 'Per length', 'Per l\'ultimo indice', 'Per un numero scritto a mano', 'Con <code>length</code> il calcolo resta giusto anche quando gli elementi cambiano.'],
  ['19.8', 'Cerchi il valore più grande. Da dove parte il campione provvisorio?', 'Dal primo elemento', 'Da 0', 'Da 100', 'Se tutti i valori sono negativi, con 0 vincerebbe un numero che nell\'array non c\'è.']
]);
domande(20, [
  ['20.1', 'Hai dichiarato una funzione, e basta. Che cosa compare in console?', 'Niente: va invocata', 'Il risultato', 'Un errore', 'Dichiarare non è eseguire. La funzione parte quando la invochi, con le tonde.'],
  ['20.3', 'Che differenza c\'è tra parametro e argomento?', 'Il parametro sta nella dichiarazione', 'Il parametro sta nell\'invocazione', 'Sono la stessa cosa', 'Il <strong>parametro</strong> è il nome scritto nella dichiarazione. L\'<strong>argomento</strong> è il valore che passi quando la invochi.'],
  ['20.5', 'Che cosa succede alle righe scritte dopo un return?', 'Non vengono eseguite', 'Vengono eseguite per prime', 'Danno un errore', '<code>return</code> restituisce il valore e <strong>chiude</strong> la funzione.'],
  ['20.8', 'In una funzione che somma un array, dove va il return?', 'Dopo la graffa del for', 'Dentro il for, in fondo', 'Prima del for', 'Dentro il ciclo chiuderebbe la funzione al primo giro, con il totale a metà.'],
  ['20.9', 'Che cosa ti aspetti da una funzione che si chiama calcolaTotale?', 'Che restituisca un valore', 'Che scriva in console', 'Che faccia una domanda', '<code>stampa…</code> fa vedere, <code>calcola…</code> restituisce. Il nome è una promessa.'],
  ['20.3', 'Invochi una funzione e dimentichi un argomento. Quanto vale il parametro?', 'undefined', '0', 'Il programma si ferma', 'Nessun errore subito: il parametro vale <code>undefined</code>, e il guaio salta fuori più avanti.']
]);
domande(21, [
  ['21.2', 'Da dentro una funzione si vedono le variabili globali?', 'Sì', 'No, mai', 'Solo quelle dichiarate con var', 'Da dentro si vede fuori, da fuori non si vede dentro. Fuori esce solo il valore del <code>return</code>.'],
  ['21.3', 'Perché è pericolosa una funzione che legge una globale che cambia?', 'Dà risultati diversi con gli stessi argomenti', 'È più lenta', 'Non si può invocare due volte', 'I dati che cambiano vanno passati come <strong>parametri</strong>. Così la funzione dipende solo da quello che riceve.'],
  ['21.6', 'Che cosa fa var, a differenza di let e const?', 'Esce dalle graffe di if e for', 'Resta chiusa nelle graffe di if e for', 'Non si può riassegnare', '<code>let</code> e <code>const</code> vivono nel blocco in cui nascono. <code>var</code> ne esce: va riconosciuta, non usata.'],
  ['21.9', 'Puoi invocare una arrow function prima della riga in cui è scritta?', 'No, dà un errore', 'Sì, come con function', 'Sì, ma restituisce undefined', 'Il messaggio è <code>Cannot access \'…\' before initialization</code>. Prima la scrivi, poi la invochi.'],
  ['21.4', 'Un parametro ha lo stesso nome di una globale. Quale vince dentro la funzione?', 'Il parametro', 'La globale', 'Nessuno: è un errore', 'Sono due variabili diverse, e vince la più vicina.']
]);
domande(22, [
  ['22.2', 'Che cos\'è una callback?', 'Una funzione passata a un\'altra, che la invoca', 'Una funzione che richiama il server', 'Il valore restituito da un metodo', 'Tu la scrivi e la passi. La invoca il metodo, un elemento alla volta.'],
  ['22.3', 'Che cosa restituisce map?', 'Un array nuovo, lungo come quello di partenza', 'Lo stesso array, modificato', 'Solo gli elementi che vanno bene', 'Un elemento nuovo per ogni elemento vecchio. L\'array di partenza non cambia.'],
  ['22.4', 'Nessun elemento supera la condizione. Che cosa restituisce filter?', 'Un array vuoto', 'undefined', 'false', '<code>filter</code> dà sempre un array. È <code>find</code> che restituisce <code>undefined</code>.'],
  ['22.6', 'Vuoi sapere se almeno un ordine è un toast. Quale metodo usi?', 'some', 'every', 'filter', '<code>some</code>: almeno uno? <code>every</code>: tutti? Rispondono vero o falso, e si fermano appena lo sanno.'],
  ['22.3', 'La callback di map ha le graffe ma non ha return. Che cosa ottieni?', 'Un array pieno di undefined', 'Un array vuoto', 'L\'array di partenza', 'Con le graffe il <code>return</code> si scrive. Senza, ogni elemento nuovo vale <code>undefined</code>.'],
  ['22.2', 'In che ordine riceve i dati la callback di forEach?', 'Prima l\'elemento, poi l\'indice', 'Prima l\'indice, poi l\'elemento', 'Dipende dai nomi che scelgo', 'I nomi li scegli tu, l\'ordine no.']
]);
domande(23, [
  ['23.2', 'querySelector non trova niente. Che cosa restituisce?', 'null', 'Una lista vuota', 'Un errore', 'Nessun errore subito: arriva alla riga dopo, con <code>Cannot set properties of null</code>. La lista vuota la dà <code>querySelectorAll</code>.'],
  ['23.3', 'Vuoi scrivere una parola in grassetto con il suo tag. Quale proprietà usi?', 'innerHTML', 'innerText', 'className', '<code>innerText</code> scrive testo: i tag si leggerebbero. <code>innerHTML</code> scrive HTML vero.'],
  ['23.4', 'Perché className = \'evidenziato\' può fare danni?', 'Cancella tutte le altre classi', 'Cambia anche l\'id', 'Funziona solo con i pulsanti', 'L\'uguale sostituisce. Per aggiungere una classe e tenere le altre: <code>classList.add</code>.'],
  ['23.6', 'Hai creato un elemento con createElement, ma non si vede. Che cosa manca?', 'append, per metterlo nella pagina', 'Un id', 'Ricaricare la pagina', 'Finché non lo aggiungi, l\'elemento esiste solo in JavaScript.'],
  ['23.1', 'Cambi un titolo con JavaScript. Che cosa succede al file index.html?', 'Niente, resta uguale', 'Cambia anche lui', 'Si crea una copia', 'JavaScript cambia il <strong>DOM</strong>, cioè la pagina nella memoria del browser. Ricaricando, si riparte dal file.'],
  ['23.5', 'Come scrivi il colore di sfondo con style?', 'elemento.style.backgroundColor', 'elemento.style.background-color', 'elemento.backgroundColor', 'Il trattino per JavaScript è un meno. Le proprietà CSS si scrivono in camelCase.']
]);
domande(24, [
  ['24.2', 'Come si disegna una lista toccando la pagina una volta sola?', 'Variabile d\'appoggio, e innerHTML dopo il ciclo', 'innerHTML += a ogni giro', 'innerHTML = a ogni giro', '<code>=</code> nel ciclo lascia solo l\'ultimo, <code>+=</code> funziona ma tocca il DOM a ogni giro.'],
  ['24.5', 'Che tipo di valore dà .value in un campo di tipo number?', 'Una stringa', 'Un numero', 'Un booleano', '<code>.value</code> è <strong>sempre</strong> una stringa. Prima dei conti: <code>parseInt</code> o <code>parseFloat</code>.'],
  ['24.6', 'Su quale elemento si ascolta submit?', 'Sul form', 'Sul pulsante', 'Sul campo di testo', 'Così funziona anche quando si preme Invio da un campo. E per prima cosa, <code>event.preventDefault()</code>.'],
  ['24.7', 'A che cosa serve trim()?', 'A togliere gli spazi all\'inizio e alla fine', 'A togliere tutti gli spazi', 'A mettere tutto in minuscolo', 'Senza <code>trim()</code>, un nome fatto di soli spazi sembra un nome vero.'],
  ['24.4', 'A che cosa si collega l\'attributo for di una label?', 'All\'id del campo', 'Al name del campo', 'Alla classe del campo', 'Così un clic sull\'etichetta porta dentro il campo, e uno screen reader sa a che cosa serve.'],
  ['24.5', 'Quanto fa parseInt(\'1.50\')?', '1', '1.5', 'NaN', '<code>parseInt</code> si ferma alle cifre intere. Per i prezzi serve <code>parseFloat</code>.']
]);
domande(25, [
  ['25.1', 'Quando conviene un oggetto invece di un array?', 'Per le informazioni di una cosa sola, con un nome', 'Per una lista di cose uguali', 'Per i numeri', 'Array: cassetti numerati. Oggetto: un citofono, con i nomi sui campanelli.'],
  ['25.3', 'Leggi una chiave che non esiste. Che cosa ottieni?', 'undefined', 'Un errore', 'null', 'Nessun errore. Attenzione alle maiuscole: <code>oggetto.Nome</code> non è <code>oggetto.nome</code>.'],
  ['25.5', 'Il nome della chiave è in una variabile. Come leggi il valore?', 'cornetto[chiave]', 'cornetto.chiave', 'cornetto[\'chiave\']', 'Con le virgolette, o con il punto, cercheresti una chiave che si chiama proprio «chiave».'],
  ['25.9', 'const copia = voce. Che cosa hai ottenuto?', 'Un secondo nome per lo stesso oggetto', 'Una copia indipendente', 'Una copia che non si può modificare', 'Se cambi <code>copia</code>, cambia anche <code>voce</code>. Per un oggetto nuovo servono le graffe.'],
  ['25.8', 'In salaBar[1][0], che cosa indica il primo numero?', 'La fila', 'Il posto nella fila', 'Quanti elementi ci sono', 'Si legge da sinistra a destra: prima la fila, poi la colonna. L\'indice 1 è la <strong>seconda</strong> fila.']
]);
domande(26, [
  ['26.1', 'Che cosa vuol dire { nome, prezzo }?', '{ nome: nome, prezzo: prezzo }', 'Un array con due valori', 'Un oggetto con due chiavi vuote', 'È lo <strong>shorthand</strong>: la chiave prende il nome della variabile, il valore il suo contenuto.'],
  ['26.5', 'Che prezzo ha { prezzo: 2, ...cornetto }, se il cornetto costa 1?', '1', '2', '3', 'Chi viene dopo vince. Per cambiare il prezzo della copia, scrivilo <strong>dopo</strong> lo spread.'],
  ['26.7', 'Dove va il parametro rest?', 'Per ultimo', 'Per primo', 'Dove si vuole', 'Raccoglie gli argomenti che <strong>avanzano</strong>: dopo di lui non può esserci altro.'],
  ['26.4', 'Nel destructuring di un array, che cosa conta?', 'La posizione', 'Il nome', 'Il tipo', 'Negli oggetti contano i nomi delle chiavi. Negli array il primo nome prende il primo valore.'],
  ['26.8', 'Vuoi aggiungere un membro alla pagina del team. Che cosa fai?', 'push nell\'array, e ridisegno la pagina', 'Attacco una card al DOM a mano', 'Modifico il file HTML', '<strong>Sono i dati a comandare.</strong> Se la pagina nasce sempre dall\'array, i due non si separano mai.']
]);
domande(27, [
  ['27.4', 'Che differenza c\'è tra removeItem e clear?', 'clear cancella tutte le chiavi', 'removeItem cancella tutte le chiavi', 'Nessuna', 'Con Live Server, <code>clear()</code> cancella anche i dati delle altre pagine sulla stessa porta.'],
  ['27.5', 'Hai salvato 1. Quanto fa localStorage.getItem(\'visite\') + 1?', '\'11\'', '2', 'NaN', 'Il localStorage restituisce testo, e <code>+</code> attacca. Prima dei conti: <code>Number(…)</code>.'],
  ['27.6', 'In che ordine si usano per salvare e rileggere un oggetto?', 'stringify, setItem, getItem, parse', 'parse, setItem, getItem, stringify', 'setItem, stringify, parse, getItem', 'Si trasforma in testo prima di salvare, e si torna oggetto dopo aver letto.'],
  ['27.8', 'I dati si salvano, ma al ricaricamento la pagina è vuota. Che cosa manca?', 'Rileggerli all\'avvio', 'Salvarli due volte', 'Un altro browser', 'Servono <strong>due pezzi</strong>: salvare quando i dati cambiano, e rileggere quando la pagina parte.'],
  ['27.10', 'Che cosa non va mai nel localStorage?', 'Una password', 'Il tema scuro', 'La lingua scelta', 'Chiunque usi quel browser può leggerlo da F12, nella scheda Application.'],
  ['27.3', 'Salvi un oggetto senza JSON.stringify. Che cosa resta in memoria?', '[object Object]', 'L\'oggetto intero', 'Niente', 'Il localStorage lo trasforma in testo a modo suo, e i dati sono persi.']
]);
domande(28, [
  ['28.3', 'Che cosa dice uno status che comincia con 4?', 'L\'errore è di chi ha fatto la richiesta', 'L\'errore è del server', 'Va tutto bene', '2xx bene, 3xx spostato, <strong>4xx errore del client</strong>, 5xx errore del server.'],
  ['28.4', 'Quale metodo HTTP si usa per creare qualcosa di nuovo?', 'POST', 'GET', 'DELETE', 'GET legge, POST crea, PUT sostituisce, PATCH modifica un pezzo, DELETE cancella.'],
  ['28.9', 'Che cosa arriva nel primo .then di una fetch?', 'La risposta, ancora da aprire', 'I dati pronti', 'L\'indirizzo', 'Il primo riceve la busta e la apre con <code>risposta.json()</code>. I dati arrivano nel secondo.'],
  ['28.11', 'Il server risponde 404. Scatta il .catch?', 'No: una risposta è arrivata', 'Sì, sempre', 'Sì, ma solo con Live Server', 'Il <code>.catch</code> scatta se la risposta non arriva. Un 404 si riconosce da <code>risposta.ok</code>, che è falso.'],
  ['28.10', 'Tre console.log: prima, dentro e dopo una fetch. In che ordine escono?', 'Prima, dopo, dentro', 'Prima, dentro, dopo', 'Dentro, prima, dopo', 'Il codice non aspetta: la riga dopo la <code>fetch</code> parte subito, i dati arrivano più tardi.'],
  ['28.6', 'Che cos\'è un endpoint?', 'Un indirizzo preciso di un\'API', 'La fine di una richiesta', 'Un errore del server', 'Un\'API ne ha di solito molti, uno per ogni cosa che sa dare. Sono scritti nella sua documentazione.']
]);
domande(29, [
  ['29.3', 'setTimeout con ritardo 0. Quando parte la funzione?', 'Dopo il resto dello script', 'Subito, prima della riga dopo', 'Mai', 'Un timer parte solo quando il codice che sta girando è finito, anche con zero.'],
  ['29.4', 'Con che cosa si ferma un setInterval?', 'Con clearInterval e il suo id', 'Con return', 'Si ferma da solo', '<code>setInterval</code> restituisce un id. Senza <code>clearInterval(id)</code> continua finché la pagina è aperta.'],
  ['29.6', 'Una riga del try dà errore. Che cosa succede a quelle dopo, nel try?', 'Non partono, si va nel catch', 'Partono lo stesso', 'Partono dopo il catch', 'Il <code>try</code> si ferma al primo errore. Dopo il <code>catch</code> il programma continua.'],
  ['29.7', 'Dove si può scrivere await, nei nostri script?', 'Dentro una funzione async', 'In qualunque funzione', 'Solo dentro un try', 'Anche la funzione di un <code>addEventListener</code> può essere <code>async</code>.'],
  ['29.6', 'A che cosa serve throw new Error(...)?', 'A lanciare un errore tuo, che va nel catch', 'A cancellare un errore', 'A stampare un messaggio in console', 'Serve quando qualcosa non rispetta le tue regole, per esempio <code>!risposta.ok</code>.'],
  ['29.8', 'Dove metti le righe che devono partire in ogni caso?', 'Dopo il try/catch', 'In fondo al try', 'In fondo al catch', 'Lì ci si arriva sempre, che sia andata bene o male. Per esempio, per riaccendere un pulsante.']
]);
domande(30, [
  ['30.4', 'Quali tre cose cerchi nella documentazione di un\'API?', 'Endpoint, chiave, formato', 'Colori, font, icone', 'Prezzo, autore, data', 'Dove scrivere, come farsi riconoscere, com\'è fatta la richiesta e com\'è fatta la risposta.'],
  ['30.2', 'Che cosa cambia in un Custom Agent rispetto al modello normale?', 'Le istruzioni, cioè il system prompt', 'Il modello è più grande', 'Costa sempre meno', 'È lo stesso modello, con istruzioni diverse scritte da te.'],
  ['30.5', 'Perché il body passa da JSON.stringify?', 'Il body è testo, e un oggetto si perderebbe', 'Per nascondere la chiave', 'Per farlo arrivare prima', 'Senza, il server riceverebbe <code>[object Object]</code>.'],
  ['30.10', 'Perché la chiave nel frontend va bene solo per esercizio?', 'Chi apre la pagina può leggerla in Network', 'Il browser la cancella', 'Le chiavi non funzionano online', 'In un\'app vera la chiave sta su un server tuo, che fa la richiesta al posto della pagina.'],
  ['30.10', 'Il file con la chiave è finito su GitHub. Che cosa fai?', 'La revoco subito e ne creo un\'altra', 'Cancello il file e basta', 'Rinomino il file', 'Nella storia di Git la chiave resta. Solo revocarla la rende inutile.'],
  ['30.6', 'Che cosa conta usage nella risposta di un LLM?', 'I token letti e scritti', 'I secondi passati', 'Gli errori', 'Il costo dipende dai token, quelli della domanda e quelli della risposta.']
]);
domande(31, [
  ['31.5', 'Perché a ogni richiesta si manda tutta la chat?', 'L\'AI non ricorda niente tra una richiesta e l\'altra', 'Per risparmiare token', 'Perché il server la cancella ogni notte', 'Se mandi solo l\'ultimo messaggio, Silvia non sa che cosa vi siete detti prima.'],
  ['31.3', 'Perché il testo di Silvia va in pagina con textContent?', 'Lo scrive l\'AI: eventuali tag restano testo', 'Perché è più veloce', 'Perché innerHTML non accetta le emoji', 'Con <code>innerHTML</code> un tag scritto da altri diventerebbe un pezzo della tua pagina.'],
  ['31.7', 'La risposta non arriva. Chi se ne accorge?', 'Il catch', 'risposta.ok', 'Nessuno', 'I casi sono due: risposta che dice no, <code>risposta.ok</code>; risposta che non arriva, <code>catch</code>.'],
  ['31.7', 'Perché il fumetto di errore non entra nell\'array dei messaggi?', 'È un avviso per noi, non va mandato all\'AI', 'L\'array è pieno', 'Gli array accettano solo testo', 'Se fosse nell\'array, alla richiesta dopo partirebbe come se l\'avesse scritto Silvia.'],
  ['31.4', 'Basta un ascoltatore submit, o serve anche un click sul pulsante?', 'Basta submit: vale per Invio e per il clic', 'Servono tutti e due', 'Basta il click', 'Con due ascoltatori lo stesso messaggio partirebbe due volte.'],
  ['31.8', 'L\'agente ha scritto il codice, e la pagina funziona. Hai finito?', 'No: leggo il codice e lo controllo', 'Sì, se non ci sono errori rossi', 'Sì, l\'agente ha già controllato', 'Una chiave nel file sbagliato, o la chat senza memoria, non danno errori. Si trovano solo leggendo.']
]);
domande(32, [
  ['32.1', 'Perché document in Node dà errore?', 'In Node non c\'è una pagina, quindi niente DOM', 'Va importato con import', 'Serve una versione più nuova di Node', 'Node esegue JavaScript fuori dal browser: <code>document</code>, <code>alert</code> e <code>prompt</code> li offre il browser.'],
  ['32.4', 'Con node ordine.js espresso, dove sta la parola espresso?', 'In process.argv[2]', 'In process.argv[0]', 'In process.argv[1]', 'I posti 0 e 1 sono il percorso di node e quello del file.'],
  ['32.5', 'Con npm scrivi npm install axios. E con pnpm?', 'pnpm add axios', 'pnpm get axios', 'pnpm init axios', '<code>pnpm install</code>, senza nome, installa invece quello che è già nel <code>package.json</code>.'],
  ['32.6', 'A che cosa serve "type": "module"?', 'A scrivere import nei file .js', 'A pubblicare il progetto', 'A scegliere pnpm al posto di npm', 'Senza, Node si aspetta la sintassi più vecchia, <code>require</code>.'],
  ['32.8', 'Quale di questi non va su GitHub?', 'node_modules', 'package.json', 'pnpm-lock.yaml', 'È pesante, e si ricrea con <code>pnpm install</code>. Gli altri due sono la lista da cui si ricrea.'],
  ['32.9', 'Che cosa permette "^1.22.0"?', 'Aggiornamenti fino a prima della 2.0.0', 'Solo la versione 1.22.0', 'Qualunque versione, anche la 2.0.0', 'L\'accento permette minor e patch. Con <code>~</code> solo le patch.'],
  ['32.10', 'node --watch non restituisce il prompt. Che cosa fai?', 'Niente: aspetta le modifiche. Esco con Ctrl+C', 'Riavvio il computer', 'Cancello node_modules', 'Resta in attesa, e a ogni salvataggio rilancia il programma.']
]);
domande(33, [
  ['33.2', 'Perché serve Vite?', 'Il browser non capisce il JSX, e Vite lo traduce', 'Perché React costa meno', 'Per salvare il progetto su GitHub', 'In più fa da server di sviluppo, e aggiorna la pagina a ogni salvataggio.'],
  ['33.4', 'Chi mette il componente App dentro la pagina?', 'src/main.jsx', 'package.json', 'vite.config.js', 'Prende il <code>div</code> con id <code>root</code> di <code>index.html</code> e ci mette dentro <code>&lt;App /&gt;</code>.'],
  ['33.6', 'Che cos\'è un componente?', 'Una funzione che restituisce JSX', 'Un file CSS', 'Un tag HTML nuovo del browser', 'Il nome comincia con la maiuscola, e si usa come un tag.'],
  ['33.7', 'Che cosa va tra le graffe del JSX?', 'Qualsiasi espressione JavaScript', 'Solo testo', 'Solo il nome di una classe', 'Una variabile, un calcolo, un metodo: qualcosa che produce un valore.'],
  ['33.8', 'Come si scrive class in JSX?', 'className', 'class', 'cssClass', '<code>class</code> in JavaScript è una parola riservata.'],
  ['33.8', 'A che cosa serve <>…</>?', 'A tenere insieme più elementi, senza un tag in più', 'A scrivere un commento', 'A importare un componente', 'Si chiama Fragment. Un componente può restituire un solo elemento esterno.'],
  ['33.9', 'L\'immagine è public/logo.svg. Che cosa scrivi in src?', '/logo.svg', '/public/logo.svg', '../public/logo.svg', 'Quello che sta in <code>public/</code> si raggiunge dalla radice del sito, senza scrivere <code>public</code>.']
]);
domande(34, [
  ['34.1', 'Che cosa compare con <code>{[\'Pane\', \'Latte\']}</code> nel JSX?', 'PaneLatte', 'Pane, Latte', 'Un errore in console', 'Gli elementi di un array vengono stampati uno dopo l\'altro, attaccati, senza virgole né spazi.'],
  ['34.2', 'Che cosa restituisce <code>map</code>?', 'Un array nuovo', 'L\'array di partenza, modificato', 'Il primo elemento trasformato', 'In React quell\'array nuovo è fatto di elementi JSX, e diventa la lista. L\'array di partenza non cambia.'],
  ['34.3', 'Qual è la key migliore per una lista di prodotti?', 'L\'id dei dati', 'L\'indice del map', 'Lo stesso testo per tutti', 'L\'indice va bene solo per una lista che non cambia mai; una key uguale per tutti fa protestare la console.'],
  ['34.6', 'Come arrivano le props nel componente figlio?', 'Tutte in un oggetto, il primo parametro', 'Una per parametro, nell\'ordine degli attributi', 'In un array', 'Con il destructuring nei parametri si prendono subito quelle che servono.'],
  ['34.8', 'Che cosa vale <code>key</code> dentro il componente figlio?', 'undefined', 'L\'id del prodotto', 'L\'indice della lista', 'La key la usa solo React. Se nel figlio serve l\'id, si passa con un altro nome: <code>id={prodotto.id}</code>.'],
  ['34.9', 'Quando scatta il valore di default di una prop?', 'Quando la prop arriva undefined', 'Quando la prop è una stringa vuota', 'Sempre, anche se la prop arriva', 'Con <code>descrizione=""</code> la prop arriva, e il default non scatta.'],
  ['34.11', 'Che cosa arriva nella prop <code>children</code>?', 'Quello che sta tra il tag di apertura e quello di chiusura', 'Tutti i componenti del progetto', 'Gli attributi del tag', 'Serve per i contenitori: il componente decide la cornice, chi lo usa decide il contenuto.']
]);
domande(35, [
  ['35.1', 'Come si scrive il click su un pulsante in JSX?', 'onClick={saluta}', 'onclick="saluta()"', 'addEventListener={saluta}', 'In camelCase, e con il nome della funzione tra graffe, senza tonde.'],
  ['35.4', 'Che cosa restituisce <code>useState(0)</code>?', 'Un array: il valore attuale e la funzione che lo cambia', 'Il numero 0', 'Un oggetto con il valore iniziale', 'Con il destructuring si dà un nome a tutti e due: <code>const [quantita, setQuantita] = useState(0)</code>.'],
  ['35.5', 'Perché <code>setQuantita(quantita++)</code> dà un errore?', 'quantita è una const, e ++ prova a riassegnarla', 'setQuantita vuole una stringa', 'Il ++ non esiste in React', 'Si passa un valore nuovo, senza toccare quello vecchio: <code>setQuantita(quantita + 1)</code>.'],
  ['35.6', 'Dove si chiamano gli hook?', 'In cima al componente, sempre', 'Dentro un if, quando servono', 'Nella funzione del click', 'React riconosce gli stati dall\'ordine in cui li chiami: quell\'ordine non deve cambiare mai.'],
  ['35.7', 'Otto card nel map, ognuna con <code>useState(0)</code>. Quanti contatori ci sono?', 'Otto, indipendenti', 'Uno, condiviso', 'Nessuno, finché non si clicca', 'Lo stato appartiene alla singola copia del componente.'],
  ['35.8', 'Un dato serve a due componenti fratelli. Dove va lo stato?', 'Nel loro genitore comune', 'In tutti e due', 'In quello che lo cambia', 'Il genitore passa ai figli, come props, il dato e la funzione per cambiarlo.'],
  ['35.10', 'Il totale dell\'ordine va in un secondo <code>useState</code>?', 'No: si calcola dall\'ordine a ogni disegno', 'Sì, come ogni numero che cambia', 'Sì, ma solo se ha i decimali', 'Quello che si può calcolare dallo stato non va nello stato: così non può mai essere sbagliato.']
]);
