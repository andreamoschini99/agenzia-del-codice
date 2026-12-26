// Generato da controlla.py: ancore e titoli delle sezioni del manuale citate da allenamenti, sfide e domande.
const SEZIONI = {
 "1.1": [
  "11-come-funziona-internet-client-e-server",
  "1.1 Come funziona internet: client e server"
 ],
 "1.2": [
  "12-indirizzi-ip-dns-e-hosting",
  "1.2 Indirizzi: IP, DNS e hosting"
 ],
 "1.3": [
  "13-html-css-e-javascript-tre-ruoli",
  "1.3 HTML, CSS e JavaScript: tre ruoli"
 ],
 "1.4": [
  "14-leditor-e-live-server",
  "1.4 L'editor e Live Server"
 ],
 "1.5": [
  "15-usare-lai-con-consapevolezza",
  "1.5 Usare l'AI con consapevolezza"
 ],
 "1.6": [
  "16-errori-comuni",
  "1.6 Errori comuni"
 ],
 "2.1": [
  "21-la-struttura-di-un-documento-html",
  "2.1 La struttura di un documento HTML"
 ],
 "2.2": [
  "22-tag-e-attributi",
  "2.2 Tag e attributi"
 ],
 "2.3": [
  "23-titoli-paragrafi-liste-link-e-immagini",
  "2.3 Titoli, paragrafi, liste, link e immagini"
 ],
 "2.4": [
  "24-i-tag-semantici-di-struttura",
  "2.4 I tag semantici di struttura"
 ],
 "2.5": [
  "25-elementi-block-e-inline",
  "2.5 Elementi block e inline"
 ],
 "2.6": [
  "26-percorsi-link-tra-pagine-e-immagini",
  "2.6 Percorsi, link tra pagine e immagini"
 ],
 "2.7": [
  "27-emmet-scrivere-html-più-in-fretta",
  "2.7 Emmet: scrivere HTML più in fretta"
 ],
 "2.8": [
  "28-errori-comuni",
  "2.8 Errori comuni"
 ],
 "3.1": [
  "31-cosè-git-e-cosè-github",
  "3.1 Cos'è Git, e cos'è GitHub"
 ],
 "3.5": [
  "35-stati-dei-file-e-commit",
  "3.5 Stati dei file e commit"
 ],
 "3.6": [
  "36-tornare-indietro-con-git-reset",
  "3.6 Tornare indietro con git reset"
 ],
 "3.7": [
  "37-il-file-gitignore",
  "3.7 Il file .gitignore"
 ],
 "3.8": [
  "38-github-e-i-repository-remoti",
  "3.8 GitHub e i repository remoti"
 ],
 "3.10": [
  "310-fork-e-clone-del-proprio-fork-come-si-consegnano-gli-esercizi",
  "3.10 Fork e clone del proprio fork: come si consegnano gli esercizi"
 ],
 "4.1": [
  "41-cosè-il-css-e-come-si-collega",
  "4.1 Cos'è il CSS e come si collega"
 ],
 "4.2": [
  "42-regole-e-selettori",
  "4.2 Regole e selettori"
 ],
 "4.4": [
  "44-linspector-del-browser",
  "4.4 L'inspector del browser"
 ],
 "4.5": [
  "45-il-box-model",
  "4.5 Il box model"
 ],
 "4.6": [
  "46-box-sizing-e-reset",
  "4.6 Box-sizing e reset"
 ],
 "4.7": [
  "47-block-inline-e-inline-block",
  "4.7 Block, inline e inline-block"
 ],
 "5.1": [
  "51-altezze-e-overflow",
  "5.1 Altezze e overflow"
 ],
 "5.4": [
  "54-sfondi",
  "5.4 Sfondi"
 ],
 "5.5": [
  "55-border-radius-e-le-unità-vw-e-vh",
  "5.5 border-radius e le unità vw e vh"
 ],
 "5.6": [
  "56-position-static-relative-e-absolute",
  "5.6 Position: static, relative e absolute"
 ],
 "5.7": [
  "57-fixed-sticky-e-z-index",
  "5.7 Fixed, sticky e z-index"
 ],
 "5.8": [
  "58-translate",
  "5.8 Translate"
 ],
 "6.1": [
  "61-selettori-combinati",
  "6.1 Selettori combinati"
 ],
 "6.2": [
  "62-divcard-contro-div-card",
  "6.2 div.card contro div .card"
 ],
 "6.4": [
  "64-pseudo-classi",
  "6.4 Pseudo-classi"
 ],
 "6.5": [
  "65-pseudo-elementi",
  "6.5 Pseudo-elementi"
 ],
 "6.6": [
  "66-ereditarietà",
  "6.6 Ereditarietà"
 ],
 "6.7": [
  "67-specificità-chi-vince",
  "6.7 Specificità: chi vince?"
 ],
 "6.8": [
  "68-le-regole-barrate-nellinspector",
  "6.8 Le regole barrate nell'inspector"
 ],
 "7.2": [
  "72-container-e-item",
  "7.2 Container e item"
 ],
 "7.3": [
  "73-gli-assi-e-flex-direction",
  "7.3 Gli assi e flex-direction"
 ],
 "7.4": [
  "74-justify-content-lo-spazio-sul-main-axis",
  "7.4 justify-content: lo spazio sul main axis"
 ],
 "7.5": [
  "75-align-items-allineare-sul-cross-axis",
  "7.5 align-items: allineare sul cross axis"
 ],
 "7.6": [
  "76-flex-wrap-gap-e-align-content",
  "7.6 flex-wrap, gap e align-content"
 ],
 "7.7": [
  "77-le-proprietà-degli-item-flex-basis-flex-grow-flex-shrink-flex",
  "7.7 Le proprietà degli item: flex-basis, flex-grow, flex-shrink, flex"
 ],
 "8.2": [
  "82-la-tecnica-del-container",
  "8.2 La tecnica del container"
 ],
 "8.3": [
  "83-incolonnare-le-card",
  "8.3 Incolonnare le card"
 ],
 "8.4": [
  "84-il-gap-e-la-formula",
  "8.4 Il gap e la formula"
 ],
 "9.2": [
  "92-la-sintassi-di-una-media-query",
  "9.2 La sintassi di una media query"
 ],
 "9.3": [
  "93-il-meta-viewport",
  "9.3 Il meta viewport"
 ],
 "9.6": [
  "96-i-breakpoint",
  "9.6 I breakpoint"
 ],
 "9.7": [
  "97-mobile-first-e-desktop-first",
  "9.7 Mobile first e desktop first"
 ],
 "9.8": [
  "98-lordine-conta",
  "9.8 L'ordine conta"
 ],
 "10.1": [
  "101-perché-grid",
  "10.1 Perché Grid"
 ],
 "10.3": [
  "103-anatomia-di-una-griglia",
  "10.3 Anatomia di una griglia"
 ],
 "10.4": [
  "104-definire-la-griglia",
  "10.4 Definire la griglia"
 ],
 "10.5": [
  "105-allineare",
  "10.5 Allineare"
 ],
 "10.6": [
  "106-posizionare-gli-item",
  "10.6 Posizionare gli item"
 ],
 "11.2": [
  "112-grid-template-areas-disegnare-la-pagina",
  "11.2 grid-template-areas: disegnare la pagina"
 ],
 "11.4": [
  "114-il-banner-a-tutta-riga",
  "11.4 Il banner a tutta riga"
 ],
 "11.5": [
  "115-in-più-colonne-senza-media-query",
  "11.5 In più: colonne senza media query"
 ],
 "11.6": [
  "116-quando-flex-e-quando-grid",
  "11.6 Quando Flex e quando Grid"
 ],
 "12.1": [
  "121-cosè-un-framework-css",
  "12.1 Cos'è un framework CSS"
 ],
 "12.2": [
  "122-collegare-bootstrap-con-la-cdn",
  "12.2 Collegare Bootstrap con la CDN"
 ],
 "12.3": [
  "123-la-griglia-a-12-colonne",
  "12.3 La griglia a 12 colonne"
 ],
 "12.4": [
  "124-i-breakpoint-le-colonne-che-cambiano",
  "12.4 I breakpoint: le colonne che cambiano"
 ],
 "12.5": [
  "125-le-utility-di-bootstrap",
  "12.5 Le utility di Bootstrap"
 ],
 "12.9": [
  "129-bootstrap-o-tailwind",
  "12.9 Bootstrap o Tailwind?"
 ],
 "13.1": [
  "131-cosè-lai-e-come-si-costruisce-un-modello",
  "13.1 Cos'è l'AI e come si costruisce un modello"
 ],
 "13.2": [
  "132-machine-learning-regressione-e-classificazione",
  "13.2 Machine learning: regressione e classificazione"
 ],
 "14.1": [
  "141-cosè-un-prompt-e-perché-conta-come-lo-scrivi",
  "14.1 Cos'è un prompt e perché conta come lo scrivi"
 ],
 "14.2": [
  "142-quattro-schemi-race-craft-tag-ape",
  "14.2 Quattro schemi: RACE, CRAFT, TAG, APE"
 ],
 "14.3": [
  "143-assistenti-personalizzati-le-gems-di-gemini",
  "14.3 Assistenti personalizzati: le Gems di Gemini"
 ],
 "14.5": [
  "145-vibe-coding-dal-wireframe-alla-grafica-al-codice",
  "14.5 Vibe coding: dal wireframe alla grafica al codice"
 ],
 "14.6": [
  "146-riconoscere-html-css-e-javascript-nel-codice-generato",
  "14.6 Riconoscere HTML, CSS e JavaScript nel codice generato"
 ],
 "14.7": [
  "147-una-modifica-alla-volta-e-validare-il-codice",
  "14.7 Una modifica alla volta, e validare il codice"
 ],
 "15.1": [
  "151-dal-modello-allagente",
  "15.1 Dal modello all'agente"
 ],
 "15.2": [
  "152-mcp-la-presa-standard",
  "15.2 MCP: la presa standard"
 ],
 "15.3": [
  "153-collegare-penpot-e-proteggere-la-chiave",
  "15.3 Collegare Penpot (e proteggere la chiave)"
 ],
 "15.4": [
  "154-asset-componenti-e-custom-properties",
  "15.4 Asset, componenti e custom properties"
 ],
 "15.5": [
  "155-la-skill-le-nostre-regole",
  "15.5 La skill: le nostre regole"
 ],
 "15.7": [
  "157-cosa-sbaglia-lai-la-checklist",
  "15.7 Cosa sbaglia l'AI: la checklist"
 ],
 "16.1": [
  "161-come-ragiona-un-computer",
  "16.1 Come ragiona un computer"
 ],
 "16.5": [
  "165-le-variabili-dichiarazione-inizializzazione-assegnazione",
  "16.5 Le variabili: dichiarazione, inizializzazione, assegnazione"
 ],
 "16.6": [
  "166-tre-errori-da-saper-leggere-e-var",
  "16.6 Tre errori da saper leggere, e var"
 ],
 "16.7": [
  "167-come-si-chiamano-le-variabili",
  "16.7 Come si chiamano le variabili"
 ],
 "16.9": [
  "169-stringhe-concatenazione-e-template-literal",
  "16.9 Stringhe, concatenazione e template literal"
 ],
 "16.11": [
  "1611-le-proprietà-dei-dati-tofixed-tostring-length",
  "16.11 Le proprietà dei dati: .toFixed(), .toString(), .length"
 ],
 "17.1": [
  "171-if-else-e-catene-di-condizioni",
  "17.1 if, else e catene di condizioni"
 ],
 "17.2": [
  "172-operatori-di-confronto",
  "17.2 Operatori di confronto"
 ],
 "17.4": [
  "174-da-stringa-a-numero-parseint-number-e-isnan",
  "17.4 Da stringa a numero: parseInt(), Number() e isNaN()"
 ],
 "17.6": [
  "176-valori-falsy",
  "17.6 Valori falsy"
 ],
 "17.7": [
  "177-operatori-logici-e",
  "17.7 Operatori logici: &&, || e !"
 ],
 "17.8": [
  "178-numeri-casuali-con-mathrandom",
  "17.8 Numeri casuali con Math.random()"
 ],
 "17.9": [
  "179-il-modulo-pari-o-dispari",
  "17.9 Il modulo %: pari o dispari"
 ],
 "18.2": [
  "182-il-ciclo-for-anatomia",
  "18.2 Il ciclo for: anatomia"
 ],
 "18.3": [
  "183-il-for-passo-per-passo-la-tabella-dei-giri",
  "18.3 Il for passo per passo: la tabella dei giri"
 ],
 "18.5": [
  "185-incremento-e-decremento",
  "18.5 Incremento e decremento"
 ],
 "18.6": [
  "186-lo-scope-nei-cicli",
  "18.6 Lo scope nei cicli"
 ],
 "18.7": [
  "187-laccumulatore-e-lif-dentro-il-for",
  "18.7 L'accumulatore e l'if dentro il for"
 ],
 "18.9": [
  "189-il-ciclo-do-while",
  "18.9 Il ciclo do / while"
 ],
 "18.10": [
  "1810-for-o-while",
  "18.10 for o while?"
 ],
 "18.11": [
  "1811-fizzbuzz-con-steps-e-quattro-fasi",
  "18.11 FizzBuzz con STEPS e quattro fasi"
 ],
 "19.2": [
  "192-leggere-un-elemento-indice-e-length",
  "19.2 Leggere un elemento: indice e length"
 ],
 "19.3": [
  "193-modificare-un-array-anche-se-è-const",
  "19.3 Modificare un array, anche se è const"
 ],
 "19.4": [
  "194-in-fondo-e-in-cima-push-pop-unshift-shift",
  "19.4 In fondo e in cima: push, pop, unshift, shift"
 ],
 "19.5": [
  "195-cè-o-non-cè-includes-e-indexof",
  "19.5 C'è o non c'è? includes e indexOf"
 ],
 "19.7": [
  "197-totale-e-media-laccumulatore-su-un-array",
  "19.7 Totale e media: l'accumulatore su un array"
 ],
 "19.8": [
  "198-un-if-dentro-il-for-filtrare-il-più-grande-cercare",
  "19.8 Un if dentro il for: filtrare, il più grande, cercare"
 ],
 "20.1": [
  "201-le-stesse-righe-in-punti-diversi",
  "20.1 Le stesse righe, in punti diversi"
 ],
 "20.3": [
  "203-parametri-e-argomenti",
  "20.3 Parametri e argomenti"
 ],
 "20.5": [
  "205-il-valore-di-ritorno-return",
  "20.5 Il valore di ritorno: return"
 ],
 "20.7": [
  "207-la-funzione-calcola-il-programma-chiede-e-mostra",
  "20.7 La funzione calcola, il programma chiede e mostra"
 ],
 "20.8": [
  "208-funzioni-e-array",
  "20.8 Funzioni e array"
 ],
 "20.9": [
  "209-il-nome-giusto-e-le-quattro-domande",
  "20.9 Il nome giusto e le quattro domande"
 ],
 "21.2": [
  "212-il-function-scope",
  "21.2 Il function scope"
 ],
 "21.3": [
  "213-le-variabili-globali-sono-pericolose",
  "21.3 Le variabili globali sono pericolose"
 ],
 "21.4": [
  "214-lo-stesso-nome-dentro-e-fuori",
  "21.4 Lo stesso nome dentro e fuori"
 ],
 "21.6": [
  "216-il-vecchio-var-e-la-variabile-senza-parola-chiave",
  "21.6 Il vecchio var e la variabile senza parola chiave"
 ],
 "21.8": [
  "218-il-return-implicito",
  "21.8 Il return implicito"
 ],
 "21.9": [
  "219-prima-la-scrivi-poi-la-invochi",
  "21.9 Prima la scrivi, poi la invochi"
 ],
 "22.2": [
  "222-la-callback-una-funzione-passata-a-unaltra",
  "22.2 La callback: una funzione passata a un'altra"
 ],
 "22.3": [
  "223-map-un-array-nuovo-trasformato",
  "22.3 map: un array nuovo, trasformato"
 ],
 "22.4": [
  "224-filter-solo-alcuni",
  "22.4 filter: solo alcuni"
 ],
 "22.5": [
  "225-find-il-primo-che",
  "22.5 find: il primo che…"
 ],
 "22.6": [
  "226-some-ed-every-sì-o-no",
  "22.6 some ed every: sì o no"
 ],
 "22.7": [
  "227-quale-metodo-scelgo",
  "22.7 Quale metodo scelgo?"
 ],
 "23.1": [
  "231-il-dom-la-pagina-vista-da-javascript",
  "23.1 Il DOM: la pagina vista da JavaScript"
 ],
 "23.2": [
  "232-selezionare-prima-trovo-lelemento",
  "23.2 Selezionare: prima trovo l'elemento"
 ],
 "23.3": [
  "233-il-contenuto-innertext-e-innerhtml",
  "23.3 Il contenuto: innerText e innerHTML"
 ],
 "23.4": [
  "234-le-classi-lo-stile-lo-decide-il-css",
  "23.4 Le classi: lo stile lo decide il CSS"
 ],
 "23.5": [
  "235-stile-e-attributi",
  "23.5 Stile e attributi"
 ],
 "23.6": [
  "236-creare-e-aggiungere-elementi",
  "23.6 Creare e aggiungere elementi"
 ],
 "23.7": [
  "237-gli-eventi-il-codice-che-aspetta-il-click",
  "23.7 Gli eventi: il codice che aspetta il click"
 ],
 "24.2": [
  "242-la-variabile-dappoggio",
  "24.2 La variabile d'appoggio"
 ],
 "24.4": [
  "244-il-form-in-html",
  "24.4 Il form in HTML"
 ],
 "24.5": [
  "245-leggere-i-campi-value",
  "24.5 Leggere i campi: .value"
 ],
 "24.6": [
  "246-submit-e-preventdefault",
  "24.6 submit e preventDefault"
 ],
 "24.7": [
  "247-tutti-i-campi-il-controllo-e-la-risposta-nella-pagina",
  "24.7 Tutti i campi, il controllo e la risposta nella pagina"
 ],
 "25.1": [
  "251-archivio-o-citofono",
  "25.1 Archivio o citofono?"
 ],
 "25.3": [
  "253-leggere-con-il-punto",
  "25.3 Leggere con il punto"
 ],
 "25.5": [
  "255-le-parentesi-quadre",
  "25.5 Le parentesi quadre"
 ],
 "25.6": [
  "256-il-ciclo-for-in",
  "25.6 Il ciclo for-in"
 ],
 "25.8": [
  "258-array-di-array",
  "25.8 Array di array"
 ],
 "25.9": [
  "259-array-di-oggetti",
  "25.9 Array di oggetti"
 ],
 "26.1": [
  "261-shorthand-la-chiave-si-chiama-come-la-variabile",
  "26.1 Shorthand: la chiave si chiama come la variabile"
 ],
 "26.3": [
  "263-destructuring-di-un-oggetto",
  "26.3 Destructuring di un oggetto"
 ],
 "26.4": [
  "264-destructuring-di-un-array",
  "26.4 Destructuring di un array"
 ],
 "26.5": [
  "265-spread-con-gli-oggetti-copiare-e-unire",
  "26.5 Spread con gli oggetti: copiare e unire"
 ],
 "26.6": [
  "266-spread-con-gli-array",
  "26.6 Spread con gli array"
 ],
 "26.7": [
  "267-rest-raccogliere-quello-che-avanza",
  "26.7 Rest: raccogliere quello che avanza"
 ],
 "26.8": [
  "268-una-pagina-da-un-array-di-oggetti",
  "26.8 Una pagina da un array di oggetti"
 ],
 "27.3": [
  "273-getitem-leggere",
  "27.3 getItem: leggere"
 ],
 "27.4": [
  "274-removeitem-e-clear-cancellare",
  "27.4 removeItem e clear: cancellare"
 ],
 "27.5": [
  "275-solo-testo-i-numeri-tornano-stringhe",
  "27.5 Solo testo: i numeri tornano stringhe"
 ],
 "27.6": [
  "276-jsonstringify-e-jsonparse",
  "27.6 JSON.stringify e JSON.parse"
 ],
 "27.7": [
  "277-oggetti-e-array-nel-localstorage",
  "27.7 Oggetti e array nel localStorage"
 ],
 "27.8": [
  "278-il-team-che-resta",
  "27.8 Il team che resta"
 ],
 "27.10": [
  "2710-mai-dati-sensibili",
  "27.10 Mai dati sensibili"
 ],
 "28.3": [
  "283-la-risposta-e-gli-status-code",
  "28.3 La risposta e gli status code"
 ],
 "28.4": [
  "284-i-metodi-http",
  "28.4 I metodi HTTP"
 ],
 "28.6": [
  "286-api-ed-endpoint",
  "28.6 API ed endpoint"
 ],
 "28.7": [
  "287-la-query-string",
  "28.7 La query string"
 ],
 "28.9": [
  "289-fetch-e-i-due-then",
  "28.9 fetch e i due .then"
 ],
 "28.10": [
  "2810-asincrono-il-codice-non-aspetta",
  "28.10 Asincrono: il codice non aspetta"
 ],
 "28.11": [
  "2811-quando-va-storto-404-e-catch",
  "28.11 Quando va storto: 404 e .catch"
 ],
 "28.12": [
  "2812-i-dati-in-pagina",
  "28.12 I dati in pagina"
 ],
 "29.1": [
  "291-settimeout-una-funzione-dopo-un-ritardo",
  "29.1 setTimeout: una funzione dopo un ritardo"
 ],
 "29.3": [
  "293-il-codice-dopo-settimeout-non-aspetta",
  "29.3 Il codice dopo setTimeout non aspetta"
 ],
 "29.4": [
  "294-setinterval-e-clearinterval-ripetere",
  "29.4 setInterval e clearInterval: ripetere"
 ],
 "29.6": [
  "296-gli-errori-try-catch-e-throw",
  "29.6 Gli errori: try, catch e throw"
 ],
 "29.7": [
  "297-asyncawait-fetch-scritto-dallalto-in-basso",
  "29.7 async/await: fetch scritto dall'alto in basso"
 ],
 "29.8": [
  "298-asyncawait-con-trycatch-e-rispostaok",
  "29.8 async/await con try/catch e risposta.ok"
 ],
 "30.2": [
  "302-il-custom-agent-di-mistral-vibe",
  "30.2 Il Custom Agent di Mistral Vibe"
 ],
 "30.4": [
  "304-endpoint-chiave-formato",
  "30.4 Endpoint, chiave, formato"
 ],
 "30.5": [
  "305-la-richiesta-una-post-con-la-chiave",
  "30.5 La richiesta: una POST con la chiave"
 ],
 "30.6": [
  "306-la-risposta-dove-sta-il-testo",
  "30.6 La risposta: dove sta il testo"
 ],
 "30.8": [
  "308-il-system-prompt-nella-richiesta",
  "30.8 Il system prompt nella richiesta"
 ],
 "30.10": [
  "3010-la-chiave-nel-frontend-solo-per-esercizio",
  "30.10 La chiave nel frontend: solo per esercizio"
 ],
 "31.3": [
  "313-i-messaggi-in-pagina",
  "31.3 I messaggi in pagina"
 ],
 "31.4": [
  "314-linvio",
  "31.4 L'invio"
 ],
 "31.5": [
  "315-il-formato-per-lai",
  "31.5 Il formato per l'AI"
 ],
 "31.7": [
  "317-la-gestione-degli-errori",
  "31.7 La gestione degli errori"
 ],
 "31.8": [
  "318-validate-sempre-il-codice-prodotto-dallllm",
  "31.8 Validate sempre il codice prodotto dall'LLM"
 ],
 "31.9": [
  "319-tutto-insieme-il-codice-completo",
  "31.9 Tutto insieme: il codice completo"
 ],
 "32.1": [
  "321-che-cosè-node",
  "32.1 Che cos'è Node"
 ],
 "32.4": [
  "324-dati-dal-terminale-processargv",
  "32.4 Dati dal terminale: process.argv"
 ],
 "32.5": [
  "325-i-package-manager-npm-e-pnpm",
  "32.5 I package manager: npm e pnpm"
 ],
 "32.6": [
  "326-pnpm-init-e-il-packagejson",
  "32.6 pnpm init e il package.json"
 ],
 "32.8": [
  "328-nodemodules-non-si-condivide",
  "32.8 node_modules non si condivide"
 ],
 "32.9": [
  "329-scegliere-un-pacchetto-e-leggere-le-versioni",
  "32.9 Scegliere un pacchetto e leggere le versioni"
 ],
 "32.10": [
  "3210-gli-script-e-il-live-reload",
  "32.10 Gli script e il live reload"
 ],
 "33.2": [
  "332-a-che-cosa-serve-vite",
  "33.2 A che cosa serve Vite"
 ],
 "33.4": [
  "334-il-giro-dei-file",
  "33.4 Il giro dei file"
 ],
 "33.6": [
  "336-i-componenti",
  "33.6 I componenti"
 ],
 "33.7": [
  "337-le-graffe-javascript-dentro-il-jsx",
  "33.7 Le graffe: JavaScript dentro il JSX"
 ],
 "33.8": [
  "338-jsx-le-regole",
  "33.8 JSX: le regole"
 ],
 "33.9": [
  "339-immagini-e-stile",
  "33.9 Immagini e stile"
 ],
 "34.1": [
  "341-un-array-tra-le-graffe",
  "34.1 Un array tra le graffe"
 ],
 "34.2": [
  "342-map-dai-dati-agli-elementi",
  "34.2 map: dai dati agli elementi"
 ],
 "34.3": [
  "343-la-key-unetichetta-per-ogni-elemento",
  "34.3 La key: un'etichetta per ogni elemento"
 ],
 "34.6": [
  "346-le-props-lo-stesso-stampo-dati-diversi",
  "34.6 Le props: lo stesso stampo, dati diversi"
 ],
 "34.8": [
  "348-props-e-map-insieme",
  "34.8 Props e map insieme"
 ],
 "34.9": [
  "349-valori-di-default",
  "34.9 Valori di default"
 ],
 "34.10": [
  "3410-rendering-condizionale",
  "34.10 Rendering condizionale"
 ],
 "34.11": [
  "3411-la-prop-children",
  "34.11 La prop children"
 ],
 "35.1": [
  "351-gli-eventi-in-jsx",
  "35.1 Gli eventi in JSX"
 ],
 "35.2": [
  "352-passare-la-funzione-non-chiamarla",
  "35.2 Passare la funzione, non chiamarla"
 ],
 "35.3": [
  "353-reattività-perché-una-variabile-normale-non-basta",
  "35.3 Reattività: perché una variabile normale non basta"
 ],
 "35.4": [
  "354-usestate",
  "35.4 useState"
 ],
 "35.5": [
  "355-cambiare-lo-stato-solo-con-la-sua-funzione",
  "35.5 Cambiare lo stato: solo con la sua funzione"
 ],
 "35.6": [
  "356-gli-hook-e-le-loro-regole",
  "35.6 Gli hook e le loro regole"
 ],
 "35.7": [
  "357-ogni-componente-ha-il-suo-stato",
  "35.7 Ogni componente ha il suo stato"
 ],
 "35.8": [
  "358-lo-stato-sale-nel-genitore",
  "35.8 Lo stato sale nel genitore"
 ],
 "35.10": [
  "3510-valori-calcolati-dallo-stato",
  "35.10 Valori calcolati dallo stato"
 ]
};
