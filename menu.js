// Schermata principale: nuovo gioco, continua (tre posti di salvataggio), creazione del personaggio.
// opzioni: gioca(nuova) entra nella partita aperta; anteprima(eroe) mostra il personaggio in 3D (null = non mostrarlo)

function creaMenu({ gioca, anteprima = () => {}, clic = () => {} }) {
  const radice = $('#inizio'), corpo = $('#inizio-corpo'); let bozza = null, pronto = false, posticipo = null;
  const pieni = () => POSTI_SALVATAGGIO.filter(leggiPosto), recente = () => pieni().sort((a, b) => (leggiPosto(b)._quando || 0) - (leggiPosto(a)._quando || 0))[0];
  const mostra = (vista, html) => { radice.dataset.vista = vista; corpo.innerHTML = html; radice.scrollTop = 0; corpo.scrollTop = 0; if (vista !== 'nuovo') anteprima(null); };
  const su = (sel, f) => { const b = $(sel, corpo); if (b) b.onclick = (e) => { clic(); f(e); }; };
  const entra = (nuova) => { if (!pronto) { posticipo = nuova; mostra('attesa', '<p role="status">Costruisco l\'isola…</p>'); return; } anteprima(null); if (radice.dataset.senza === 'si') { location.href = 'semplice.html'; return; } gioca(nuova); };
  const senza = () => `<label class="spunta"><input type="checkbox" id="senza3d" ${radice.dataset.senza === 'si' ? 'checked' : ''}> Gioca senza 3D</label>`;
  const legaSenza = () => { $('#senza3d').onchange = (e) => { radice.dataset.senza = e.target.checked ? 'si' : ''; }; };

  function principale() {
    const n = pieni().length;
    mostra('principale', `<p>Zero, detective dell'isola, non si trova più. Restano ${ULTIMO} casi, dal più facile al più difficile, e un diario senza pagine. Tocca a te.</p>
      <div class="voci"><button type="button" id="nuovo" class="${n ? '' : 'primario'}">Nuovo gioco</button><button type="button" id="continua" class="${n ? 'primario' : ''}" ${n ? '' : 'disabled'}>Continua</button>${n ? '' : '<button type="button" id="importa">Importa una partita</button>'}</div>
      <button type="button" class="collegamento" id="vedi-titoli">Titoli di coda</button>
      ${memoriaOk ? '' : '<p class="piccolo">Questo browser non permette di salvare: se chiudi la pagina, la partita si perde.</p>'}${senza()}`);
    su('#nuovo', () => crea()); su('#vedi-titoli', () => { radice.hidden = true; mostraTitoli({ fine: () => { radice.hidden = false; } }); }); su('#importa', importa); su('#continua', () => posti()); legaSenza(); $(n ? '#continua' : '#nuovo').focus({ preventScroll: true });
  }

  const quando = (t) => { if (!t) return ''; const d = new Date(t), oggi = new Date(), ieri = new Date(Date.now() - 864e5), ora = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    return `${d.toDateString() === oggi.toDateString() ? 'Oggi' : d.toDateString() === ieri.toDateString() ? 'Ieri' : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })} alle ${ora}`; };
  const scheda = (n) => { const d = leggiPosto(n); if (!d) return null; return sbircia(d, () => { adotta(); return { e: eroe(), ...puntoDi(), conta: `★ ${stelleTotali()} su ${stelleMassime}`, grado: gradoOra(), quando: quando(d._quando) }; }); };
  // Importa: si sceglie il file, e la partita va nel primo posto libero. Se non ce ne sono, si sceglie quale sostituire
  let nota = '';
  async function importa() {
    if (!nelArtefatto()) return sceglieFile();
    const r = await finestra('<p>Incolla qui il testo di una partita, oppure scegli il file.</p><textarea aria-label="Testo della partita"></textarea><div class="comandi"><button type="button" class="primario" data-r="testo">Importa il testo</button><button type="button" data-r="file">Scegli il file</button><button type="button" data-r="no">Annulla</button></div>', (b, d) => { if (b.dataset.r === 'file') sceglieFile(); return b.dataset.r === 'testo' ? $('textarea', d).value : ''; });
    if (r) leggiFile(new File([r], 'partita.json'));
  }
  function sceglieFile() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = () => { if (i.files[0]) leggiFile(i.files[0]); };
    i.click();
  }
  async function leggiFile(f) {
    try {
      if (f.size > 8e6) throw new Error('Il file è troppo grande per essere una partita.');
      const d = partitaDaFile(await f.text()), libero = POSTI_SALVATAGGIO.find((n) => !leggiPosto(n)); if (libero) metti(d, libero); else posti({ partita: d });
    } catch (e) { nota = e.message; posti(); }
  }
  function metti(d, n) { nota = scrivi(`${CHIAVE}:${n}`, d) ? `La partita di ${d._eroe?.nome || 'Detective'} è nel posto ${n}.` : 'Il browser non ha spazio per salvare questa partita.'; if (posto === n) salvati = leggiPosto(n) || {}; posti(); }
  // scegli = i posti sono tutti pieni: si sceglie quale sostituire, con un personaggio nuovo oppure con { partita } importata
  function posti(scegli = null) {
    const detto = nota; nota = '';
    mostra('posti', `<h2 tabindex="-1">${scegli ? 'Quale partita vuoi sostituire?' : 'Continua'}</h2>${scegli ? '<p>I tre posti sono occupati. Quella che scegli si cancella.</p>' : ''}<p class="nota" role="status">${sicuro(detto)}</p>
      <ul class="posti">${POSTI_SALVATAGGIO.map((n) => { const s = scheda(n);
        return s ? `<li>${ritratto(s.e)}<div class="chi"><h3>${sicuro(s.e.nome)}</h3><p>${s.titolo}</p><p class="tenue">${s.dove}</p><p class="tenue"><span class="oro">${s.conta}</span>, ${s.grado}. ${s.quando}</p></div>
          <div class="azioni">${scegli ? `<button type="button" data-sostituisci="${n}">Sostituisci</button>` : `<button type="button" class="${n === recente() ? 'primario' : ''}" data-carica="${n}" aria-label="Carica la partita di ${sicuro(s.e.nome)}">Carica</button><button type="button" data-aspetto="${n}">Aspetto</button><button type="button" data-esporta="${n}">Esporta</button><button type="button" data-cancella="${n}">Cancella</button>`}</div></li>`
          : `<li class="libero"><p>Posto ${n}: libero</p></li>`; }).join('')}</ul>
      <div class="voci"><button type="button" id="indietro">Indietro</button>${scegli ? '' : '<button type="button" id="importa">Importa una partita</button>'}</div>${scegli ? '' : '<p class="piccolo">Esporta salva la partita in un file. Con Importa la riapri su un altro computer o in un altro browser.</p>' + senza()}`);
    if (!scegli) legaSenza(); $('h2', corpo).focus({ preventScroll: true });
    su('#importa', importa); su('#indietro', () => (scegli?.partita ? posti() : scegli ? crea(scegli) : principale()));
    for (const b of $$('[data-esporta]', corpo)) b.onclick = async () => { clic(); const detto = await esportaPosto(Number(b.dataset.esporta)); if ($('.nota', corpo)) $('.nota', corpo).textContent = detto || ''; };
    for (const b of $$('[data-carica]', corpo)) b.onclick = () => { clic(); apriPosto(Number(b.dataset.carica)); entra(false); };
    for (const b of $$('[data-aspetto]', corpo)) b.onclick = () => { clic(); const n = Number(b.dataset.aspetto), d = leggiPosto(n); crea({ ...EROE_BASE, ...d._eroe }, n); };
    for (const b of $$('[data-cancella]', corpo)) b.onclick = async () => { const n = Number(b.dataset.cancella), d = leggiPosto(n); if (!await chiedi(`Vuoi cancellare la partita di ${d._eroe?.nome || 'Detective'}? Non si può recuperare.`)) return; cancellaPosto(n); if (pieni().length) posti(); else principale(); };
    for (const b of $$('[data-sostituisci]', corpo)) b.onclick = async () => { const n = Number(b.dataset.sostituisci), d = leggiPosto(n); if (await chiedi(`La partita di ${d._eroe?.nome || 'Detective'} si cancella e non si può recuperare. Continuo?`)) { if (scegli.partita) return metti(scegli.partita, n); nuovaPartita(n, scegli); entra(true); } };
  }

  // modifica = posto di una partita già cominciata, di cui si cambia solo l'aspetto
  function crea(partenza = null, modifica = null) {
    bozza = { ...(partenza || eroeNuovo('f')) };
    const colori = (k, nome) => `<fieldset><legend>${nome}</legend><div class="tinte">${[...new Set([...ASPETTO[k], bozza[k]])].map((c, i) => `<label style="--c:${c}"><input type="radio" name="${k}" value="${c}" aria-label="${nome}, colore ${i + 1}"><span></span></label>`).join('')}</div></fieldset>`;
    const forme = (k, nome) => `<fieldset><legend>${nome}</legend><div class="forme">${Object.entries(ASPETTO[k]).map(([v, t]) => `<label><input type="radio" name="${k}" value="${v}"><span>${t}</span></label>`).join('')}</div></fieldset>`;
    mostra('nuovo', `<form id="crea" autocomplete="off"><h2 tabindex="-1">${modifica ? 'Cambia aspetto' : 'Chi indaga?'}</h2>
      <fieldset><legend>Personaggio</legend><div class="forme due"><label><input type="radio" name="sesso" value="f"><span>Investigatrice</span></label><label><input type="radio" name="sesso" value="m"><span>Investigatore</span></label></div></fieldset>
      <label class="nome" for="nome">Nome</label><input type="text" id="nome" maxlength="16" spellcheck="false" enterkeyhint="done" aria-describedby="nome-errore"><p id="nome-errore" role="alert"></p>
      ${colori('pelle', 'Pelle')}${forme('capelli', 'Capelli')}${colori('tinta', 'Colore dei capelli')}${forme('cappello', 'Cappello')}${colori('tintaCappello', 'Colore del cappello')}${colori('cappotto', 'Cappotto')}${colori('calzoni', 'Pantaloni')}
      <label class="spunta"><input type="checkbox" name="occhiali"> Occhiali</label>
      <div class="voci"><button type="submit" class="primario">${modifica ? 'Salva' : 'Comincia'}</button><button type="button" id="caso">A caso</button><button type="button" id="indietro">Indietro</button></div></form>`);
    const f = $('#crea'), segna = () => { for (const i of f.elements) if (i.type === 'radio') i.checked = bozza[i.name] === i.value; f.occhiali.checked = bozza.occhiali; anteprima(bozza); };
    $('#nome').value = bozza.nome; segna();
    f.oninput = (e) => { const i = e.target; if (i.id === 'nome') { bozza.nome = i.value; $('#nome-errore').textContent = ''; return; }
      if (i.name === 'sesso' && (bozza.capelli === 'lunghi' || bozza.capelli === 'corti')) bozza.capelli = i.value === 'f' ? 'lunghi' : 'corti';
      bozza[i.name] = i.type === 'checkbox' ? i.checked : i.value; clic(); segna(); };
    su('#caso', () => { for (const k of ['pelle', 'tinta', 'tintaCappello', 'cappotto', 'calzoni']) bozza[k] = acaso(ASPETTO[k]); for (const k of ['capelli', 'cappello']) bozza[k] = acaso(Object.keys(ASPETTO[k])); bozza.occhiali = Math.random() < .35; segna(); });
    su('#indietro', () => (modifica ? posti() : principale()));
    f.onsubmit = (e) => { e.preventDefault(); clic(); bozza.nome = bozza.nome.trim().replace(/\s+/g, ' ');
      if (!bozza.nome) { $('#nome-errore').textContent = 'Scrivi un nome per cominciare.'; $('#nome').focus(); return; }
      if (modifica) { const d = leggiPosto(modifica); d._eroe = bozza; scrivi(`${CHIAVE}:${modifica}`, d); if (posto === modifica) salvati = d; posti(); return; }
      const libero = memoriaOk ? POSTI_SALVATAGGIO.find((n) => !leggiPosto(n)) : 1; if (!libero) { posti(bozza); return; }
      nuovaPartita(libero, bozza); entra(true); };
    $('h2', corpo).focus({ preventScroll: true });
  }
  principale();
  return { principale, posti, leggiFile, pronto() { pronto = true; if (posticipo !== null) entra(posticipo); } };
}

