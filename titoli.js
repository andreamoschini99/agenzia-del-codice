// I titoli di coda: scorrono dopo l'ultima lettera di Zero, e si rivedono dalla schermata principale.
// Personaggi, capitoli e punteggi si leggono dal gioco: quando il manuale cresce, crescono anche loro.
const CHI_HA_FATTO = { autore: 'andreamoschini99', ai: 'Claude, l\'AI di Anthropic' };
function mostraTitoli({ giocatore = false, fine = () => {} } = {}) {
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, box = document.createElement('section'), prima = document.activeElement;
  const voce = (ruolo, ...chi) => `<dl><dt>${ruolo}</dt>${chi.map((c) => `<dd>${c}</dd>`).join('')}</dl>`, elenco = (titolo, l) => `<h3>${titolo}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const clienti = LIVELLI.map((c) => c.cliente.nome).filter((n, i, l) => l.indexOf(n) === i), g = typeof GRAFFE === 'undefined' ? 0 : GRAFFE.length;
  box.id = 'titoli'; box.tabIndex = -1; box.setAttribute('aria-label', 'Titoli di coda'); box.classList.toggle('fermi', calmo);
  box.innerHTML = `<div class="rullo"><h2>Agenzia del Codice</h2>
    ${voce('Ideazione e direzione', CHI_HA_FATTO.autore)}
    ${voce('Codice, grafica, musica e storie', CHI_HA_FATTO.ai, `con le indicazioni di ${CHI_HA_FATTO.autore}`)}
    ${voce('Tratto dal', 'Manuale di Web Development', `${CAPITOLI.length} capitoli`)}
    ${elenco('I clienti, in ordine di livello', clienti)}
    ${elenco('Gli abitanti dell\'isola', ABITANTI.map((p) => p.nome))}
    ${voce('E con', 'Zero')}
    ${voce('Costruito con', 'HTML, CSS e JavaScript', 'senza librerie esterne')}
    ${giocatore ? `<h3>L'indagine di ${sicuro(eroe().nome)}</h3><dl class="conti"><dt>Grado</dt><dd>${gradoOra()}</dd><dt>Casi risolti</dt><dd>${risolti()} su ${ULTIMO}</dd><dt>Stelle</dt><dd>${stelleTotali()} su ${stelleMassime}</dd>${typeof RICHIESTE === 'undefined' ? '' : `<dt>Persone aiutate</dt><dd>${RICHIESTE.filter((r) => salvati._aiuti?.[r.id] === 'fatto').length} su ${RICHIESTE.length}</dd>`}${g ? `<dt>Graffe trovate</dt><dd>${(salvati._graffe || []).length} su ${g}</dd>` : ''}</dl>` : ''}
    <p class="grazie">Grazie per aver letto il codice fino in fondo${giocatore ? `, ${sicuro(eroe().nome)}` : ''}.</p>
    <p>L'isola cresce con il manuale: al prossimo capitolo ci sarà un altro palazzo da riaccendere.</p></div>
    <button type="button" class="chiudi-titoli">Chiudi</button>`;
  document.body.append(box); const rullo = box.querySelector('.rullo'); let giro = null, chiuso = false;
  const chiudi = () => { if (chiuso) return; chiuso = true; giro?.cancel(); removeEventListener('keydown', tasti, true); box.remove(); fine(); if (prima?.isConnected) prima.focus?.({ preventScroll: true }); };
  const tasti = (e) => { if (['Escape', 'Enter'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); chiudi(); } else if (e.key === ' ' && giro) { e.preventDefault(); e.stopImmediatePropagation(); if (giro.playState === 'paused') giro.play(); else giro.pause(); } else if (e.key !== 'Tab') e.stopImmediatePropagation(); };
  addEventListener('keydown', tasti, true); box.querySelector('button').onclick = chiudi; box.focus({ preventScroll: true });
  if (!calmo) { const alto = box.clientHeight, lungo = rullo.offsetHeight; giro = rullo.animate([{ transform: `translateY(${alto}px)` }, { transform: `translateY(${-lungo}px)` }], { duration: (alto + lungo) / 62 * 1000, easing: 'linear' }); giro.onfinish = chiudi; }
  return { chiudi, get giro() { return giro; } };
}
