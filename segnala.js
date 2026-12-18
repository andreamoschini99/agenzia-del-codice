// «Segnala un problema»: prepara un testo con i dettagli utili (livello, grafica, browser, schermo) e porta alle segnalazioni del repository pubblico.
// Non manda niente da solo: chi gioca legge il testo, e decide se aprire GitHub o copiarlo. Niente nome del personaggio né altri dati personali.
const SEGNALAZIONI = 'https://github.com/andreamoschini99/agenzia-del-codice/issues/new';
function apriSegnala() {
  const g = window.mondo, livello = typeof casoAperto === 'function' && casoAperto() ? `${livelloDi(casoDi(casoAperto()))}, «${casoAperto().titolo}»` : 'nessuno aperto';
  const dettagli = [`Livello: ${livello}`, `Versione: ${g ? `3D, grafica ${document.querySelector('input[name=grafica]:checked')?.value || 'automatica'}` : 'senza 3D'}`, `Schermo: ${innerWidth}×${innerHeight}${matchMedia('(pointer:coarse)').matches ? ', touch' : ''}`, `Browser: ${navigator.userAgent}`].join('\n');
  const testo = `Che cosa è successo:\n\n\nChe cosa mi aspettavo:\n\n\n---\n${dettagli}`, link = `${SEGNALAZIONI}?${new URLSearchParams({ title: 'Problema: ', body: testo })}`;
  const d = document.createElement('dialog'); d.id = 'segnala'; d.setAttribute('aria-labelledby', 'segnala-titolo');
  d.innerHTML = `<h2 id="segnala-titolo">Segnala un problema</h2>
    <p>Grazie! Le segnalazioni stanno su GitHub, nel repository del gioco: serve un account, gratuito. Racconta che cosa è successo e che cosa ti aspettavi. Questi dettagli aiutano a ritrovare il problema:</p>
    <pre>${sicuro(dettagli)}</pre>
    <p class="piccolo">Senza account GitHub? Copia il testo e mandalo a chi ti ha passato il gioco.</p>
    <div class="comandi"><a class="pulsante primario" href="${link}" target="_blank" rel="noopener">Apri GitHub</a><button type="button" id="segnala-copia">Copia il testo</button><button type="button" id="segnala-chiudi">Chiudi</button></div>
    <p class="piccolo" id="segnala-nota" role="status">Se GitHub non si apre, l'indirizzo è github.com/andreamoschini99/agenzia-del-codice/issues</p>`;
  document.body.append(d); d.addEventListener('close', () => d.remove()); d.showModal(); d.querySelector('a').focus();
  d.querySelector('#segnala-chiudi').onclick = () => d.close();
  d.querySelector('#segnala-copia').onclick = async () => { try { await navigator.clipboard.writeText(testo); d.querySelector('#segnala-nota').textContent = 'Copiato.'; } catch { d.querySelector('pre').textContent = testo; d.querySelector('#segnala-nota').textContent = 'Il browser non mi lascia copiare: seleziona il testo qui sopra.'; } };
}
