// Motore grafico in WebGL2, senza librerie esterne.
// Ogni fotogramma: ombre, poi la scena su un'immagine a luce estesa, poi occlusione (ombre morbide negli angoli), bagliore, raggi del sole e colori.
// I materiali (mattoni, pietra, asfalto, stoffa...) li calcola la scheda grafica: nessuna immagine da scaricare.

const rad = (g) => (g * Math.PI) / 180;
const limita = (v, a, b) => Math.min(b, Math.max(a, v));
const sfuma = (a, b, v) => { const t = limita((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------- Matrici 4x4 (per colonne) ----------
const M = {
  per(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
  prospettiva(fov, aspetto, n, f) {
    const t = 1 / Math.tan(fov / 2);
    return new Float32Array([t / aspetto, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
  },
  orto(l, n, f) { return new Float32Array([1 / l, 0, 0, 0, 0, 1 / l, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]); },
  guarda(e, c) {
    const z = norma([e[0] - c[0], e[1] - c[1], e[2] - c[2]]), x = norma(croce([0, 1, 0], z)), y = croce(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -punto(x, e), -punto(y, e), -punto(z, e), 1]);
  },
  // posizione, rotazione sull'asse verticale, scala, inclinazione in avanti
  oggetto(x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0) {
    const c = Math.cos(ry), s = Math.sin(ry), k = Math.cos(rx), h = Math.sin(rx);
    return new Float32Array([c * sx, 0, -s * sx, 0, s * h * sy, k * sy, c * h * sy, 0, s * k * sz, -h * sz, c * k * sz, 0, x, y, z, 1]);
  }
};
const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const croce = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norma = (v) => { const l = Math.hypot(...v) || 1; return v.map((n) => n / l); };
const tinte = new Map();
const colore = (hex) => { let c = tinte.get(hex); if (!c) tinte.set(hex, c = [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2)); return c; };

// Il materiale di una superficie. Gli stessi numeri sono usati negli shader qui sotto.
const MATERIA = { liscio: 0, intonaco: 1, mattoni: 2, pietra: 3, legno: 4, tegole: 5, metallo: 6, vetro: 7, foglie: 8, stoffa: 9, terreno: 10, pelle: 11, acqua: 12, ringhiera: 13, pannelli: 14 };

// ---------- Costruttore di forme ----------
// Ogni vertice: posizione (3), normale (3), colore (3), quanto brilla e materiale (2), coordinate sulla faccia (2)
// Il numero del materiale porta anche il palazzo: materiale + 16 × palazzo, più 1024 se sono macerie (vedi "case" in citta.js)
const VERTICE = [3, 3, 3, 2, 2];
class Forme {
  constructor(mat = 0) { this.v = []; this.mat = mat; this.casa = 0; }
  // poligono convesso, punti in ordine. nn: una normale per punto, per le superfici curve
  faccia(p, col, brilla = 0, uv = null, nn = null) {
    const n = nn ? null : norma(croce([p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]]));
    for (let i = 1; i < p.length - 1; i++) for (const k of [0, i, i + 1]) this.v.push(...p[k], ...(nn ? nn[k] : n), ...col, brilla, this.mat + this.casa * 16, ...(uv ? uv[k] : [0, 0]));
  }
  gira(x, z, a) { const c = Math.cos(a), s = Math.sin(a); return (lx, y, lz) => [x + lx * c + lz * s, y, z - lx * s + lz * c]; }
  // scatola appoggiata su y
  scatola(x, y, z, w, h, d, hex, { gira = 0, brilla = 0 } = {}) {
    const g = this.gira(x, z, gira), c = colore(hex), a = w / 2, b = d / 2, t = y + h;
    this.faccia([g(-a, y, b), g(a, y, b), g(a, t, b), g(-a, t, b)], c, brilla);
    this.faccia([g(a, y, -b), g(-a, y, -b), g(-a, t, -b), g(a, t, -b)], c, brilla);
    this.faccia([g(a, y, b), g(a, y, -b), g(a, t, -b), g(a, t, b)], c, brilla);
    this.faccia([g(-a, y, -b), g(-a, y, b), g(-a, t, b), g(-a, t, -b)], c, brilla);
    this.faccia([g(-a, t, b), g(a, t, b), g(a, t, -b), g(-a, t, -b)], c, brilla);
    this.faccia([g(-a, y, -b), g(a, y, -b), g(a, y, b), g(-a, y, b)], c, brilla);
  }
  // forma tornita: profilo [[altezza, raggio], ...] fatto girare attorno all'asse, con la superficie curva
  tornito(x, y, z, profilo, hex, { lati = 16, brilla = 0, schiaccia = 1 } = {}) {
    const c = colore(hex), m = profilo.length, nor = profilo.map((_, j) => { const a = profilo[Math.max(j - 1, 0)], b = profilo[Math.min(j + 1, m - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, -(b[1] - a[1]) / l]; });
    const p = (i, j) => { const a = (i / lati) * Math.PI * 2; return [x + Math.sin(a) * profilo[j][1], y + profilo[j][0], z + Math.cos(a) * profilo[j][1] * schiaccia]; };
    const n = (i, j) => { const a = (i / lati) * Math.PI * 2; return norma([Math.sin(a) * nor[j][0], nor[j][1], Math.cos(a) * nor[j][0] / schiaccia]); };
    for (let j = 0; j < m - 1; j++) for (let i = 0; i < lati; i++) this.faccia([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], c, brilla, null, [n(i, j), n(i + 1, j), n(i + 1, j + 1), n(i, j + 1)]);
  }
  // cilindro, o cono se r2 è piccolo. Dai 7 lati in su la superficie è curva
  tondo(x, y, z, r1, r2, h, hex, { lati = 14, brilla = 0 } = {}) {
    const c = colore(hex), p = (r, i, yy) => { const a = (i / lati) * Math.PI * 2; return [x + Math.sin(a) * r, yy, z + Math.cos(a) * r]; };
    const l = Math.hypot(h, r1 - r2), n = (i) => { const a = (i / lati) * Math.PI * 2; return [Math.sin(a) * h / l, (r1 - r2) / l, Math.cos(a) * h / l]; }, curva = (a, b) => (lati > 6 ? [n(a), n(b), n(b), n(a)] : null);
    const sopra = [];
    for (let i = 0; i < lati; i++) {
      if (r2 > 0.001) this.faccia([p(r1, i, y), p(r1, i + 1, y), p(r2, i + 1, y + h), p(r2, i, y + h)], c, brilla, null, curva(i, i + 1));
      else this.faccia([p(r1, i, y), p(r1, i + 1, y), [x, y + h, z]], c, brilla, null, lati > 6 ? [n(i), n(i + 1), n(i + .5)] : null);
      sopra.push(p(r2, i, y + h));
    }
    if (r2 > 0.001) this.faccia(sopra, c, brilla);
  }
  // ruga: quanto è irregolare (per le chiome degli alberi)
  sfera(x, y, z, r, hex, { lati = 14, anelli = 9, brilla = 0, schiaccia = 1, ruga = 0 } = {}) {
    const c = colore(hex), dir = (i, j) => { const a = (i / lati) * Math.PI * 2, b = (j / anelli) * Math.PI - Math.PI / 2; return [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)]; };
    const p = ([a, b, d]) => { const k = r * (1 + ruga * (Math.sin(a * 5 + x) + Math.sin(b * 6 + z) + Math.sin(d * 5 - x)) / 3); return [x + a * k, y + b * k * schiaccia, z + d * k]; }, n = ([a, b, d]) => norma([a, b / schiaccia, d]);
    for (let j = 0; j < anelli; j++) for (let i = 0; i < lati; i++) {
      const q = (j === 0 ? [[i, 0], [i + 1, 1], [i, 1]] : j === anelli - 1 ? [[i, j], [i + 1, j], [i, j + 1]] : [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]).map((k) => dir(...k));
      this.faccia(q.map(p), c, brilla, null, q.map(n));
    }
  }
  // tetto a due falde, colmo parallelo alla facciata
  tetto(x, y, z, w, h, d, hex, gira = 0) {
    const g = this.gira(x, z, gira), c = colore(hex), a = w / 2, b = d / 2, prima = this.mat; this.mat = MATERIA.tegole;
    this.faccia([g(-a, y, b), g(a, y, b), g(a, y + h, 0), g(-a, y + h, 0)], c);
    this.faccia([g(a, y, -b), g(-a, y, -b), g(-a, y + h, 0), g(a, y + h, 0)], c);
    this.mat = MATERIA.intonaco;
    this.faccia([g(a, y, b), g(a, y, -b), g(a, y + h, 0)], c);
    this.faccia([g(-a, y, -b), g(-a, y, b), g(-a, y + h, 0)], c);
    this.faccia([g(-a, y, -b), g(a, y, -b), g(a, y, b), g(-a, y, b)], c); this.mat = prima;
  }
}

// ---------- Shader ----------
const CIELO_GLSL = `
uniform vec3 uG[15]; // l'ora del giorno, da luceDelGiorno() in giorno.js
#define SOLE uG[0]
#define ASTRO uG[1]
#define LUCE uG[3]
#define DISCO uG[13]
#define STELLE uG[14].x
#define ACCESO uG[14].y
vec3 orizzonte(vec3 d){ float v=max(dot(normalize(vec3(d.x,.0001,d.z)),uG[2]),0.);
  return mix(uG[4],uG[5],v*v*.85+.08); }
vec3 volta(vec3 d){ return mix(orizzonte(d),uG[6],pow(min(max(d.y,0.)*1.5,1.),.6)); }
vec3 nebbia(vec3 c,vec3 v){ return mix(c,orizzonte(v),1.-exp(-pow(length(v)*.0052,1.7))); }`;
const RUMORE_GLSL = `
float caso(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float rum(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(caso(i),caso(i+vec2(1,0)),f.x),mix(caso(i+vec2(0,1)),caso(i+vec2(1,1)),f.x),f.y); }
float strati(vec2 p){ return rum(p)*.5+rum(p*2.03+7.1)*.3+rum(p*4.1+3.7)*.2; }`;
const ISOLA_GLSL = `
float sfu(float a,float b,float v){ float t=clamp((v-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
float bordo(vec2 p){ vec2 q=abs(p-vec2(5.,-3.))-vec2(81.,65.); return length(max(q,0.))+min(max(q.x,q.y),0.)-30.; }
float quota(vec2 p){ return 5.*sfu(-26.,-46.,p.y)+5.*(1.-sfu(26.,47.,length(p-vec2(90.,-64.)))); }`;
const LUCE_GLSL = `
uniform mediump sampler2DShadow uMappa; uniform vec4 uLuci[12];
vec3 lampioni(vec3 p,vec3 n){ vec3 l=vec3(0.); for(int i=0;i<12;i++){ vec3 d=uLuci[i].xyz-p; float k=length(d),f=max(1.-k/14.,0.); l+=vec3(2.3,1.3,.55)*ACCESO*uLuci[i].w*f*f*(max(dot(n,d/k),0.)*.8+.2); } return l; }
vec3 ambiente(vec3 n){ return mix(uG[7],uG[8],n.y*.5+.5)+uG[9]*max(dot(n,vec3(SOLE.x,0.,SOLE.z)),0.); }`;

// Ogni palazzo, in uCasa: x = fin dove è arrivata la luce che lo ricostruisce, y = base, z = cima, w = 1 se è in rovina
const CASE_GLSL = `
uniform vec4 uCasa[48];
vec2 pende(vec3 p,int i){ vec4 k=uCasa[i]; return vec2(cos(float(i)*2.4),sin(float(i)*2.4))*max(p.y-k.y-4.6,0.)*.05*k.w*(1.-clamp((k.x-k.y)/(k.z-k.y),0.,1.)); }`;

const SHADER = {
  base: [`layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aC; layout(location=3) in vec2 aB; layout(location=4) in vec2 aU;
    layout(location=5) in mat4 iM; layout(location=9) in vec4 iT; layout(location=10) in float iK;
    uniform mat4 uVP,uOmbra; uniform float uT; out vec3 vP,vN,vC,vL,vF; out vec2 vU; out float vB; out vec4 vO; flat out int vK,vI,vD; ${CASE_GLSL}
    void main(){ vec4 p=iM*vec4(aP,1.); vec3 s=vec3(dot(iM[0].xyz,iM[0].xyz),dot(iM[1].xyz,iM[1].xyz),dot(iM[2].xyz,iM[2].xyz));
      int kk=int((iK>.5?iK:aB.y)+.5); vK=kk%16; vI=(kk/16)%64; vD=kk/1024; vL=aP*sqrt(s); vF=aN; vU=aU; if(vI>0) p.xz+=pende(p.xyz,vI);
      if(vK==8) p.xz+=vec2(sin(uT*1.6+p.x*.35+p.y*.8),cos(uT*1.3+p.z*.4+p.y*.7))*.05;
      vP=p.xyz; vN=mat3(iM)*(aN/s); vC=aC*iT.rgb; vB=aB.x+iT.a; vO=uOmbra*p; gl_Position=uVP*p; }`,
    `in vec3 vP,vN,vC,vL,vF; in vec2 vU; in float vB; in vec4 vO; flat in int vK,vI,vD; out vec4 o; uniform vec4 uCasa[48];
    uniform vec3 uOcchio; uniform sampler2D uTerra,uClassi; uniform float uLato,uT; uniform vec4 uEroe; uniform vec3 uPiazze[5];
    ${CIELO_GLSL}${RUMORE_GLSL}${LUCE_GLSL}
    float ombra(float nl){ vec3 q=vO.xyz*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.) return 1.;
      float s=0.,b=.0005+.0014*(1.-nl); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) s+=texture(uMappa,vec3(q.xy+vec2(i,j)*1.35/float(textureSize(uMappa,0).x),q.z-b)); return s/9.; }
    // mattoni o lastre sfalsate: (distanza dalla fuga in metri, numero a caso del pezzo)
    vec2 corsi(vec2 u,vec2 m){ vec2 q=u/m; q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q); return vec2(min(min(f.x,1.-f.x)*m.x,min(f.y,1.-f.y)*m.y),caso(floor(q))); }
    // Fori e bordi rotti: invece di tenere o togliere tutto il punto, quanto ne resta coperto (d > 0 = pieno). Senza, da lontano sfarfallano
    float resta(float d){ return clamp(d/max(fwidth(d),1e-5)+.5,0.,1.); }
    void main(){ float copre=1.;
      if(uEroe.w>.5){ // dissolve ciò che sta fra la telecamera e il personaggio
        vec3 a=uEroe.xyz-uOcchio,q=vP-uOcchio; float t=dot(q,a)/dot(a,a),lato=length(q-a*clamp(t,0.,1.));
        float via=max(1.-smoothstep(1.6,2.6,lato),0.)*(1.-smoothstep(.85,1.,t)); via=max(via,1.-smoothstep(3.,5.,length(q)));
        if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<via*.93) discard; }
      vec3 n=normalize(vN),c=vC,v=vP-uOcchio; float dist=length(v); v/=dist; bool retro=dot(n,v)>.02; if(dot(n,v)>.25) n=-n;
      // palazzi in rovina: rotto = questo punto non è ancora stato ricostruito
      float B=vB,onda=0.; bool rotto=false; vec4 casa=uCasa[vI];
      if(vI>0){ float fr=casa.x; if(casa.x>casa.y-3.) fr+=(rum(vec2(vP.x+vP.z,vP.y)*1.7)-.5)*1.1; rotto=casa.w>.5&&vP.y>fr; if(casa.x>casa.y-3.&&casa.x<casa.z+9.) onda=1.-smoothstep(0.,.75,abs(vP.y-fr)); if(vD>0&&!rotto) discard;
        if(rotto&&vD==0){ B=0.; vec3 a=(vP-n*.04)*vec3(1.7,2.6,1.7),b=floor(a); float fine=max(length(dFdx(vP)),length(dFdy(vP))); b=mix(b,a-.5,smoothstep(.05,.14,fine)); /* da vicino mattoni interi, da lontano un profilo morbido */
          float giu=min(max(strati((b.xz+b.y*.23)*.17+float(vI)*5.3)-.43,0.)*24.,(casa.z-casa.y)*.34); copre=resta(min(casa.z-giu,casa.z+1.1)-vP.y); if(copre<.1) discard; } }
      // coordinate in metri sulla superficie
      vec3 nl0=normalize(vF); vec3 ta=abs(nl0.y)>.98?vec3(1,0,0):normalize(vec3(nl0.z,0.,-nl0.x)),bi=abs(nl0.y)>.98?vec3(0,0,1):cross(nl0,ta); vec2 u=vec2(dot(vL,ta),dot(vL,bi));
      float px=max(length(dFdx(u)),length(dFdy(u))),vicino=1.-smoothstep(.02,.10,px),H=0.,L=0.,avvolge=0.,riflette=0.,luceOmbra=1.; vec3 proprio=vec3(0.);
      if(vK==1){ float s=strati(u*.7),g=rum(u*23.); c*=.86+.24*s; c*=1.+(g-.5)*.10*vicino; H=(g*.004+s*.01)*vicino; }
      else if(vK==2){ vec2 m=corsi(u,vec2(.50,.17)); float f=smoothstep(.004,.016+px,m.x); c*=mix(1.,.76+.46*m.y,vicino)*(.9+.2*strati(u*.5)); c=mix(c,mix(c*.35+vec3(.16,.14,.13),c,f),vicino); H=f*.014*vicino+rum(u*40.)*.002*vicino; }
      else if(vK==3){ vec2 m=corsi(u,vec2(1.1,.46)); float f=smoothstep(.005,.02+px,m.x); c*=mix(1.,.82+.32*m.y,vicino)*(.88+.22*strati(u*2.)); c*=mix(1.,mix(.55,1.,f),vicino); H=f*.016*vicino+strati(u*9.)*.006*vicino; }
      else if(vK==4){ float a=floor(u.y/.19),f=fract(u.y/.19); float g=rum(vec2(u.x*1.6+a*17.,u.y*34.)); c*=(.78+.34*caso(vec2(a,3.)))*(.84+.3*g); f=smoothstep(.0,.06,min(f,1.-f)); c*=mix(1.,mix(.55,1.,f),vicino); H=(f*.008+g*.002)*vicino; L=.12; }
      else if(vK==5){ vec2 q=u/vec2(.34,.42); float r=floor(q.y); q.x+=.5*mod(r,2.); vec2 f=fract(q); float k=caso(vec2(floor(q.x),r)); float arco=sqrt(max(0.,1.-pow(f.x*2.-1.,2.))); c*=mix(1.,(.74+.42*k)*(.62+.45*arco)*mix(1.,.62,smoothstep(.82,1.,f.y)),1.-smoothstep(.05,.16,px)); H=(arco*.05-f.y*.03)*vicino; }
      else if(vK==6){ float g=rum(vec2(u.x*3.,u.y*60.)); c*=.94+.1*g*vicino; L=.55; riflette=.16; }
      else if(vK==7){ // finestra: telaio, traversi, tende, luce dentro
        int nv=int(floor(vU.x*.5)); vec2 q=vec2(vU.x-2.*float(nv),vU.y); if(rotto){ c=vec3(.035,.042,.06); if(nv==5) B=.34*step(.45,rum(vec2(uT*5.,float(vI))))*step(.3,fract(uT*.13+float(vI)*.37)); if(B>.01) c=vec3(.75,.42,.16); } float w=max(length(dFdx(q)),length(dFdy(q)))+.002; vec2 b=.5-abs(q-.5); float telaio=1.-smoothstep(.055,.055+w,b.x)*smoothstep(.045,.045+w,b.y);
        telaio=max(telaio,max(1.-smoothstep(.018,.018+w,abs(q.x-.5)),1.-smoothstep(.014,.014+w,abs(q.y-.66))));
        vec2 d=vec2(dot(v,ta),dot(v,bi))/max(-dot(v,n),.3); vec2 i=q+d*.16; float tende=smoothstep(.30,.36,abs(i.x-.5)+.03*sin(i.y*9.+vP.x*3.));
        float pieghe=.75+.25*sin(i.x*70.); vec3 dentro=B>.01?c*(.55+.9*smoothstep(.1,.95,i.y)):c*(.35+.35*i.y); dentro=mix(dentro,dentro*vec3(1.15,.82,.66)*pieghe,tende*.75);
        dentro*=mix(.45,1.,smoothstep(0.,.10,1.-q.y))*mix(.7,1.,smoothstep(0.,.08,b.x)); proprio=B>.01?dentro*(.62+B*1.2)*(1.-telaio)*ACCESO:vec3(0.); float giorno=1.-min(ACCESO,1.);
        c=mix(dentro*mix(1.,.45,giorno),vec3(.70,.64,.56),telaio); L=mix(.95,.05,telaio); riflette=mix(B>.01?.18+.4*giorno:.5,0.,telaio);
        if(rotto){ c=mix(c,c*vec3(.45,.46,.5),telaio); L*=.3; riflette*=.35; // sbarrata con le assi, rotta, oppure solo sporca
          if(nv%4==0){ for(int i=0;i<3;i++){ float y=q.y-.22-float(i)*.28+(q.x-.5)*(i==1?.28:-.16); if(abs(y)<.085){ c=vec3(.21,.145,.09)*(.6+.6*rum(vec2(q.x*3.+float(i)*7.,q.y*40.)))*smoothstep(.085,.06,abs(y)); proprio=vec3(0.); L=riflette=0.; } } }
          else if(nv%4<3){ vec2 e=q-vec2(.5+.12*sin(float(nv)*3.),.52); float an=atan(e.y,e.x),rr=length(e)*(1.+.42*sin(an*5.+float(nv))+.25*sin(an*11.)); float buco=1.-smoothstep(.25,.25+w*1.5,rr); c=mix(c,vec3(.006),buco); c+=vec3(.16,.19,.24)*(1.-smoothstep(.0,.018+w,abs(rr-.27))); L*=1.-buco; riflette*=1.-buco; proprio*=1.-buco; } } }
      else if(vK==8){ vec3 an3=abs(nl0); vec2 q=(an3.y>max(an3.x,an3.z)?vL.xz:an3.x>an3.z?vL.zy:vL.xy)*3.4; float g=rum(q*2.),k=rum(q*4.7+9.); vec2 fo=q*1.6,fi=floor(fo); float vic=9.,tf=0.; if(dist<45.) for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 e=vec2(i,j),w=e+vec2(caso(fi+e),caso(fi+e+17.))-fract(fo); float an=caso(fi+e+5.)*6.28; w=vec2(w.x*cos(an)+w.y*sin(an),(w.y*cos(an)-w.x*sin(an))*1.9); float l=dot(w,w); if(l<vic){ vic=l; tf=caso(fi+e+3.); } }
        float fog=1.-smoothstep(.02,.07,px); c*=mix(1.,(.62+.7*tf)*(1.18-.62*smoothstep(.1,.9,vic)),fog); if(dist<90.&&-dot(n,v)<.46) copre=min(copre,mix(1.,resta(.30-dot(n,v)*.95-g*.6-k*.4),1.-smoothstep(45.,90.,dist)));
        c*=(.62+.62*g)*(.8+.4*k)*(.78+.3*(n.y*.5+.5)); c.r*=1.+.25*k; H=(g*.05-min(vic,1.)*.045)*(1.-smoothstep(.02,.10,px)); avvolge=.45; }
      else if(vK==9){ float g=rum(u*90.)*.5+rum(u*vec2(14.,5.))*.5; c*=.88+.24*g*(1.-smoothstep(.004,.03,px))+.12*smoothstep(.004,.03,px); c*=.80; avvolge=.2; proprio+=c*.08*pow(1.-max(-dot(n,v),0.),3.); }
      else if(vK==10){
        vec2 p=vP.xz; vec3 m=texture(uClassi,p/uLato+.5).rgb,t=pow(texture(uTerra,p/uLato+.5).rgb,vec3(2.2)); float s=clamp(px*2.5,.1,.5);
        #define SOGLIA(x) smoothstep(.5-s,.5+s,x)
        float bia=SOGLIA(min(m.r,min(m.g,m.b))),asf=SOGLIA(m.r-max(m.g,m.b)),las=SOGLIA(m.g-max(m.r,m.b)),sab=SOGLIA(m.b-max(m.r,m.g)),pit=SOGLIA(min(m.r,m.g)-m.b),erb=1.-smoothstep(.25,.5,max(m.r,max(m.g,m.b)));
        float tot=bia+asf+las+sab+pit+erb+.0001; float grana=rum(p*38.),largo=strati(p*.11),medio=strati(p*1.3); vec3 r=vec3(0.); float poz=0.;
        if(asf+bia>.01){ poz=smoothstep(.665,.69,strati(p*.21+4.)+.03*medio)*asf*(1.-n.y<.02?1.:0.); float crepa=(1.-smoothstep(.0,.004+px*.4,abs(strati(p*.55)-.5)*.6))*smoothstep(.62,.72,rum(p*.23+9.))*.8; vec3 a=vec3(.062,.066,.092)*(.72+.5*medio+.35*largo)*(1.+(grana-.5)*.55*vicino)*(1.-.45*crepa*vicino); r+=a*asf+vec3(.72,.64,.47)*(.75+.3*medio)*(1.-.25*step(.8,grana)*vicino)*bia; H+=(grana*.006*(1.-poz)-.004*crepa+bia*.012)*vicino; }
        if(las>.01){ vec2 g=corsi(p,vec2(1.2,.6)); for(int i=0;i<5;i++){ vec2 d=p-uPiazze[i].xy; float k=length(d); if(k<uPiazze[i].z){ float an=.62,anello=floor(k/an),n1=max(6.,floor(anello*6.2)),a=mod(atan(d.y,d.x)/6.2831853*n1+caso(vec2(anello,1.)),n1); vec2 f=fract(vec2(a,k/an)); g=vec2(min(min(f.x,1.-f.x)*6.28318*max(k,.3)/n1,min(f.y,1.-f.y)*an),caso(vec2(floor(a),anello))); } }
          float lon=1.-smoothstep(.04,.2,px),f=smoothstep(.008,.026+px,g.x); r+=t*(.80+.16*medio+.14*largo)*mix(1.,.80+.36*g.y,lon)*mix(1.,mix(.50,1.,f),lon)*(1.+(grana-.5)*.14*vicino)*las; H+=las*(f*.018+grana*.002)*vicino; L+=las*.14; }
        if(sab>.01){ float o2=sin(p.x*5.+strati(p*.8)*9.+p.y*2.)*.5+.5; r+=vec3(.66,.49,.28)*(.80+.18*medio+.16*largo)*(1.+(grana-.5)*.22*vicino)*sab; H+=sab*(o2*.018+grana*.003)*vicino; }
        if(pit>.01) r+=t*(.84+.2*medio)*(1.+(grana-.5)*.16*vicino)*pit;
        if(erb>.01){ float fili=rum(p*27.)*.6+rum(p.yx*vec2(61.,44.))*.4; r+=mix(vec3(.075,.185,.055),vec3(.15,.25,.065),largo)*(.55+.55*medio)*(.72+.6*mix(.5,fili,vicino))*erb; H+=erb*fili*.02*vicino; }
        c=r/tot; if(poz>.0){ c*=mix(1.,.5,poz); L=mix(L,1.,poz); riflette=poz*.55; H*=1.-poz; } }
      else if(vK==11){ avvolge=.4; c*=1.02; proprio+=c*vec3(.22,.08,.05)*pow(1.-max(-dot(n,v),0.),2.); }
      else if(vK==12){ vec2 p=vP.xz; n=normalize(vec3((cos(p.x*1.1+uT)+cos(p.x*.7-p.y*1.9+uT*1.4)*.6)*.05,1.,(cos(p.y*1.3-uT*.9)+cos(p.y*.8+p.x*1.7+uT*1.2)*.6)*.05)); float k=pow(1.-abs(strati(p*.9+uT*.12)-.5)*2.,34.); c=c*.6+vec3(.16,.30,.30)*k; L=1.; riflette=.55; }
      else if(vK==13){ float b=abs(fract(vU.x/.13)-.5)*.13; float w=fwidth(vU.x); if(vU.y<.9&&vU.y>.08) copre=mix(clamp((.018-b)/max(w,1e-4)+.5,0.,1.),.36,smoothstep(.03,.09,w)); L=.5; }
      else if(vK==14){ vec2 f=abs(fract(u/vec2(1.5,1.5))-.5); c*=mix(1.,mix(.72,1.,smoothstep(.0,.02+px,(.5-max(f.x,f.y))*1.5)),vicino); L=.6; riflette=.22; }
      if(rotto&&vK!=7){ if(vK==14&&abs(n.y)<.9) u=vec2(vP.x+vP.z,vP.y); /* le torri sono tonde: macchie senza righe */ float lu=dot(c,vec3(.3,.59,.11)),id=float(vI)*3.7;
        if(vK==8){ copre=min(copre,resta(.60-rum(vL.xz*5.+vL.y*4.))); c=vec3(.17,.105,.05)*(.45+lu*5.); }
        else if(vK==9){ copre=min(copre,resta(.60-strati(u*2.1+id))); c=mix(c,vec3(lu),.6)*.5; }
        else if(vK==6) c=mix(c*.55,vec3(.20,.085,.04)*(.6+.6*rum(u*9.)),smoothstep(.36,.6,strati(u*1.7+id)));
        else if(vD==0){
          float cola=rum(vec2(u.x*2.3,u.y*.22)+id),mac=strati(u*.33+id),cre=abs(strati(u*.42+id+11.)-.5); vec2 bl=floor(u/vec2(.34,.42));
          if(vK==5) copre=min(copre,resta(.57-strati(bl*.21+id)));
          c=mix(c,vec3(lu)*vec3(.86,.86,.90),.62)*(.34+.46*cola);
          if(vK==1||vK==14){ float via=smoothstep(.535,.55,mac+.05*rum(u*7.)); vec2 m=corsi(u,vec2(.5,.17)); vec3 sotto=vK==1?vec3(.20,.085,.06)*(.55+.6*m.y)*mix(.4,1.,smoothstep(.004,.02+px,m.x)):vec3(.035,.04,.05); c=mix(c,sotto,via); H-=via*.02*vicino; L*=1.-via; riflette*=.25*(1.-via); }
          else if(vK==2||vK==3){ vec2 m=corsi(u,vK==2?vec2(.5,.17):vec2(1.1,.46)); c=mix(c,vec3(.02,.018,.02),step(.955-.2*smoothstep(.52,.66,mac),m.y)*vicino); }
          c*=mix(1.,.16,(1.-smoothstep(.004,.013+px*.5,cre))*smoothstep(.42,.56,strati(u*.16+id+3.)));
          c=mix(c,vec3(.045,.075,.03)*(.6+.8*rum(u*13.)),smoothstep(.50,.66,strati(u*.55+id+9.))*(1.-smoothstep(1.,7.,vP.y-casa.y))*.85); L*=.3; }
        if(retro) c*=.12; }
      proprio+=vec3(3.4,1.9,.55)*onda*onda;
      #if LIVELLO>0
      if(H!=0.||vK>0){ vec3 dx=dFdx(vP),dy=dFdy(vP); float hx=dFdx(H),hy=dFdy(H); vec3 r1=cross(dy,n),r2=cross(n,dx); float det=dot(dx,r1); vec3 g=sign(det)*(hx*r1+hy*r2); float lg=length(g)/max(abs(det),1e-9); if(lg<3.&&abs(det)>1e-12) n=normalize(abs(det)*n-g); }
      #endif
      float nl=dot(n,SOLE),om=ombra(max(nl,0.)),di=max((nl+avvolge)/(1.+avvolge),0.);
      vec3 l=LUCE*di*om+ambiente(n)+lampioni(vP,n);
      vec3 r=c*l+c*(vK==7?0.:B)*mix(.9,2.4,min(ACCESO,1.))+proprio;
      if(L>0.){ vec3 h=normalize(SOLE-v); r+=LUCE*1.06*pow(max(dot(n,h),0.),mix(10.,160.,L))*L*om*(vK==7?3.:.55); }
      if(riflette>0.){ vec3 s=reflect(v,n); s.y=abs(s.y); float f=pow(1.-max(-dot(v,n),0.),3.); r=mix(r,volta(s)*1.25,riflette*(.25+.75*f)); r+=lampioni(vP+s*3.,s)*riflette*.18; }
      if(copre<.1) discard; o=vec4(nebbia(r,vP-uOcchio),copre); }`],
  ombra: [`layout(location=0) in vec3 aP; layout(location=3) in vec2 aB; layout(location=5) in mat4 iM; layout(location=10) in float iK; uniform mat4 uVP; ${CASE_GLSL}
    void main(){ vec4 p=iM*vec4(aP,1.); int k=int(aB.y+.5),i=(k/16)%64; if(i>0&&iK<.5){ p.xz+=pende(p.xyz,i); vec4 c=uCasa[i]; if(k>=1024?c.w<.5||c.x>p.y:c.w>.5&&p.y>c.z+1.1&&c.x<p.y) p.y=-60.; } gl_Position=uVP*p; }`, `void main(){}`],
  // ciuffi d'erba attorno al personaggio: nessun dato da caricare, la posizione si calcola dal numero del ciuffo
  erba: [`uniform mat4 uVP,uOmbra; uniform vec2 uC; uniform vec3 uEroe; uniform float uT,uLato,uPasso,uRaggio; uniform int uN; uniform sampler2D uClassi; out vec3 vC,vP;
    ${CIELO_GLSL}${RUMORE_GLSL}${ISOLA_GLSL}${LUCE_GLSL}
    void main(){ vec2 k=floor(uC/uPasso)+vec2(gl_InstanceID%uN-uN/2,gl_InstanceID/uN-uN/2); vec2 b=(k+vec2(caso(k),caso(k+31.7)))*uPasso; float d=distance(b,uC);
      vec3 m=textureLod(uClassi,b/uLato+.5,0.).rgb; float s=(1.-smoothstep(.55,1.,d/uRaggio))*step(max(m.r,max(m.g,m.b)),.1)*step(bordo(b),-7.);
      gl_Position=vec4(2.,2.,2.,1.); vC=vP=vec3(0.); if(s<.02) return;
      int f=gl_VertexID/3,q=gl_VertexID%3; float z=float(f),a=caso(k+z*3.1)*6.283,largo=strati(b*.11); vec2 t=vec2(cos(a),sin(a)); b+=t.yx*.11*caso(k+z*1.7);
      float h=(.09+.16*caso(k-z*5.3))*(.6+.8*largo)*s; vec3 p=vec3(b.x,quota(b)-.03,b.y); bool fiore=f==0&&caso(k+77.)>.955;
      if(q<2) p.xz+=t*(q==0?-.028:.028); else { p.y+=fiore?h+.1:h; vec2 ve=vec2(sin(uT*1.7+b.x*.45+b.y*.2),cos(uT*1.2+b.y*.4))*.07+t.yx*.07; vec2 e=b-uEroe.xz; float v=(1.-smoothstep(.2,.85,length(e)))*step(abs(uEroe.y-p.y),1.); p.xz+=ve*h*4.+e/max(length(e),.1)*v*.25; p.y-=v*h*.5; }
      vec4 o4=uOmbra*vec4(p,1.); vec3 o3=o4.xyz*.5+.5; float om=o3.x>0.&&o3.x<1.&&o3.y>0.&&o3.y<1.?texture(uMappa,vec3(o3.xy,o3.z-.0015)):1.;
      vec3 c=mix(vec3(.075,.185,.055),vec3(.15,.25,.065),largo)*(q<2?.6:1.55)*(.8+.4*caso(k+z)); if(fiore&&q==2) c=caso(k+5.)>.5?vec3(1.,.75,.25):caso(k+6.)>.5?vec3(1.,.5,.6):vec3(.95,.92,.85);
      vC=c*(LUCE*.66*om+ambiente(vec3(0.,1.,0.))+lampioni(p,vec3(0.,1.,0.))); vP=p; gl_Position=uVP*vec4(p,1.); }`,
    `in vec3 vC,vP; out vec4 o; uniform vec3 uOcchio; ${CIELO_GLSL} void main(){ o=vec4(nebbia(vC,vP-uOcchio),1.); }`],
  cielo: [`out vec2 vQ; void main(){ vQ=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(vQ,1.,1.); }`,
    `in vec2 vQ; out vec4 o; uniform vec3 uX,uY,uZ; uniform float uT; ${CIELO_GLSL}${RUMORE_GLSL}
    float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); }
    float nubi(vec2 p){ float s=0.,a=.5; for(int i=0;i<OTTAVE;i++){ s+=a*rum(p); p=p*2.07+vec2(3.1,1.7); a*=.5; } return s; }
    void main(){ vec3 d=normalize(uZ+vQ.x*uX+vQ.y*uY); float a=max(d.y,0.),s=max(dot(d,ASTRO),0.); vec3 c=volta(d); float luna=uG[14].z;
      if(luna>.5){ float q=smoothstep(.99925,.99945,s); c=mix(c,vec3(1.5,1.55,1.7)*(.62+.5*rum(d.xy*90.+d.z*60.)),q*min(DISCO.r*2.6,1.)); c+=DISCO*(pow(s,900.)*.30+pow(s,60.)*.10)*(1.-q); }
      else c+=DISCO*(pow(s,1400.)*14.+pow(s,60.)*.5+pow(s,9.)*.30);
      vec3 g=floor(d*150.); float z=h(g); if(z>.992&&a>.12){ vec3 e=normalize(g+.3+.4*vec3(h(g+1.),h(g+2.),h(g+3.))); c+=vec3(.8,.85,1.)*exp(-dot(d-e,d-e)*9e5)*(.6+(z-.992)*240.)*(.75+.25*sin(uT*2.+z*9e3))*smoothstep(.12,.5,a)*(1.-pow(s,luna>.5?40.:2.))*STELLE; }
      if(d.y>.015){ vec2 p=d.xz/(d.y+.16)*1.15+vec2(uT*.006,uT*.003); float n=nubi(p),m=smoothstep(.50,.74,n)*smoothstep(.015,.14,d.y); float lu=clamp((n-nubi(p+ASTRO.xz*.22))*3.2+.5,0.,1.);
        vec3 nu=mix(uG[10],mix(uG[11],uG[12],pow(s,2.)*.8+.2),lu); c=mix(c,nu+DISCO*1.45*pow(s,24.)*(1.-m),m*.86); }
      o=vec4(c,1.); }`],
  mare: [`layout(location=0) in vec3 aP; uniform mat4 uVP; out vec3 vP; void main(){ vP=aP; gl_Position=uVP*vec4(aP,1.); }`,
    `in vec3 vP; out vec4 o; uniform vec3 uOcchio; uniform float uT; ${CIELO_GLSL}${RUMORE_GLSL}${ISOLA_GLSL}
    void main(){ vec3 v=vP-uOcchio; float k=length(v); v/=k; vec2 p=vP.xz; float q=exp(-k*.006),q2=exp(-k*.03);
      vec2 w=vec2(cos(p.x*.35+uT*.9)+cos(p.x*.8-p.y*.6+uT*1.3)*.7+cos(p.y*1.9+p.x*.7+uT*1.9)*.4, cos(p.y*.42-uT*.8)+cos(p.y*.9+p.x*.5+uT*1.1)*.7+cos(p.x*2.1-p.y*.8-uT*1.7)*.4)*.07*q;
      w+=(vec2(rum(p*2.3+uT*.7),rum(p*2.3+40.-uT*.6))-.5)*.22*q2;
      vec3 n=normalize(vec3(w.x,1.,w.y)),r=reflect(v,n); r.y=abs(r.y); float f=pow(1.-max(dot(-v,n),0.),4.),b=bordo(p);
      vec3 fondo=mix(vec3(.05,.24,.27),vec3(.015,.065,.14),smoothstep(1.,16.,b))*mix(.22,1.35,clamp(dot(uG[8]+LUCE*.4,vec3(.4)),0.,1.)); vec3 c=mix(fondo,volta(r),.22+.72*f);
      c+=DISCO*3.2*pow(max(dot(r,ASTRO),0.),160.)+DISCO*.7*pow(max(dot(r,ASTRO),0.),14.);
      float onda=sin(b*1.5-uT*1.1+strati(p*.3)*5.),sch=smoothstep(.45,1.,onda)*(1.-smoothstep(3.,11.,b))+(1.-smoothstep(1.9,3.1,b+.5*sin(uT*.9+p.x*.2))); c=mix(c,min((uG[8]+LUCE*.34)*.86+.02,vec3(1.1)),clamp(sch*smoothstep(.30,.62,strati(p*1.7+uT*.12)),0.,1.)*.75);
      c=mix(c,orizzonte(v),1.-exp(-pow(k*.0026,1.7))); o=vec4(c,1.); }`],
  scritte: [`layout(location=0) in vec3 aP; layout(location=1) in vec2 aU; layout(location=2) in float aI; uniform mat4 uVP; uniform vec4 uCasa[48]; out vec2 vU; out vec3 vP; out float vR; void main(){ vU=aU; vP=aP; vec4 k=uCasa[int(aI+.5)]; vR=k.w*step(k.x,aP.y); gl_Position=uVP*vec4(aP,1.); }`,
    `in vec2 vU; in vec3 vP; in float vR; out vec4 o; uniform sampler2D uF; uniform vec3 uOcchio; ${CIELO_GLSL}${RUMORE_GLSL}
    void main(){ vec4 t=texture(uF,vU); if(t.a<.4) discard; vec3 c=pow(t.rgb,vec3(2.2))*mix(.8,1.15,clamp(dot(uG[8]+LUCE,vec3(.5)),0.,1.)); c=mix(c,mix(vec3(dot(c,vec3(.33))),c,.45)*(.22+.5*strati(vP.xy*2.+vP.zz*2.)),vR); o=vec4(nebbia(c,vP-uOcchio),1.); }`],
  // aloni e lucciole (le lucciole sono i punti piccoli, e si muovono)
  aloni: [`layout(location=0) in vec3 aP; layout(location=1) in vec4 aC; layout(location=2) in float aI; uniform mat4 uVP; uniform float uH,uT; uniform vec2 uAcceso; uniform vec4 uCasa[48]; out vec3 vC;
    void main(){ vec3 p=aP; float k=1.; if(aC.a<.3){ float a=aP.x*7.+aP.z*3.; p+=vec3(sin(uT*.5+a),sin(uT*.8+a*2.)*.4,cos(uT*.4+a))*1.1; k=(.35+.65*max(0.,sin(uT*1.4+a*5.)))*uAcceso.y; } else k=uAcceso.x;
      gl_Position=uVP*vec4(p,1.); gl_PointSize=min(aC.a*uH/gl_Position.w,400.); vC=aC.rgb*k*exp(-gl_Position.w*.008); vec4 q=uCasa[int(aI+.5)]; if(q.w>.5&&q.x<aP.y) gl_Position=vec4(2.,2.,2.,1.); }`,
    `in vec3 vC; out vec4 o; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(1.-d,0.); o=vec4(vC*a*a*a*.8,1.); }`],
  raggi: [`layout(location=0) in vec3 aP; uniform mat4 uVP,uM; out float vA; out vec3 vP; void main(){ vA=aP.y; vec4 p=uM*vec4(aP,1.); vP=p.xyz; gl_Position=uVP*p; }`,
    `in float vA; in vec3 vP; out vec4 o; uniform vec4 uC; void main(){ float a=pow(max(1.-vA,0.),1.6)*uC.a; o=vec4(uC.rgb*a*.40,1.); }`],
  // ---------- dopo la scena ----------
  occlusione: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uZ; uniform vec2 uK;
    // si legge sempre un punto intero dell'immagine, e la posizione si calcola dal suo centro: a metà fra due punti l'arrotondamento disegna strisce
    vec3 punto(ivec2 q){ ivec2 m=textureSize(uZ,0); q=clamp(q,ivec2(0),m-1); float z=2.*.2*700./(700.2-(texelFetch(uZ,q,0).r*2.-1.)*699.8); return vec3(((vec2(q)+.5)/vec2(m)*2.-1.)*uK*z,-z); }
    void main(){ vec2 m=vec2(textureSize(uZ,0)); ivec2 Q=ivec2(vQ*m-.4); vec3 p=punto(Q); if(-p.z>90.){ o=vec4(1.); return; }
      vec3 a=punto(Q+ivec2(1,0))-p,b=p-punto(Q-ivec2(1,0)),c=punto(Q+ivec2(0,1))-p,d=p-punto(Q-ivec2(0,1)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
      ivec2 ce=ivec2(gl_FragCoord.xy)%4; float g=float((ce.x*5+ce.y*11+ce.x*ce.y*3)%16)/16.*6.2832,s=0.; vec2 r=min(1.1/uK/-p.z*.5,vec2(.14));
      for(int i=0;i<CAMPIONI;i++){ float k=(float(i)+.5)/float(CAMPIONI),t=g+float(i)*2.39996; vec2 w=vQ+vec2(cos(t),sin(t))*r*k; if(w.x<0.||w.x>1.||w.y<0.||w.y>1.) continue; vec3 q=punto(ivec2(w*m))-p; float l=dot(q,q); s+=max(dot(q,n)-.012+p.z*.0012,0.)/(l+.02)*(1.-smoothstep(1.,2.2,l)); }
      o=vec4(mix(max(1.-s*.62/float(CAMPIONI)*2.,0.),1.,smoothstep(50.,90.,-p.z))); }`],
  sfoca: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uS; void main(){ vec2 e=1./vec2(textureSize(uS,0)); float s=0.; for(int i=0;i<4;i++)for(int j=0;j<4;j++) s+=texture(uS,vQ+(vec2(i,j)-1.5)*e).r; o=vec4(s/16.); }`],
  riduci: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uS; uniform float uSoglia; void main(){ vec2 e=.5/vec2(textureSize(uS,0))*2.; vec3 c=texture(uS,vQ).rgb*4.; for(int i=0;i<4;i++) c+=texture(uS,vQ+vec2(i%2*2-1,i/2*2-1)*e).rgb; c=min(c/8.,vec3(12.)); float l=max(c.r,max(c.g,c.b)); o=vec4(c*(uSoglia>0.?smoothstep(uSoglia*.7,uSoglia*1.7,l):1.),1.); }`],
  allarga: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uS; void main(){ vec2 e=1./vec2(textureSize(uS,0)); vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 d=vec2(i%2*2-1,i/2*2-1); c+=texture(uS,vQ+d*e*.5).rgb*2.+texture(uS,vQ+(i<2?vec2(d.x,0.):vec2(0.,d.x))*e).rgb; } o=vec4(c/12.,1.); }`],
  sole: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uZ; uniform vec2 uSole; void main(){ vec2 d=(uSole-vQ)/28.,q=vQ+d*fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584)))); float s=0.,k=1.; for(int i=0;i<28;i++){ s+=step(.99999,texture(uZ,q).r)*k; k*=.95; q+=d; } vec2 l=(uSole-vQ)*vec2(1.4,1.); o=vec4(s/28.*exp(-dot(l,l)*2.2)); }`],
  finale: ['@', `in vec2 vQ; out vec4 o; uniform sampler2D uS,uA,uB,uR; uniform vec4 uF; uniform vec3 uRaggi;
    vec3 tono(vec3 c){ c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
    void main(){ vec3 c=texture(uS,vQ).rgb; if(uF.x>0.){ float a=texture(uA,vQ).r; c*=mix(vec3(.30,.24,.40),vec3(1.),a); }
      if(uF.y>0.) c+=texture(uB,vQ).rgb*uF.y; if(uF.z>0.) c+=uRaggi*texture(uR,vQ).r*uF.z;
      c=tono(c*1.06); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.14); c=mix(c,mix(vec3(l),c,.42)*vec3(.80,.87,1.02)*.88,uF.w); /* uF.w: quanto è spenta la città qui attorno */ c=mix(c,c*c*(3.-2.*c),.22); vec2 q=vQ-.5; c*=1.-dot(q,q)*.34;
      c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.; o=vec4(c,1.); }`]
};
const PIENO = `out vec2 vQ; void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); vQ=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

