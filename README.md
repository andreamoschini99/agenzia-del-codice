# Agenzia del Codice

Un gioco investigativo in 3D per ripassare lo sviluppo web, dalle basi di HTML a React.
Zero, detective dell'isola, è sparito e la città è in rovina. Ogni palazzo è un caso da risolvere: ascolti il cliente,
raccogli gli indizi, scopri quale errore ha rotto il codice e lo ripari.

## Come si gioca

**[Gioca subito nel browser](https://andreamoschini99.github.io/agenzia-del-codice/)**, anche dal telefono.

Oppure scarica il progetto (**Code → Download ZIP**), apri la cartella e fai doppio clic su `index.html`.
Non serve installare niente e, una volta scaricato, non serve internet.

- `index.html`: il gioco nella città 3D. Serve un browser con WebGL2.
- `semplice.html`: la stessa indagine senza 3D, con gli stessi salvataggi.

| Comando | Azione |
| --- | --- |
| WASD o frecce | camminare |
| Maiusc | correre |
| Spazio | saltare |
| B | salire e scendere dalla bici |
| trascina con il mouse, rotella | guardarsi intorno, zoom |
| E | interagire |
| M, T, R, L | mappa, taccuino, ripasso, livelli |

Sul telefono e sul tablet: la levetta in basso a destra muove il personaggio (fino in fondo si corre), Salta è in basso a sinistra, un dito in un altro punto gira la camera, due dita avvicinano o allontanano. Tocca la mappa per aprirla; Livelli, Ripasso e Opzioni sono nel Menu. Al primo avvio un breve tutorial spiega i gesti.

Le partite restano salvate nel browser. Si possono esportare in un file e importare altrove.

## Che cosa c'è dentro

- 33 livelli più un tutorial, uno per ogni capitolo del manuale, con allenamenti, sfide, progetti e ripasso
- `manual/`: il manuale che si consulta durante il gioco
- `casi/`: livelli, allenamenti, sfide e domande
- `mondo/`: la città, la grafica, i personaggi, i suoni e i minigiochi

È scritto in HTML, CSS e JavaScript, senza librerie esterne.

## Aggiornamenti

Il gioco è in crescita: di tanto in tanto arrivano nuovi capitoli del manuale, con i loro livelli.

- **Se giochi dal link**, trovi da solo la versione nuova e i tuoi salvataggi restano.
- **Se hai scaricato lo ZIP**, scaricalo di nuovo. Prima esporta la partita: potrai importarla nella versione nuova.
- **Se hai un fork**, usa **Sync fork** nella sua pagina su GitHub.

## Da dove vengono i contenuti

Il manuale rielabora, a scopo di studio, le lezioni di un corso di sviluppo web. Nelle pagine, i riquadri distinguono
ciò che viene dal corso, gli approfondimenti aggiunti, le correzioni e i contenuti generati con l'AI.
Le storie e il codice dei casi sono generati con l'AI; gli errori da trovare vengono dal manuale.

## Vuoi dare una mano?

Segnalazioni, idee e modifiche sono benvenute: in [CONTRIBUTING.md](CONTRIBUTING.md) c'è scritto come fare.

## Copyright

Copyright © 2026 andreamoschini99. Tutti i diritti riservati. Puoi giocare, guardare il codice e fare un fork su GitHub;
puoi anche modificare il fork per proporre miglioramenti. Per ogni altro uso serve il mio permesso scritto. I contenuti ripresi dalle lezioni del corso appartengono ai rispettivi autori.
Il testo completo è in [LICENSE](LICENSE).
