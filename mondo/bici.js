// La bicicletta: come è fatta, dove è parcheggiata, come si sale e si scende. Il movimento sta in muovi() di gioco3d.js.
// io.bici è vero mentre si pedala. La posizione da ferma si salva in salvati._bici.
function creaBici({ io, pezzi, libero, suona }) {
  const b = { x: -73, z: 4.5, dir: rad(90), giri: 0 }, ROSSO = '#c8402f', SCURO = '#2a2126', CROMO = '#c9d2dd';
  // Profilo della bici, visto di lato: [altezza, avanti]. La sella sta sopra lo zero.
  const DIETRO = [.35, -.44], AVANTI = [.35, .66], PEDALI = [.32, .18], SELLA = [.84, -.04], STERZO = [.86, .46], FORCELLA = [.66, .53], MANUBRIO = [1.07, .42];
  function disegna(lista, x, y, z, dir, giri, piega = 0) {
    const s = Math.sin(dir), c = Math.cos(dir), metti = (maglia, hex, la, su, av, sx, sy, sz, rx = 0, gira = 0, mat = MATERIA.metallo, brilla = 0) => { const l2 = la + su * piega; lista.push({ maglia, tinta: colore(hex), mat, brilla, m: M.oggetto(x + l2 * c + av * s, y + su, z - l2 * s + av * c, dir + gira, sx, sy, sz, rx) }); };
    const tubo = ([y1, z1], [y2, z2], r, hex, la = 0) => { const dy = y2 - y1, dz = z2 - z1, l = Math.hypot(dy, dz); metti(pezzi.arto, hex, la, (y1 + y2) / 2, (z1 + z2) / 2, r, l + r, r, Math.atan2(dz, dy)); };
    for (const [su, av] of [DIETRO, AVANTI]) { metti(pezzi.ruota, SCURO, 0, su, av, .35, .35, .35, Math.PI / 2, Math.PI / 2, MATERIA.legno); for (let i = 0; i < 4; i++) metti(pezzi.cubo, CROMO, 0, su, av, .012, .64, .012, giri + i * Math.PI / 4); metti(pezzi.pallina, CROMO, 0, su, av, .05, .04, .04); }
    tubo(PEDALI, SELLA, .028, ROSSO); tubo([.74, -.01], STERZO, .03, ROSSO); tubo(PEDALI, FORCELLA, .034, ROSSO); tubo(PEDALI, DIETRO, .022, ROSSO); tubo([.72, -.01], DIETRO, .02, ROSSO); tubo(STERZO, FORCELLA, .034, ROSSO);
    for (const q of [-1, 1]) tubo(FORCELLA, AVANTI, .018, CROMO, q * .06);
    tubo(STERZO, MANUBRIO, .022, CROMO); metti(pezzi.cubo, CROMO, 0, MANUBRIO[0], MANUBRIO[1], .52, .03, .03); for (const q of [-1, 1]) metti(pezzi.cubo, SCURO, q * .25, MANUBRIO[0], MANUBRIO[1] - .03, .13, .042, .05, 0, 0, MATERIA.legno);
    metti(pezzi.palla, SCURO, 0, SELLA[0] + .03, SELLA[1] - .03, .1, .045, .16, 0, 0, MATERIA.legno);
    const t = giri * .42; for (const q of [-1, 1]) { const k = t + (q > 0 ? 0 : Math.PI), p = [PEDALI[0] + Math.cos(k) * .15, PEDALI[1] + Math.sin(k) * .15]; tubo(PEDALI, p, .014, CROMO, q * .09); metti(pezzi.cubo, SCURO, q * .14, p[0], p[1], .1, .025, .09); }
    metti(pezzi.disco, CROMO, .06, PEDALI[0], PEDALI[1], .09, .02, .09, Math.PI / 2, Math.PI / 2);
    metti(pezzi.cubo, '#b98a5a', 0, .93, .72, .34, .22, .26, 0, 0, MATERIA.legno); metti(pezzi.cubo, '#6b4a35', 0, 1.045, .72, .36, .03, .28, 0, 0, MATERIA.legno); // il cestino
    metti(pezzi.pallina, '#ffe9a8', 0, .78, .62, .05, .05, .05, 0, 0, 0, 1.6); metti(pezzi.pallina, '#ff5a4a', 0, .62, -.3, .03, .03, .03, 0, 0, 0, .9);
  }
  // scende: la bici resta di fianco, se c'è posto
  function scendi() {
    if (!io.bici) return; io.bici = false; io.vel = Math.min(io.vel, 4); b.dir = io.dir; b.x = io.x; b.z = io.z;
    for (const [la, av] of [[.95, 0], [-.95, 0], [.95, -1], [-.95, -1], [0, -1.5], [0, 1.5]]) { const x = io.x + Math.cos(io.dir) * la + Math.sin(io.dir) * av, z = io.z - Math.sin(io.dir) * la + Math.cos(io.dir) * av; if (libero(x, z) && Math.abs(quota(x, z) - quota(io.x, io.z)) < .6) { b.x = x; b.z = z; break; } }
    salvati._bici = { x: b.x, z: b.z, dir: b.dir }; salva(); suona('clic');
  }
  function sali() { if (io.bici) return; io.bici = true; io.dir = vicina() ? b.dir : io.dir; suona('campanello'); }
  const vicina = () => !io.bici && Math.hypot(b.x - io.x, b.z - io.z) < 2.3;
  return { scendi, sali, vicina, posto: b, entra() { io.bici = false; Object.assign(b, { x: -73, z: 4.5, dir: rad(90) }, salvati._bici); },
    ferma(lista) { if (!io.bici && Math.hypot(b.x - io.x, b.z - io.z) < 90) disegna(lista, b.x, quota(b.x, b.z), b.z, b.dir, b.giri, .1); },
    guida(lista, piega) { disegna(lista, io.x, io.y, io.z, io.dir, b.giri, piega); }, avanza(m) { b.giri += m / .35; }, get pedali() { return b.giri * .42; } };
}
// Due segmenti che devono arrivare in un punto (gambe sui pedali, braccia sul manubrio): angolo del primo e del secondo, misurati dalla verticale in giù
function piegaArto(dy, dz, l1, l2, verso) {
  const d = limita(Math.hypot(dy, dz), Math.abs(l1 - l2) + .01, l1 + l2 - .01), a = Math.atan2(dz, -dy), p = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)), g = Math.PI - Math.acos((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2));
  return [a + verso * p, a + verso * p - verso * g];
}
