// La cenefa de bordado serrano: al sacar la ficha de un barrio o de un pueblo, por su canto asoma una tira de lino
// que se borda sola (desde el centro hacia los lados) y se vuelve a guardar detrás de la ficha. Sigue las reglas
// del bordado popular de la Sierra de Francia (fuente en docs/notas/interfaz.md): lienzo de lino, cuatro colores
// (azul, rojo, verde y oro viejo), primero el cordoncillo negro y después el relleno, animales con collarín entre
// plantas, puntos que separan los elementos y todo simétrico. Cada sitio lleva siempre el mismo bordado, según su
// nombre. No recibe toques ni tapa la ficha, y con «menos movimiento» no sale.

const HILOS_CENEFA = { n: '#2b2320', r: '#b03a26', a: '#2f5c8f', v: '#4d7a3a', o: '#c08a1e' };
// Cada letra es una puntada de su hilo (el punto, tela a la vista). Los animales miran a la derecha
const MOTIVOS_CENEFA = {
  paloma: [
    '.........nnn...',
    '........naaan..',
    '........nanaan.',
    '........naaanoo',
    '.nn......roor..',
    'naan....naaaan.',
    'naaannnnaaaaaan',
    '.naarrrraaaaaan',
    '..naovovoaaaan.',
    '...narrrraaan..',
    '....nnnnnnnn...',
    '......o..o.....',
    '.....oo.oo.....'
  ],
  leon: [
    '.nn......nnnn..',
    'nrrn....nrrrrn.',
    'nrn....nrroooon',
    '.n.....nrronoon',
    'n......nrroooon',
    'n.......nrroorr',
    '.nnnnnnnnavavn.',
    '..nooooooooooon',
    '..nooooooooooon',
    '..noonnnnnnooon',
    '..non.....nonon',
    '..non.....nonon',
    '..nnnn....nnnnn'
  ],
  pajara: [
    '...........nn..',
    'n.........nrrn.',
    'nn.......nrnrno',
    'nvn......nrrrn.',
    'nvvn......oao..',
    '.nvvn...nrrrrn.',
    '.nvvvnnnrrrrrn.',
    '..nvvoaoarrrrn.',
    '...nnroaorrrn..',
    '.....nnrrrnn...',
    '.......nnn.....',
    '.......o.o.....',
    '......oo.oo....'
  ],
  aguila: [
    '...nnn...nnn...',
    '..nrrrn.nrrrn..',
    '.oonrrn.nrrnoo.',
    '...naon.noan...',
    'nn..nrrnrrn..nn',
    'nannnrrrrrnnnan',
    'nananrooornanan',
    'naanaroaoranaan',
    '.nanaroooranan.',
    '..nnnrrrrrnnn..',
    '...o.nrrrn.o...',
    '....oonvnoo....',
    '....nvvvvvn....'
  ],
  arbol: [
    '......nrn......',
    '.....nrrrn.....',
    '..nn..nrn..nn..',
    '.nrrn..v..nrrn.',
    '.nron..v..norn.',
    '..nn.v.v.v.nn..',
    '...v..vvv..v...',
    'nn..vv.v.vv..nn',
    'nan....v....nan',
    '.nvvvvvvvvvvvn.',
    '.....naoan.....',
    '....naoooan....',
    '.....nnnnn.....'
  ],
  tulipan: [
    'n...n...n',
    'nn.nrn.nn',
    'nrnrrrnrn',
    'nrrooorrn',
    'nrrooorrn',
    '.nrrorrn.',
    '..nnnnn..',
    '....v....',
    'nv..v..vn',
    'nvv.v.vvn',
    '.nvvvvvn.',
    '..nnvnn..',
    '....v....'
  ],
  loto: [
    '....n....',
    '...nan...',
    'n..nan..n',
    'on.nan.no',
    'nonaaanon',
    '.noaaaon.',
    '..nnonn..',
    '....v....',
    '.nn.v.nn.',
    'nvvnvnvvn',
    '.nvvvvvn.',
    '....v....',
    '....v....'
  ],
  palma: [
    '...n...',
    '..nvn..',
    '.n.v.n.',
    'nvnvnvn',
    '.nvvvn.',
    'n..v..n',
    'vnnvnnv',
    '.nvvvn.',
    '...v...',
    '..nvn..',
    '.nvovn.',
    '..nvn..',
    '...n...'
  ]
};
const CENTROS_CENEFA = ['arbol', 'aguila', 'tulipan'];
const ANIMALES_CENEFA = ['paloma', 'leon', 'pajara'];
const PLANTAS_CENEFA = ['tulipan', 'loto', 'palma'];
const FILAS_CENEFA = 21; // puntadas a lo ancho de la tira

