// Musica, rumori e mare: tutto creato dal browser con la Web Audio API, senza file audio. La musica è composta al momento, non copia nessun brano.
const suono = (() => {
  let c = null, usc = {}, pref = { musica: .55, suoni: .8, muto: false }, stanza = 'citta', quartiere = 'Centro JavaScript', battuta = 0, prossimo = 0, orologio = null, rumore = null, onde = null;
  const hz = (m) => 440 * 2 ** ((m - 69) / 12), caso = (a) => a[Math.floor(Math.random() * a.length)];
  // Accordi per quartiere: [basso, note…] in numeri MIDI. Un giro è di otto mezze battute.
  const GIRI = {
    'Centro JavaScript': { bpm: 78, scala: [62, 65, 67, 69, 72, 74, 77], giro: [[38, 53, 57, 60, 64], [43, 53, 57, 59, 64], [36, 52, 55, 59, 62], [45, 55, 58, 61, 64]] },
    'Colline CSS': { bpm: 84, scala: [65, 67, 69, 72, 74, 77, 79], giro: [[41, 57, 60, 64, 67], [38, 57, 60, 65, 69], [43, 55, 58, 62, 65], [36, 55, 58, 62, 64]] },
    'Alture AI': { bpm: 68, scala: [64, 66, 68, 71, 73, 76, 78], giro: [[40, 59, 63, 66, 68], [45, 56, 59, 63, 68], [37, 56, 59, 63, 64], [42, 57, 61, 64, 68]] },
    'Porto Web e Git': { bpm: 74, scala: [57, 60, 62, 64, 67, 69, 72], giro: [[33, 55, 60, 64, 67], [41, 55, 57, 60, 64], [38, 53, 57, 60, 64], [40, 55, 59, 62, 64]] },
    'Borgo HTML': { bpm: 88, scala: [67, 69, 71, 74, 76, 79, 81], giro: [[43, 59, 62, 66, 69], [40, 59, 62, 64, 67], [36, 55, 59, 64, 67], [38, 57, 60, 66, 69]] }
  };
  function accendi() {
    if (c) { if (c.state === 'suspended' && !document.hidden) c.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    c = new A();
    const nodo = (g, verso) => { const n = c.createGain(); n.gain.value = g; n.connect(verso); return n; };
    const freno = c.createDynamicsCompressor(); freno.threshold.value = -16; freno.connect(c.destination);
    usc.tutto = nodo(1, freno); usc.musica = nodo(0, usc.tutto); usc.suoni = nodo(0, usc.tutto); usc.mare = nodo(0, usc.suoni);
    // un'eco di stanza, fatta di rumore che si spegne
    const eco = c.createConvolver(), l = c.sampleRate * 2.2, buf = c.createBuffer(2, l, c.sampleRate);
    for (const k of [0, 1]) { const d = buf.getChannelData(k); for (let i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / l) ** 3; } eco.buffer = buf;
    eco.connect(nodo(.32, usc.musica)); usc.eco = eco; const eco2 = nodo(.16, usc.suoni), ec = c.createConvolver(); ec.buffer = buf; ec.connect(eco2); usc.ecoSuoni = ec;
    rumore = c.createBuffer(1, c.sampleRate * 3, c.sampleRate); const r = rumore.getChannelData(0); for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
    // il mare: rumore filtrato che sale e scende
    const s = c.createBufferSource(), f = c.createBiquadFilter(); onde = c.createGain(); s.buffer = rumore; s.loop = true; f.type = 'lowpass'; f.frequency.value = 480; onde.gain.value = .5;
    const lento = c.createOscillator(), quanto = c.createGain(); lento.frequency.value = .11; quanto.gain.value = .3; lento.connect(quanto).connect(onde.gain); s.connect(f).connect(onde).connect(usc.mare); s.start(); lento.start();
    prossimo = c.currentTime + .15; orologio = setInterval(scorri, 90); volumi();
  }
  function volumi() { if (!c) return; const t = c.currentTime, v = pref.muto ? 0 : 1; usc.musica.gain.setTargetAtTime(v * pref.musica * (stanza === 'indagine' ? .6 : 1), t, .25); usc.suoni.gain.setTargetAtTime(v * pref.suoni, t, .05); }
  // ---------- Strumenti ----------
  function nota(m, t, dura, { forza = .1, onda = 'sine', attacco = .008, verso = usc.musica, eco = usc.eco, taglio = 0, sale = 0, stona = 0 }) {
    const o = c.createOscillator(), g = c.createGain(); o.type = onda; o.frequency.setValueAtTime(hz(m), t); o.detune.value = stona; if (sale) o.frequency.exponentialRampToValueAtTime(hz(m + sale), t + dura);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(forza, t + attacco); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
    let u = o; if (taglio) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = taglio; o.connect(f); u = f; } u.connect(g); g.connect(verso); if (eco) g.connect(eco); o.start(t); o.stop(t + dura + .05);
  }
  function soffio(t, dura, { forza = .1, tipo = 'bandpass', freq = 2000, q = 1, verso = usc.musica }) {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = rumore; f.type = tipo; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(forza, t); g.gain.exponentialRampToValueAtTime(.0001, t + dura); s.connect(f).connect(g).connect(verso); s.start(t, Math.random() * 2); s.stop(t + dura + .02);
  }
  const piano = (m, t, forza, dura = 2.2) => { nota(m, t, dura, { forza, onda: 'triangle', taglio: 1500 }); nota(m + 12, t, dura * .35, { forza: forza * .25 }); };
  const vibra = (m, t, forza) => { nota(m, t, 1.7, { forza }); nota(m + 24, t, .45, { forza: forza * .22 }); };
  // ---------- La banda ----------
  let frase = [], ultima = 3;
  function scorri() {
    if (!c || c.state !== 'running') return;
    if (prossimo < c.currentTime - .5) prossimo = c.currentTime + .05; // dopo una pausa riparte senza rincorrere
    while (prossimo < c.currentTime + .35) { passoMusica(battuta, prossimo); const g = GIRI[quartiere] || GIRI['Centro JavaScript'], bpm = stanza === 'minigioco' ? 126 : g.bpm, ottavo = 30 / bpm; prossimo += ottavo * (battuta % 2 ? .78 : 1.22); /* lo swing: lungo, corto */ battuta++; }
  }
  function passoMusica(n, t) {
    const g = GIRI[quartiere] || GIRI['Centro JavaScript'], k = n % 8, giro = Math.floor(n / 8), accordo = g.giro[giro % 4], [basso, ...note] = accordo, quieta = stanza === 'indagine', corsa = stanza === 'minigioco';
    if (!quieta || giro % 2 === 0 || corsa) { if (k === 0) note.forEach((m, i) => piano(m, t + i * .012, .045)); else if (k === 5 && !quieta && giro % 2) note.slice(1).forEach((m) => piano(m, t, .028, .9)); }
    if (k === 0) nota(basso, t, .95, { forza: .2, onda: 'triangle', taglio: 420, eco: null }); // contrabbasso
    if (!quieta && k === 4) nota(basso + (giro % 2 ? 7 : 12), t, .6, { forza: .15, onda: 'triangle', taglio: 420, eco: null });
    if ((!quieta || corsa) && k === 7 && giro % 4 === 3) nota(g.giro[(giro + 1) % 4][0] + 1, t, .3, { forza: .12, onda: 'triangle', taglio: 420, eco: null });
    if (!quieta) { if (k % 2 === 0) soffio(t, .09, { forza: k % 4 === 2 ? .05 : .022, tipo: 'highpass', freq: 6200 }); else if (k === 3 || k === 7 || corsa) soffio(t, .05, { forza: .016, tipo: 'highpass', freq: 7800 }); if (k === 2 || k === 6) soffio(t, .16, { forza: .028, freq: 1700, q: .7 }); }
    if (corsa && k % 4 === 0) nota(34, t, .16, { forza: .3, sale: -10, eco: null });
    // la melodia: una frase, una pausa; ogni tanto la frase si ripete
    if (k === 0 && giro % 4 === 0 && (!frase.length || Math.random() < .55)) { frase = Array.from({ length: 16 }, (_, i) => { if (Math.random() > (i % 2 ? .22 : .46)) return null; ultima = Math.max(0, Math.min(g.scala.length - 1, ultima + caso([-2, -1, -1, 1, 1, 2]))); return ultima; }); }
    const q = n % 32; if (q < 16 && frase[q] != null && (!quieta || q % 4 === 0)) vibra(g.scala[frase[q]] + (quieta ? -12 : 0), t + Math.random() * .012, quieta ? .035 : .06);
  }
  // ---------- Effetti ----------
  const S = (o) => ({ verso: usc.suoni, eco: usc.ecoSuoni, ...o });
  const EFFETTI = {
    passo: (t, terreno = 'strada') => soffio(t, .07, { forza: .2 + Math.random() * .08, freq: terreno === 'erba' ? 420 : 900 + Math.random() * 250, q: .8, verso: usc.suoni }),
    salta: (t) => nota(60, t, .16, S({ forza: .1, onda: 'triangle', sale: 9 })), atterra: (t) => { soffio(t, .12, { forza: .2, tipo: 'lowpass', freq: 380, verso: usc.suoni }); },
    graffa: (t) => [76, 81, 88].forEach((m, i) => nota(m, t + i * .07, .5, S({ forza: .11 }))), clic: (t) => nota(79, t, .06, S({ forza: .13, onda: 'triangle', eco: null })),
    apri: (t) => { soffio(t, .22, { forza: .06, freq: 2600, q: .6, verso: usc.suoni }); nota(67, t, .25, S({ forza: .05 })); nota(74, t + .06, .3, S({ forza: .05 })); },
    chiudi: (t) => { soffio(t, .16, { forza: .1, freq: 1700, q: .6, verso: usc.suoni }); nota(67, t, .18, S({ forza: .09, sale: -5 })); },
    voce: (t, tono = 62) => { for (let i = 0; i < 7; i++) nota(tono + caso([0, 2, 3, 5, 7]), t + i * .075 + Math.random() * .02, .075, S({ forza: .16, onda: 'triangle', taglio: 1600, sale: caso([-2, 2]), eco: null })); },
    indizio: (t) => [69, 72, 76].forEach((m, i) => nota(m, t + i * .09, .7, S({ forza: .07 }))),
    giusto: (t) => [72, 76, 79].forEach((m, i) => nota(m, t + i * .08, .4, S({ forza: .1, onda: 'triangle' }))),
    sbagliato: (t) => { nota(55, t, .22, S({ forza: .13, onda: 'triangle', taglio: 900, eco: null })); nota(51, t + .16, .36, S({ forza: .13, onda: 'triangle', taglio: 900, eco: null })); },
    colpevole: (t) => { [50, 57, 62, 65].forEach((m) => nota(m, t, 1.5, S({ forza: .09, onda: 'triangle', taglio: 1600 }))); [49, 56, 61, 64].forEach((m) => nota(m, t + .28, 1.9, S({ forza: .09, onda: 'triangle', taglio: 1600 }))); },
    risolto: (t) => [[60, 0], [64, .12], [67, .24], [72, .36], [76, .52], [79, .52], [84, .52]].forEach(([m, d]) => { nota(m, t + d, d > .5 ? 1.6 : .4, S({ forza: .1, onda: 'triangle' })); if (d > .5) nota(m + 12, t + d, .7, S({ forza: .03 })); }),
    // la bici
    campanello: (t) => [0, .13].forEach((d) => { nota(96, t + d, .5, S({ forza: .07 })); nota(103, t + d, .35, S({ forza: .035 })); }),
    catena: (t) => soffio(t, .03, { forza: .05, freq: 3400, q: 3, verso: usc.suoni }),
    // scene animate
    spento: (t) => { [38, 45, 50, 53].forEach((m, i) => nota(m, t + i * .25, 5, S({ forza: .07, onda: 'triangle', taglio: 700, attacco: .8 }))); },
    crollo: (t) => { soffio(t, 2.4, { forza: .34, tipo: 'lowpass', freq: 190, verso: usc.suoni }); for (let i = 0; i < 9; i++) soffio(t + .15 + Math.random() * 1.3, .12, { forza: .1 + Math.random() * .12, freq: 300 + Math.random() * 700, q: 1.4, verso: usc.suoni }); nota(31, t, 1.8, S({ forza: .22, sale: -7 })); },
    rinasce: (t, dura = 2.9) => { const l = [48, 52, 55, 60, 64, 67, 72, 76, 79, 84, 88, 91]; l.forEach((m, i) => nota(m, t + (i / l.length) * dura, 1.1, S({ forza: .065 + i * .003, onda: 'triangle' }))); [36, 43, 48].forEach((m) => nota(m, t, dura + .6, S({ forza: .1, onda: 'triangle', taglio: 900, attacco: dura * .7 }))); },
    stella: (t, n = 0) => { const m = [76, 80, 83][n]; nota(m, t, 1.1, S({ forza: .13, onda: 'triangle' })); nota(m + 12, t + .04, .9, S({ forza: .06 })); nota(m + 19, t + .09, .7, S({ forza: .035 })); },
    botto: (t) => { soffio(t, .5, { forza: .1, tipo: 'lowpass', freq: 420, verso: usc.suoni }); soffio(t + .08, .7, { forza: .022, tipo: 'highpass', freq: 5200, verso: usc.suoni }); },
    record: (t) => [67, 72, 76, 79, 84].forEach((m, i) => nota(m, t + i * .1, .5, S({ forza: .1, onda: 'triangle' })))
  };
  const suona = (nome, ...a) => { if (!c || c.state !== 'running' || pref.muto || !EFFETTI[nome]) return; EFFETTI[nome](c.currentTime + .005, ...a); };
  addEventListener('visibilitychange', () => { if (c) document.hidden ? c.suspend() : c.resume(); });
  return { accendi, suona, EFFETTI: Object.keys(EFFETTI), get contesto() { return c; }, get uscite() { return usc; }, get battuta() { return battuta; },
    get preferenze() { return pref; }, regola(p) { pref = { ...pref, ...p }; volumi(); },
    stanza(s) { if (s !== stanza) { stanza = s; volumi(); } }, quartiere(q) { if (GIRI[q]) quartiere = q; }, mare(v) { if (c) usc.mare.gain.setTargetAtTime(v * .34, c.currentTime, .6); } };
})();