// Quanto lavora la scheda grafica: si sceglie in Opzioni. punti: il massimo di punti disegnati, qualunque sia lo schermo
const LIVELLI_GRAFICA = {
  alta: { livello: 2, dpr: 2, punti: 2.1e6, campioni: 4, ombre: 4096, occlusione: 14, bagliore: true, sole: true, erba: [128, .34], ottave: 5 },
  media: { livello: 1, dpr: 1.5, punti: 1.4e6, campioni: 4, ombre: 2048, occlusione: 8, bagliore: true, sole: false, erba: [64, .46], ottave: 4 },
  leggera: { livello: 0, dpr: 1.4, punti: 1.2e6, campioni: 2, ombre: 2048, occlusione: 0, bagliore: false, sole: false, erba: null, ottave: 3 }
};

class Grafica {
  constructor(tela, livello = 'alta') {
    this.tela = tela;
    const gl = this.gl = tela.getContext('webgl2', { antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 non disponibile');
    this.esteso = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    this.formato = this.esteso ? gl.RGBA16F : gl.RGBA8; gl.getExtension('OES_texture_float_linear');
    this.vuoto = gl.createVertexArray(); this.gruppi = new Map(); this.bufGruppi = gl.createBuffer(); this.numeri = new Float32Array(21 * 1024);
    this.mappa = gl.createTexture(); this.fbo = gl.createFramebuffer(); // mappa delle ombre
    this.b = null; this.qualita = 1; this.p = {}; this.pronti = new Map(); this.scegli(livello);
    // etichette: scritte che guardano sempre la telecamera, disegnate su un foglio che si riempie al bisogno
    const e = this.et = { tela: document.createElement('canvas'), celle: new Map(), x: 0, y: 0, nuovo: true, tex: gl.createTexture(), buf: gl.createBuffer(), vao: gl.createVertexArray() };
    e.tela.width = e.tela.height = 1024; e.c = e.tela.getContext('2d');
    gl.bindVertexArray(e.vao); gl.bindBuffer(gl.ARRAY_BUFFER, e.buf);
    for (const [i, n, o] of [[0, 3, 0], [1, 2, 12]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 20, o); }
    gl.bindVertexArray(null);
  }
  // cambia il livello della grafica: prepara gli shader adatti e la mappa delle ombre
  scegli(nome) {
    const gl = this.gl, r = this.regole = LIVELLI_GRAFICA[nome] || LIVELLI_GRAFICA.alta; this.livello = LIVELLI_GRAFICA[nome] ? nome : 'alta'; this.qualita = 1;
    for (const [n, [v, f]] of Object.entries(SHADER)) {
      const def = { base: `#define LIVELLO ${r.livello}\n`, cielo: `#define OTTAVE ${r.ottave}\n`, occlusione: `#define CAMPIONI ${r.occlusione || 1}\n` }[n] || '', chiave = n + def;
      if (!this.pronti.has(chiave)) this.pronti.set(chiave, this.programma(n, v === '@' ? PIENO : v, f, def)); this.p[n] = this.pronti.get(chiave);
    }
    const lato = this.latoOmbre = Math.min(r.ombre, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    gl.deleteTexture(this.mappa); this.mappa = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.mappa); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, lato, lato);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.mappa, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.misura = ''; // le immagini della scena si rifanno al prossimo fotogramma
  }
  // le immagini su cui si disegna prima di arrivare allo schermo
  bersagli(w, h) {
    const gl = this.gl, r = this.regole; if (this.misura === w + 'x' + h) return this.b; this.misura = w + 'x' + h;
    if (this.b) { for (const q of this.b.tutti) { gl.deleteTexture(q.t); gl.deleteTexture(q.z); gl.deleteFramebuffer(q.f); } for (const q of this.b.buffer) gl.deleteRenderbuffer(q); gl.deleteFramebuffer(this.b.msaa); }
    const tutti = [], buffer = [];
    const immagine = (lw, lh, formato, zeta) => { const q = { w: Math.max(1, Math.round(lw)), h: Math.max(1, Math.round(lh)), f: gl.createFramebuffer(), t: gl.createTexture() };
      const tex = (t, fo, filtro) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fo, q.w, q.h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filtro); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); };
      tex(q.t, formato, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, q.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, q.t, 0);
      if (zeta) { q.z = gl.createTexture(); tex(q.z, gl.DEPTH_COMPONENT24, gl.NEAREST); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, q.z, 0); }
      tutti.push(q); return q; };
    const scena = immagine(w, h, this.formato, true), msaa = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, msaa);
    const n = Math.min(r.campioni, ...[this.formato, gl.DEPTH_COMPONENT24].map((fo) => gl.getInternalformatParameter(gl.RENDERBUFFER, fo, gl.SAMPLES)?.[0] || 0));
    for (const [fo, dove] of [[this.formato, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const q = gl.createRenderbuffer(); buffer.push(q); gl.bindRenderbuffer(gl.RENDERBUFFER, q); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fo, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, dove, gl.RENDERBUFFER, q); }
    const b = this.b = { scena, msaa, tutti, buffer, giu: [], su: [] };
    if (r.occlusione) { b.ao = immagine(w / 2, h / 2, gl.RGBA8); b.ao2 = immagine(w / 2, h / 2, gl.RGBA8); }
    if (r.bagliore) for (let i = 1; i <= 6; i++) { b.giu.push(immagine(w / 2 ** i, h / 2 ** i, this.formato)); if (i < 6) b.su.push(immagine(w / 2 ** i, h / 2 ** i, this.formato)); }
    if (r.sole) b.sole = immagine(w / 3, h / 3, gl.RGBA8);
    return b;
  }
  programma(nome, v, f, def = '') {
    const gl = this.gl, p = gl.createProgram();
    for (const [tipo, testo] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;\n' + def + testo); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(nome + ': ' + gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(nome + ': ' + gl.getProgramInfoLog(p));
    const u = { p };
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(p, n); }
    return u;
  }
  // numeri per vertice divisi in gruppi, es. [3,3,3,1]
  maglia(dati, gruppi) {
    const gl = this.gl, vao = gl.createVertexArray(), passo = gruppi.reduce((a, b) => a + b, 0), buf = gl.createBuffer();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dati), gl.STATIC_DRAW);
    let o = 0;
    gruppi.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, passo * 4, o * 4); o += n; });
    gl.bindVertexArray(null);
    return { vao, buf, passo: passo * 4, n: dati.length / passo };
  }
  // Prepara i pezzi in movimento: quelli con la stessa forma si disegnano tutti insieme
  raggruppa(mobili) {
    const gl = this.gl, per = new Map(); let tot = 0;
    for (const o of mobili) { let l = per.get(o.maglia); if (!l) per.set(o.maglia, l = [[], []]); l[o.senzaOmbra ? 1 : 0].push(o); tot++; }
    if (this.numeri.length < tot * 21) this.numeri = new Float32Array(tot * 42);
    const n = this.numeri, gruppi = []; let i = 0;
    for (const [maglia, [con, senza]] of per) { gruppi.push({ maglia, inizio: i, ombra: con.length, n: con.length + senza.length });
      for (const l of [con, senza]) for (const o of l) { const k = i++ * 21; n.set(o.m, k); const t = o.tinta; n[k + 16] = t ? t[0] : 1; n[k + 17] = t ? t[1] : 1; n[k + 18] = t ? t[2] : 1; n[k + 19] = o.brilla || 0; n[k + 20] = o.mat || 0; } }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufGruppi); gl.bufferData(gl.ARRAY_BUFFER, n.subarray(0, tot * 21), gl.DYNAMIC_DRAW);
    for (const q of gruppi) {
      let vao = this.gruppi.get(q.maglia); const nuovo = !vao; if (nuovo) this.gruppi.set(q.maglia, vao = gl.createVertexArray()); gl.bindVertexArray(vao); q.vao = vao;
      if (nuovo) { gl.bindBuffer(gl.ARRAY_BUFFER, q.maglia.buf); let o = 0; VERTICE.forEach((c, j) => { gl.enableVertexAttribArray(j); gl.vertexAttribPointer(j, c, gl.FLOAT, false, q.maglia.passo, o * 4); o += c; }); for (let j = 5; j < 11; j++) { gl.enableVertexAttribArray(j); gl.vertexAttribDivisor(j, 1); } }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bufGruppi); for (let j = 0; j < 6; j++) gl.vertexAttribPointer(5 + j, j < 5 ? 4 : 1, gl.FLOAT, false, 84, q.inizio * 84 + j * 16);
    }
    gl.bindVertexArray(null); return gruppi;
  }
  pieno(p, dove, immagini) { // un passaggio a tutto schermo
    const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, dove ? dove.f : null); gl.viewport(0, 0, dove ? dove.w : this.tela.width, dove ? dove.h : this.tela.height); gl.useProgram(p.p);
    Object.entries(immagini).forEach(([n, t], i) => { if (!t) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p[n], i); });
  }
  immagine(tela) {
    const gl = this.gl, t = gl.createTexture(), ext = gl.getExtension('EXT_texture_filter_anisotropic');
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tela); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return t;
  }
  cella({ t, fondo, ink }) {
    const e = this.et, c = e.c, chiave = t + fondo + ink; if (e.celle.has(chiave)) return e.celle.get(chiave);
    c.font = '700 44px ui-monospace,Menlo,Consolas,monospace'; const w = Math.min(1020, Math.ceil(c.measureText(t).width) + 30), h = 64;
    if (e.x + w > 1024) { e.x = 0; e.y += h + 4; }
    if (e.y + h > 1024) { e.celle.clear(); e.x = e.y = 0; c.clearRect(0, 0, 1024, 1024); }
    if (fondo) { c.fillStyle = fondo; c.beginPath(); c.roundRect(e.x, e.y, w, h, 12); c.fill(); }
    c.fillStyle = ink; c.textBaseline = 'middle'; c.fillText(t, e.x + 15, e.y + h / 2 + 2, w - 30);
    const q = { u0: e.x / 1024, u1: (e.x + w) / 1024, v0: e.y / 1024, v1: (e.y + h) / 1024, asp: w / h }; e.celle.set(chiave, q); e.x += w + 4; e.nuovo = true; return q;
  }
  disegnaEtichette(lista, dx, dz) {
    const gl = this.gl, e = this.et, v = []; if (!lista.length) return;
    if (e.y > 800) { e.celle.clear(); e.x = e.y = 0; e.c.clearRect(0, 0, 1024, 1024); }
    for (const q of lista) { const c = this.cella(q), a = (q.h * c.asp) / 2, A = [q.x - dx * a, q.y, q.z - dz * a, c.u0, c.v1], B = [q.x + dx * a, q.y, q.z + dz * a, c.u1, c.v1], C = [B[0], q.y + q.h, B[2], c.u1, c.v0], D = [A[0], q.y + q.h, A[2], c.u0, c.v0]; v.push(...A, ...B, ...C, ...A, ...C, ...D); }
    gl.bindTexture(gl.TEXTURE_2D, e.tex);
    if (e.nuovo) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, e.tela); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); e.nuovo = false; }
    gl.bindBuffer(gl.ARRAY_BUFFER, e.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); this.disegna({ vao: e.vao, n: v.length / 5 });
  }
  disegna(m, modo = this.gl.TRIANGLES) { this.gl.bindVertexArray(m.vao); this.gl.drawArrays(modo, 0, m.n); }

  // scena: { occhio, mira, centro, terra, fissi, verde, mobili:[{maglia,m,tinta,brilla,mat}], scritte:[maglie], luci, aloni, raggi, tempo, vento }
  fotogramma(s) {
    const gl = this.gl, t = this.tela, R = this.regole, dpr = Math.min(devicePixelRatio || 1, R.dpr, Math.sqrt(R.punti / Math.max(1, t.clientWidth * t.clientHeight))) * this.qualita;
    const w = Math.max(1, Math.round(t.clientWidth * dpr)), h = Math.max(1, Math.round(t.clientHeight * dpr));
    if (t.width !== w || t.height !== h) { t.width = w; t.height = h; }
    const fov = rad(w > h ? 52 : 66), asp = w / h, ta = Math.tan(fov / 2), b = this.bersagli(w, h), T = s.vento ? s.tempo % 2000 : 0;
    const vista = M.guarda(s.occhio, s.mira), vp = M.per(M.prospettiva(fov, asp, 0.2, 700), vista);
    const G = s.giorno || luceDelGiorno(TRAMONTO), sole = G.sole, c = s.centro;
    const passo = 110 / this.latoOmbre, ox = norma(croce([0, 1, 0], sole)), oy = croce(sole, ox); // il centro delle ombre si sposta a passi di un punto: così i bordi non tremano
    const a1 = Math.round(punto(c, ox) / passo) * passo - punto(c, ox), a2 = Math.round(punto(c, oy) / passo) * passo - punto(c, oy), cc = c.map((q, i) => q + ox[i] * a1 + oy[i] * a2);
    const ombraVP = M.per(M.orto(55, 1, 260), M.guarda(cc.map((q, i) => q + sole[i] * 120), cc));
    const gruppi = this.raggruppa(s.mobili), usa = (n) => { const p = this.p[n]; gl.useProgram(p.p); if (p.uG) gl.uniform3fv(p.uG, G.g); return p; };
    for (let i = 0; i < 4; i++) gl.vertexAttrib4f(5 + i, +(i === 0), +(i === 1), +(i === 2), +(i === 3)); gl.vertexAttrib4f(9, 1, 1, 1, 0); gl.vertexAttrib1f(10, 0); // i pezzi fermi stanno dove sono stati costruiti
    const insieme = (chi) => { for (const q of gruppi) if (q[chi]) { gl.bindVertexArray(q.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, q.maglia.n, q[chi]); } };

    // 1. ombre
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, this.latoOmbre, this.latoOmbre); gl.clear(gl.DEPTH_BUFFER_BIT);
    let p = usa('ombra'); gl.uniformMatrix4fv(p.uVP, false, ombraVP); gl.uniform4fv(p.uCasa, s.casa); this.disegna(s.fissi); this.disegna(s.verde); insieme('ombra');

    // 2. città, terreno e personaggi
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.msaa); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
    const spenta = (l) => { const k = (l[3] || 0) * 4; return s.casa[k + 3] > .5 && s.casa[k] < l[1]; }, luci = s.luci.filter((l) => !spenta(l)).map((l) => [l, Math.hypot(l[0] - c[0], l[2] - c[2])]).sort((x, y) => x[1] - y[1]).slice(0, 12), bufLuci = new Float32Array(48);
    luci.forEach(([l, d], i) => bufLuci.set([l[0], l[1], l[2], 1 - sfuma(34, 52, d)], i * 4));
    const tex = (i, x, u) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u, i); };
    p = usa('base'); gl.uniformMatrix4fv(p.uVP, false, vp); gl.uniformMatrix4fv(p.uOmbra, false, ombraVP); gl.uniform4f(p.uEroe, 0, 0, 0, 0); gl.uniform3fv(p.uOcchio, s.occhio); gl.uniform1f(p.uLato, s.lato); gl.uniform1f(p.uT, T);
    gl.uniform4fv(p.uCasa, s.casa); gl.uniform3fv(p.uPiazze, s.piazze); gl.uniform4fv(p.uLuci, bufLuci); tex(0, s.immagineTerra, p.uTerra); tex(1, this.mappa, p.uMappa); tex(2, s.classi, p.uClassi);
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); // la trasparenza dice quanti campioni del punto accendere: vedi resta()
    insieme('n'); this.disegna(s.fissi);
    if (s.eroe) gl.uniform4f(p.uEroe, ...s.eroe, 1);
    this.disegna(s.verde); gl.uniform4f(p.uEroe, 0, 0, 0, 0); this.disegna(s.terra); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    if (R.erba && s.piedi) { const [n, d] = R.erba; p = usa('erba'); gl.uniformMatrix4fv(p.uVP, false, vp); gl.uniformMatrix4fv(p.uOmbra, false, ombraVP); gl.uniform3fv(p.uOcchio, s.occhio); gl.uniform3fv(p.uEroe, s.piedi); gl.uniform4fv(p.uLuci, bufLuci);
      const av = norma([s.mira[0] - s.occhio[0], 0, s.mira[2] - s.occhio[2]]), rg = n * d / 2; gl.uniform2f(p.uC, s.occhio[0] + av[0] * rg * .8, s.occhio[2] + av[2] * rg * .8); gl.uniform1f(p.uT, T); gl.uniform1f(p.uLato, s.lato); gl.uniform1f(p.uPasso, d); gl.uniform1f(p.uRaggio, rg); gl.uniform1i(p.uN, n);
      tex(1, this.mappa, p.uMappa); tex(2, s.classi, p.uClassi); gl.bindVertexArray(this.vuoto); gl.drawArraysInstanced(gl.TRIANGLES, 0, 15, n * n); }
    // 3. mare, scritte e cielo
    p = usa('mare'); gl.uniformMatrix4fv(p.uVP, false, vp); gl.uniform3fv(p.uOcchio, s.occhio); gl.uniform1f(p.uT, s.tempo % 2000); this.disegna(s.mare);
    p = usa('scritte'); gl.uniformMatrix4fv(p.uVP, false, vp); gl.uniform3fv(p.uOcchio, s.occhio); tex(0, s.immagineScritte, p.uF); gl.uniform4fv(p.uCasa, s.casa); gl.vertexAttrib1f(2, 0); s.scritte.forEach((m) => this.disegna(m));
    const la = Math.hypot(vista[0], vista[8]) || 1; this.disegnaEtichette(s.etichette || [], vista[0] / la, vista[8] / la);
    const r = (i, k) => [vista[i] * k, vista[4 + i] * k, vista[8 + i] * k];
    p = usa('cielo'); gl.depthMask(false); gl.uniform3fv(p.uX, r(0, ta * asp)); gl.uniform3fv(p.uY, r(1, ta)); gl.uniform3fv(p.uZ, r(2, -1)); gl.uniform1f(p.uT, T); this.disegna({ vao: this.vuoto, n: 3 });
    // 4. luci sommate
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    p = usa('raggi'); gl.uniformMatrix4fv(p.uVP, false, vp); for (const o of s.raggi) { gl.uniformMatrix4fv(p.uM, false, o.m); gl.uniform4fv(p.uC, o.c.map((q, i) => (i < 3 ? q * (1 + 1.3 * Math.max(0, 1 - G.acceso)) : q))); this.disegna(s.raggio); }
    p = usa('aloni'); gl.uniformMatrix4fv(p.uVP, false, vp); gl.uniform1f(p.uH, h); gl.uniform2f(p.uAcceso, G.acceso, Math.min(1, G.stelle)); gl.uniform1f(p.uT, T); gl.uniform4fv(p.uCasa, s.casa); this.disegna(s.aloni, gl.POINTS);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);

    // 5. dalla scena allo schermo
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, b.msaa); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, b.scena.f);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT | (R.occlusione || R.sole ? gl.DEPTH_BUFFER_BIT : 0), gl.NEAREST);
    const tre = { vao: this.vuoto, n: 3 };
    if (b.ao) { p = this.p.occlusione; this.pieno(p, b.ao, { uZ: b.scena.z }); gl.uniform2f(p.uK, ta * asp, ta); this.disegna(tre); this.pieno(this.p.sfoca, b.ao2, { uS: b.ao.t }); this.disegna(tre); }
    if (b.giu.length) {
      p = this.p.riduci; b.giu.forEach((q, i) => { this.pieno(p, q, { uS: i ? b.giu[i - 1].t : b.scena.t }); gl.uniform1f(p.uSoglia, i ? 0 : 1.7 + .9 * Math.max(0, 1 - G.acceso)); this.disegna(tre); });
      p = this.p.allarga; gl.blendFunc(gl.ONE, gl.ONE); // si risale: ogni misura si somma alla successiva
      for (let i = b.su.length - 1; i >= 0; i--) { this.pieno(p, b.su[i], { uS: i === b.su.length - 1 ? b.giu[i + 1].t : b.su[i + 1].t }); this.disegna(tre); this.pieno(p, b.su[i], { uS: b.giu[i].t }); gl.enable(gl.BLEND); this.disegna(tre); gl.disable(gl.BLEND); }
    }
    const so = G.astro, sx = vista[0] * so[0] + vista[4] * so[1] + vista[8] * so[2], sy = vista[1] * so[0] + vista[5] * so[1] + vista[9] * so[2], sz = -(vista[2] * so[0] + vista[6] * so[1] + vista[10] * so[2]), verso = b.sole && G.forza > .01 ? sfuma(.25, .7, sz) : 0;
    if (verso > 0) { p = this.p.sole; this.pieno(p, b.sole, { uZ: b.scena.z }); gl.uniform2f(p.uSole, sx / sz / (ta * asp) * .5 + .5, sy / sz / ta * .5 + .5); this.disegna(tre); }
    p = this.p.finale; this.pieno(p, null, { uS: b.scena.t, uA: b.ao2?.t || b.scena.t, uB: b.su[0]?.t || b.scena.t, uR: verso ? b.sole.t : b.scena.t }); gl.uniform4f(p.uF, b.ao ? 1 : 0, b.su.length ? .125 : 0, verso * G.forza, s.spento || 0); gl.uniform3f(p.uRaggi, G.raggi[0] || 1, G.raggi[1] || .5, G.raggi[2] || .22); this.disegna(tre);
    gl.enable(gl.DEPTH_TEST);
  }
}