// Las puntadas de una tira de «largo» puntadas, en el orden en que se cosen: [x, y, hilo, cuándo (0 a 1)].
// De pie (en el escritorio, por el lado de la ficha) los motivos van uno encima de otro, sin tumbarse
function puntadasCenefa(largo, nombre, dePie = false) {
  const semilla = [...nombre].reduce((h, c) => (Math.imul(h, 31) + c.codePointAt(0)) >>> 0, 7),
    medio = (largo - 1) / 2,
    puntadas = [];
  const coser = (x, y, hilo) => {
    const alo = dePie ? y : x;
    if (alo < 0 || alo >= largo) return;
    const lejos = Math.abs(alo - medio) / medio;
    puntadas.push([x, y, hilo, lejos * 0.72 + (hilo == 'n' ? 0 : 0.28)]);
  };
  // Un motivo con su centro a «d» puntadas del centro de la tira
  const motivo = (clave, d, alReves) => {
    const filas = MOTIVOS_CENEFA[clave],
      ancho = filas[0].length,
      x0 = Math.round((dePie ? (FILAS_CENEFA - 1) / 2 : medio + d) - (ancho - 1) / 2),
      y0 = Math.round((dePie ? medio + d : (FILAS_CENEFA - 1) / 2) - (filas.length - 1) / 2);
    filas.forEach((fila, y) =>
      [...fila].forEach((hilo, x) => {
        if (hilo != '.') coser(x0 + (alReves ? ancho - 1 - x : x), y0 + y, hilo);
      })
    );
  };
  const tamano = clave => (dePie ? MOTIVOS_CENEFA[clave] : MOTIVOS_CENEFA[clave][0]).length;
  const centro = CENTROS_CENEFA[semilla % 3],
    animal = Math.floor(semilla / 3) % 3,
    planta = Math.floor(semilla / 9) % 3;
  motivo(centro, 0, false);
  let borde = tamano(centro) / 2;
  for (let i = 0; borde < medio; i++) {
    const clave = i % 2 ? PLANTAS_CENEFA[(planta + (i >> 1)) % 3] : ANIMALES_CENEFA[(animal + (i >> 1)) % 3],
      d = Math.ceil(borde + 4 + tamano(clave) / 2);
    // Solo motivos enteros: el que no cabe no se empieza
    if (d + tamano(clave) / 2 > medio) break;
    // Los puntos que separan un motivo de otro
    [-1, 1].forEach(lado => {
      [6, 10, 14].forEach(a => {
        const alo = Math.round(medio + lado * Math.round(borde + 2));
        coser(dePie ? a : alo, dePie ? alo : a, a == 10 ? 'r' : 'o');
      });
      motivo(clave, lado * d, lado > 0);
    });
    borde = d + tamano(clave) / 2;
  }
  // Un tallo que ondula por cada orilla, con sus flores
  for (let i = 0; i < largo; i++) {
    const paso = Math.round(Math.abs(i - medio)) % 6,
      onda = paso > 1 && paso < 5 ? 1 : 0;
    [1 + onda, FILAS_CENEFA - 2 - onda].forEach(a => coser(dePie ? a : i, dePie ? i : a, paso ? 'v' : 'r'));
  }
  return puntadas.sort((p, q) => p[3] - q[3]);
}

const PUNTADA_CENEFA = 2.8; // px de cada puntada
const TIEMPOS_CENEFA = { sale: 320, cose: 780, luce: 550, guarda: 330 }; // ms
let cenefaFuera = null; // la que está a la vista

