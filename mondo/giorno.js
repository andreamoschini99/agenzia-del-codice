// Il giorno e la notte. Data un'ora (da 0 a 24) dice dov'è il sole o la luna e di che colore sono luce, cielo, nuvole e ombre.
// Le ore segnate in ORE sono scelte a mano, fra l'una e l'altra i colori si mescolano. Alle 20:24 e alle 5:06 si danno il cambio sole e luna: lì la luce diretta è zero, e il salto non si vede.
const ORE = [ // ora, luce diretta, orizzonte lontano dal sole, orizzonte verso il sole, zenit, ombra dal basso, ombra dall'alto, bordo, nuvola in ombra, nuvola, nuvola verso il sole, disco, stelle, luci accese
  [0, [.40, .50, .82], [.030, .042, .095], [.034, .046, .10], [.007, .012, .040], [.085, .085, .14], [.15, .20, .42], [.02, .03, .05], [.016, .021, .045], [.045, .056, .11], [.16, .19, .32], [.42, .50, .78], 1.25, 1.2],
  [4.4, [.36, .45, .76], [.032, .044, .10], [.038, .05, .11], [.008, .013, .044], [.085, .085, .14], [.15, .20, .42], [.02, .03, .05], [.018, .023, .05], [.048, .06, .12], [.15, .18, .30], [.40, .48, .76], 1.2, 1.2],
  [5.1, [0, 0, 0], [.07, .085, .20], [.30, .17, .24], [.018, .03, .10], [.12, .11, .17], [.20, .25, .50], [.05, .03, .04], [.05, .05, .11], [.15, .12, .20], [.15, .12, .20], [0, 0, 0], .7, 1.1],
  [6.2, [1.45, .78, .52], [.26, .29, .52], [1.05, .52, .38], [.08, .14, .38], [.22, .19, .24], [.32, .40, .74], [.12, .06, .04], [.22, .19, .34], [.72, .48, .54], [1.35, .78, .56], [.9, .42, .24], .15, .8],
  [8, [1.75, 1.36, .92], [.46, .62, .90], [.92, .84, .74], [.13, .29, .68], [.26, .235, .22], [.33, .42, .68], [.08, .06, .04], [.46, .52, .68], [1.05, 1.04, 1.06], [1.35, 1.25, 1.10], [.55, .46, .32], 0, .12],
  [12.5, [1.72, 1.56, 1.30], [.44, .63, .93], [.52, .68, .93], [.10, .27, .70], [.27, .26, .24], [.33, .42, .67], [.03, .03, .03], [.55, .62, .76], [1.22, 1.24, 1.28], [1.35, 1.33, 1.28], [.34, .32, .26], 0, 0],
  [16, [1.95, 1.50, .98], [.45, .58, .84], [.86, .74, .62], [.11, .25, .62], [.27, .24, .22], [.33, .42, .70], [.08, .05, .03], [.45, .48, .62], [1.08, 1.00, .98], [1.38, 1.18, .95], [.60, .44, .28], 0, .08],
  [18.4, [2.30, 1.16, .56], [.21, .19, .42], [1.15, .46, .22], [.045, .07, .24], [.2375, .171, .19], [.323, .399, .76], [.16, .07, .03], [.17, .13, .30], [.62, .34, .46], [1.5, .72, .36], [1, .46, .2], 1, 1],
  [18.8, [2.30, 1.16, .56], [.21, .19, .42], [1.15, .46, .22], [.045, .07, .24], [.2375, .171, .19], [.323, .399, .76], [.16, .07, .03], [.17, .13, .30], [.62, .34, .46], [1.5, .72, .36], [1, .46, .2], 1, 1],
  [19.7, [1.15, .42, .22], [.12, .115, .29], [.86, .30, .20], [.026, .04, .16], [.17, .135, .18], [.24, .30, .62], [.10, .04, .03], [.09, .075, .19], [.36, .20, .32], [.95, .36, .26], [.75, .28, .12], 1.1, 1.1],
  [20.4, [0, 0, 0], [.060, .07, .17], [.34, .13, .17], [.014, .023, .09], [.12, .105, .16], [.18, .23, .48], [.05, .02, .03], [.04, .04, .095], [.12, .09, .17], [.12, .09, .17], [0, 0, 0], 1.2, 1.15],
  [21.6, [.40, .50, .82], [.032, .044, .10], [.05, .052, .11], [.008, .013, .044], [.085, .085, .14], [.15, .20, .42], [.02, .03, .05], [.018, .023, .05], [.048, .06, .12], [.16, .19, .32], [.42, .50, .78], 1.25, 1.2],
  [24, [.40, .50, .82], [.030, .042, .095], [.034, .046, .10], [.007, .012, .040], [.085, .085, .14], [.15, .20, .42], [.02, .03, .05], [.016, .021, .045], [.045, .056, .11], [.16, .19, .32], [.42, .50, .78], 1.25, 1.2]
];
const TRAMONTO = 18.5, ALBA = 5.1, SERA = 20.4; // il tramonto è la luce con cui comincia la storia
const eNotte = (ora) => ora >= SERA || ora < ALBA;
// Quante ore di gioco passano in un secondo: un giorno intero dura circa 17 minuti, e la notte corre di più
const passoOra = (ora) => (eNotte(ora) ? 1 / 32 : 1 / 50);
const oraScritta = (ora) => `${String(Math.floor(ora)).padStart(2, '0')}:${String(Math.floor((ora % 1) * 6) * 10).padStart(2, '0')}`;

function luceDelGiorno(ora) {
  const i = Math.max(1, ORE.findIndex((r) => r[0] >= ora)), a = ORE[i - 1], b = ORE[i], k = (ora - a[0]) / (b[0] - a[0]), v = (n) => (typeof a[n] === 'number' ? a[n] + (b[n] - a[n]) * k : a[n].map((q, j) => q + (b[n][j] - q) * k));
  const luna = eNotte(ora), verso = (az, alt) => [Math.sin(az) * Math.cos(alt), Math.sin(alt), Math.cos(az) * Math.cos(alt)], arco = (da, durata, max, e) => { const s = Math.sin(Math.PI * (luna && ora < da ? ora + 24 - da : ora - da) / durata); return rad(max) * Math.sign(s) * Math.abs(s) ** e; };
  const azSole = rad(-60.4 - (ora - TRAMONTO) * 12.5), azLuna = rad(62 - (ora < SERA ? ora + 24 - SERA : ora - SERA) * 14);
  const az = luna ? azLuna : azSole, alt = luna ? arco(SERA - .35, 9.4, 46, .8) : arco(5.35, 14.75, 62, .73);
  const sole = verso(az, Math.max(alt, rad(13))), astro = verso(az, alt), stelle = v(12), acceso = v(13), disco = v(11); // le ombre non si allungano all'infinito: la luce non scende sotto i 13 gradi
  return { ora, sole, astro, acceso, stelle, raggi: disco, forza: luna ? 0 : Math.min(1, disco[0]) * .55,
    g: new Float32Array([...sole, ...astro, ...verso(azSole, 0), ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap(v), stelle, acceso, luna ? 1 : 0]) };
}
