# Come contribuire

Grazie per l'interesse! Vanno bene anche gli aiuti piccoli, e chi sta imparando è il benvenuto.

## Hai trovato un errore o hai un'idea?

Apri una [issue](https://github.com/andreamoschini99/agenzia-del-codice/issues). Per un errore scrivi:

- il livello o il posto del gioco in cui succede
- che cosa hai fatto, che cosa ti aspettavi e che cosa è successo
- il browser e il dispositivo che usi

## Vuoi proporre una modifica?

1. Se è una modifica grande, apri prima una issue: così ne parliamo prima che tu ci lavori.
2. Fai un fork del repository e crea un ramo per la tua modifica.
3. Prova il gioco (vedi sotto).
4. Apri una pull request e spiega che cosa hai cambiato e perché. Una modifica per volta è più facile da leggere.

Le proposte vengono lette e provate prima di essere accettate, e possono anche essere rifiutate.

## Che cosa è utile

- prove su telefoni e browser diversi, soprattutto Safari e Firefox
- correzioni di errori nel gioco, nei testi e negli esempi di codice
- nuovi casi, sfide, domande o minigiochi
- miglioramenti all'accessibilità e alle prestazioni

## Dove si trovano le cose

- `casi/`: i casi, gli allenamenti, le sfide e le domande. La struttura di un caso è spiegata in `casi/00-modello.js`
- `mondo/`: città, grafica, personaggi, suoni e minigiochi
- `livelli.js`: i livelli e la storia
- `motore.js`: le schede dell'indagine
- `manual/`: le pagine del manuale. Sono generate da altri file: per correggerle apri una issue, invece di modificarle a mano
- `capitoli.js` e `sezioni.js`: anche questi sono generati, non vanno modificati

## Come provare il gioco

Non c'è niente da installare: apri `index.html` nel browser. Poi gioca la parte che hai cambiato, anche con `semplice.html`
se riguarda un caso, e controlla che nella console non ci siano errori. Il progetto non usa librerie esterne: per favore, non aggiungerne.

## Diritti

- Puoi modificare il tuo fork per preparare e proporre miglioramenti a questo progetto.
- Resti autore di quello che scrivi. Aprendo una pull request autorizzi andreamoschini99, gratuitamente e senza limiti di tempo,
  a usare, modificare e pubblicare il tuo contributo come parte del gioco, anche se in futuro la licenza del progetto cambia.
- Proponi solo materiale tuo, o che hai il diritto di usare. Non inserire testi, immagini o slide di altri senza permesso.
- Se hai usato l'AI per una parte importante, scrivilo nella pull request.

Per gli altri usi vale quanto scritto in [LICENSE](LICENSE).