function sacarCenefa(nombre) {
  if (cenefaFuera) cenefaFuera.remove();
  cenefaFuera = null;
  if (movimientoReducido()) return;
  const sh = $('#sh'),
    dePie = esEscritorio(),
    grueso = FILAS_CENEFA * PUNTADA_CENEFA;
  // En el móvil, con la ficha grande no queda sitio por encima
  if (!dePie && (sh.classList.contains('grande') || innerHeight - sh.offsetHeight < grueso + 60)) return;
  const lienzo = crear('canvas'),
    caja = crear('div', 'cenefa', lienzo);
  caja.setAttribute('aria-hidden', 'true');
  sh.append(caja);
  const largo = Math.floor((dePie ? caja.clientHeight : caja.clientWidth) / PUNTADA_CENEFA),
    ctx = lienzo.getContext('2d');
  if (largo < FILAS_CENEFA || !ctx) return caja.remove();
  cenefaFuera = caja;
  const nitidez = Math.min(devicePixelRatio || 1, 3),
    [ancho, alto] = dePie ? [FILAS_CENEFA, largo] : [largo, FILAS_CENEFA];
  lienzo.width = Math.round(ancho * PUNTADA_CENEFA * nitidez);
  lienzo.height = Math.round(alto * PUNTADA_CENEFA * nitidez);
  lienzo.style.width = ancho * PUNTADA_CENEFA + 'px';
  lienzo.style.height = alto * PUNTADA_CENEFA + 'px';
  ctx.scale(PUNTADA_CENEFA * nitidez, PUNTADA_CENEFA * nitidez);
  tejerLino(ctx, ancho, alto, dePie);

  const puntadas = puntadasCenefa(largo, nombre, dePie),
    { sale, cose, luce, guarda } = TIEMPOS_CENEFA,
    total = sale + cose + luce + guarda,
    dentro = dePie ? 'translateX(100%)' : 'translateY(100%)',
    paseo = lienzo.animate(
      [
        { transform: dentro, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
        { transform: 'none', offset: sale / total },
        { transform: 'none', offset: 1 - guarda / total, easing: 'cubic-bezier(0.5, 0, 0.8, 0.4)' },
        { transform: dentro }
      ],
      { duration: total, delay: 140, fill: 'both' }
    );
  paseo.onfinish = () => {
    caja.remove();
    if (cenefaFuera == caja) cenefaFuera = null;
  };
  // Cada fotograma solo cose las puntadas nuevas, encima de lo ya bordado
  ctx.lineWidth = 0.5;
  ctx.lineCap = 'round';
  let hechas = 0;
  const fotograma = () => {
    if (cenefaFuera != caja) return;
    const k = ((paseo.currentTime || 0) - 140 - sale * 0.5) / cose;
    for (; hechas < puntadas.length && puntadas[hechas][3] <= k; hechas++) {
      const [x, y, hilo] = puntadas[hechas];
      ctx.strokeStyle = HILOS_CENEFA[hilo];
      ctx.beginPath();
      ctx.moveTo(x + 0.22, y + 0.22);
      ctx.lineTo(x + 0.78, y + 0.78);
      ctx.moveTo(x + 0.78, y + 0.22);
      ctx.lineTo(x + 0.22, y + 0.78);
      ctx.stroke();
    }
    if (hechas < puntadas.length) requestAnimationFrame(fotograma);
  };
  requestAnimationFrame(fotograma);
}

// El lienzo de lino, con su trama y rematado en ondas por la orilla de fuera
function tejerLino(ctx, ancho, alto, dePie) {
  ctx.fillStyle = '#efe5cf';
  ctx.fillRect(0, 0, ancho, alto);
  ctx.fillStyle = 'rgba(120, 95, 55, 0.13)';
  for (let x = 0; x < ancho; x++) ctx.fillRect(x, 0, 0.16, alto);
  for (let y = 0; y < alto; y++) ctx.fillRect(0, y, ancho, 0.16);
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000';
  ctx.beginPath();
  for (let i = 0; i <= (dePie ? alto : ancho); i += 3) {
    const [x, y] = dePie ? [0, i] : [i, 0];
    ctx.moveTo(x + 0.85, y);
    ctx.arc(x, y, 0.85, 0, 2 * Math.PI);
  }
  ctx.fill();
  ctx.restore();
}
