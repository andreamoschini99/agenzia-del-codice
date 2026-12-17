// Completa un caso scritto in forma breve e lo aggiunge al gioco.
// Storie, indizi e codice dei casi sono inventati (🤖 GENERATO); gli errori vengono dal manuale, nella sezione indicata da "archivio[0]".
const CASI = [];
const NOMI_LUOGHI = {
  console: ['Console', 'I messaggi del codice'], elements: ['Scheda Elements', 'La pagina vista da dentro'],
  network: ['Scheda Network', 'Richieste e risposte'], commit: ['I commit', 'Che cosa è cambiato']
};
function nuovoCaso(c) {
  // sospettati: [id, nome, accusa, luogo che lo scagiona, alibi]. Il colpevole è il primo dell'elenco; nel gioco l'ordine cambia.
  const s = c.sospettati.map(([id, nome, accusa, luogo, alibi]) => ({ id, nome, accusa, luogo, alibi }));
  const giro = (c.capitolo || 1) % s.length;
  // luoghi: { id: testo } oppure { id: [nome, sottotitolo, testo] }
  const luoghi = Object.entries(c.luoghi).map(([id, t]) => {
    const [nome, dove] = id === 'codice' ? [c.file, 'Il file da leggere'] : NOMI_LUOGHI[id] || [];
    return Array.isArray(t) ? { id, nome: t[0], dove: t[1], foglio: t[2] } : { id, nome, dove, foglio: t };
  }).map((l) => ({ ...l, codice: l.id === 'codice', vivo: ['console', 'elements'].includes(l.id) && !c.fermi?.includes(l.id) }));
  const [domanda, ...risposte] = c.domanda;
  const scelte = risposte.slice(0, 3).map((testo, i) => ({ id: 'abc'[i], testo }));
  CASI.push({ passiMaestro: 2, varianti: [{}], ...c,
    sospettati: [...s.slice(giro), ...s.slice(0, giro)], colpevole: s[0].id, luoghi,
    // domanda: [testo, risposta giusta, sbagliata, sbagliata, spiegazione per chi sbaglia]
    ordine: { domanda, opzioni: [...scelte.slice(giro % 3), ...scelte.slice(0, giro % 3)], giusta: 'a', sbagliata: risposte[3] },
    riparato: c.ripara.reduce((t, [a, b]) => t.replace(a, () => b), c.codice) });
}
const risolti = () => CASI.filter((c) => c.capitolo && salvati._stelle?.[c.id]).length;