// Il ritratto piccolo nei posti di salvataggio
function ritratto(e) {
  const h = e.tinta, dietro = { lunghi: `<path d="M15 30q0-17 17-17t17 17v22H15z" fill="${h}"/>`, caschetto: `<path d="M15 30q0-17 17-17t17 17v11H15z" fill="${h}"/>`, coda: `<path d="M46 24q12 4 7 24-6-2-9-18z" fill="${h}"/>`, ricci: `<g fill="${h}"><circle cx="18" cy="25" r="8"/><circle cx="46" cy="25" r="8"/><circle cx="25" cy="16" r="8"/><circle cx="39" cy="16" r="8"/></g>` }[e.capelli] || '';
  const sopra = e.capelli === 'rasati' ? '' : `<path d="M18 30q0-15 14-15t14 15q-5-8-14-8t-14 8z" fill="${h}"/>`, k = e.tintaCappello;
  const cappello = { detective: `<ellipse cx="32" cy="22" rx="22" ry="4" fill="${k}"/><path d="M20 21l2-13h20l2 13z" fill="${k}"/><path d="M20.600 17h22.800l.6 4H20z" fill="#c8402f"/>`, basco: `<ellipse cx="31" cy="17" rx="19" ry="7" fill="${k}"/><rect x="30" y="7" width="3" height="5" fill="${k}"/>`, berretto: `<path d="M18 23q0-14 14-14t14 14z" fill="${k}"/><path d="M32 20h24q0 4-4 4H32z" fill="${k}"/>` }[e.cappello] || '';
  return `<svg class="ritratto" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="8" fill="#30496f"/>${dietro}<path d="M10 64q2-16 22-16t22 16z" fill="${e.cappotto}"/><rect x="27" y="42" width="10" height="9" fill="${e.pelle}"/><circle cx="32" cy="32" r="14" fill="${e.pelle}"/>${sopra}<circle cx="27" cy="33" r="1.800"/><circle cx="37" cy="33" r="1.800"/>${e.occhiali ? '<g fill="none" stroke="#14233a" stroke-width="1.600"><circle cx="27" cy="33" r="4.200"/><circle cx="37" cy="33" r="4.200"/></g>' : ''}${cappello}</svg>`;
}
