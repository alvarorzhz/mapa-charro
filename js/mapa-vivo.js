// Mapa vivo: el Tormes corre, de vez en cuando cruzan cigüeñas y, en invierno, nieva en las sierras de la
// provincia. Se pinta en un lienzo (canvas) transparente encima de cada mapa, que no recibe toques, para no
// redibujar el SVG en cada fotograma. Se apaga en el panel de capas («Mapa vivo», charro-mapa-vivo = '0'), no se
// anima con «menos movimiento» y descansa si el mapa no está a la vista o nadie toca nada en un rato. Con el mismo
// interruptor van la luz del día (luz-dia.js) y el tiempo que hace (clima.js), que se pinta en el lienzo de la capital.

const CLAVE_MAPA_VIVO = 'charro-mapa-vivo';
const MAPA_VIVO_POR_SEGUNDO = 30, // fotogramas
  DESCANSO_MAPA_VIVO = 60000, // ms sin tocar nada hasta que se para (para no gastar batería)
  PRIMER_VUELO = 2500, // ms hasta la primera cigüeña
  ENTRE_VUELOS = [16000, 34000];
const mapaVivo = {
  encendido: leerLocal(CLAVE_MAPA_VIVO) != '0',
  lienzos: [], // { lienzo, svg, pintar, vuelo, proximo, ancho, alto, aLaVista }
  marco: 0,
  ultimo: 0, // último fotograma pintado
  tocado: performance.now(), // última vez que alguien tocó, movió o escribió algo
  fotogramas: 0
};

// --- Cálculos -----------------------------------------------------------------
// ¿Es invierno en Salamanca? Del solsticio de diciembre al equinoccio de marzo (momentoEstacion, fiestas.js)
function esInvierno(fecha = new Date()) {
  const anio = fecha.getUTCFullYear();
  return fecha < momentoEstacion(anio, 0) || fecha >= momentoEstacion(anio, 3);
}

// Un vuelo de cigüeñas: de lado a lado, planeando, con el rumbo un poco inclinado. azar: 5 números de 0 a 1
function crearVuelo(ancho, alto, inicio, azar = Array.from({ length: 5 }, Math.random)) {
  const haciaDerecha = azar[0] < 0.5;
  return {
    inicio,
    desde: [haciaDerecha ? -60 : ancho + 60, alto * (0.15 + 0.6 * azar[1])],
    hasta: [haciaDerecha ? ancho + 60 : -60, alto * (0.15 + 0.6 * azar[2])],
    dura: ((ancho + 120) / (38 + 14 * azar[3])) * 1000, // a unos 45 px por segundo
    cuantas: 1 + Math.floor(azar[4] * 3)
  };
}
// Dónde va la cigüeña k del vuelo en el momento «ahora»: { x, y, rumbo, alas } (alas: 1 abiertas, 0,45 batidas)
function posicionCiguena(vuelo, k, ahora) {
  const t = (ahora - vuelo.inicio) / vuelo.dura,
    [x0, y0] = vuelo.desde,
    [x1, y1] = vuelo.hasta,
    en = q => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q + Math.sin(q * Math.PI * 3) * 14],
    [x, y] = en(t),
    [xs, ys] = en(t + 0.005),
    rumbo = Math.atan2(ys - y, xs - x),
    // En grupo, detrás y a los lados de la primera
    detras = -30 * Math.ceil(k / 2),
    lado = k ? (k % 2 ? 26 : -26) : 0,
    s = (ahora - vuelo.inicio) / 1000 + k * 0.7,
    batiendo = Math.max(0, Math.sin(s * 1.1) - 0.45) / 0.55; // a ratos bate las alas y a ratos planea
  return {
    x: x + Math.cos(rumbo) * detras - Math.sin(rumbo) * lado,
    y: y + Math.sin(rumbo) * detras + Math.cos(rumbo) * lado,
    rumbo,
    alas: 1 - batiendo * 0.55 * (0.5 + 0.5 * Math.sin(s * 11))
  };
}

// --- Cigüeña --------------------------------------------------------------------
// Vista desde arriba y mirando a la derecha, de unos 46 px de ala a ala
const trazosAla = l =>
  [
    // Plumas negras: el borde de detrás y los dedos de la punta
    `M2 ${2 * l}L5 ${10 * l}L3.5 ${18 * l}L2.5 ${25 * l}L0.6 ${21.5 * l}L-0.6 ${25.5 * l}L-1.8 ${21 * l}L-3.4 ${24 * l}` +
      `L-4 ${18 * l}L-5.4 ${10 * l}L-5 ${2 * l}Z`,
    // Lo blanco, por delante
    `M3 ${l}L5.6 ${10 * l}L4.2 ${17.5 * l}L1.6 ${16.5 * l}L-0.6 ${10 * l}L-2.6 ${7 * l}L-3 ${l}Z`
  ].map(d => new Path2D(d));
let alasCiguena = null; // se dibujan la primera vez
function dibujarCiguena(ctx, { x, y, rumbo, alas }) {
  alasCiguena ||= [trazosAla(1), trazosAla(-1)];
  const alasAbiertas = pintar => {
    ctx.save();
    ctx.scale(1, alas);
    alasCiguena.forEach(pintar);
    ctx.restore();
  };
  ctx.save();
  // La sombra en el suelo, más abajo y a la derecha
  ctx.translate(x + 9, y + 17);
  ctx.rotate(rumbo);
  ctx.fillStyle = 'rgba(30, 18, 4, 0.2)';
  alasAbiertas(([negro]) => ctx.fill(negro));
  ctx.fillRect(-9, -1.6, 24, 3.2);
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rumbo);
  ctx.lineCap = 'round';
  const linea = (color, ancho, x0, x1) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = ancho;
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x1, 0);
    ctx.stroke();
  };
  linea('#c8402c', 1.6, -8, -16); // patas
  linea('#c8402c', 2, 15, 22); // pico
  alasAbiertas(([negro, blanco]) => {
    ctx.fillStyle = '#231c16';
    ctx.fill(negro);
    ctx.fillStyle = '#fffaf0';
    ctx.fill(blanco);
  });
  linea('#8d7a5e', 5.4, -7, 5); // cuerpo y cuello, con un borde para que se vean sobre la piedra clara
  linea('#8d7a5e', 3.4, 5, 15);
  linea('#fffaf0', 4.2, -7, 5);
  linea('#fffaf0', 2.3, 5, 15);
  ctx.restore();
}

// Lanza un vuelo cuando toca y lo pinta
function pintarVuelo(l, ahora) {
  if (!l.vuelo && ahora >= l.proximo && !mapaVivoDescansa(ahora))
    l.vuelo = crearVuelo(l.ancho, l.alto, ahora);
  if (!l.vuelo) return;
  if (ahora > l.vuelo.inicio + l.vuelo.dura * 1.15) {
    l.vuelo = null;
    l.proximo = ahora + ENTRE_VUELOS[0] + Math.random() * (ENTRE_VUELOS[1] - ENTRE_VUELOS[0]);
    return;
  }
  for (let k = 0; k < l.vuelo.cuantas; k++) dibujarCiguena(l.ctx, posicionCiguena(l.vuelo, k, ahora));
}

// --- El Tormes --------------------------------------------------------------------
// Hilos de luz que bajan por el río (RIO_TORMES va de Santa Marta hacia Tejares, aguas abajo), a los dos lados de su eje
const CORRIENTES = [
  { lado: 0, trazo: [5, 15], rapidez: 15, opacidad: 0.85 },
  { lado: 0.62, trazo: [8, 21], rapidez: 10, opacidad: 0.6 },
  { lado: -0.62, trazo: [4, 17], rapidez: 12, opacidad: 0.6 }
];
function trazarHilosRio() {
  const P = RIO_TORMES.map(q => proyectar(q[0], q[1]));
  return CORRIENTES.map(({ lado }) => {
    const Q = P.map(([x, y], i) => {
        const [x0, y0] = P[Math.max(0, i - 1)],
          [x1, y1] = P[Math.min(P.length - 1, i + 1)],
          largo = Math.hypot(x1 - x0, y1 - y0) || 1;
        return [x - ((y1 - y0) / largo) * lado, y + ((x1 - x0) / largo) * lado];
      }),
      camino = new Path2D();
    camino.moveTo(...Q[0]);
    for (let i = 1; i < Q.length - 1; i++) camino.quadraticCurveTo(...Q[i], ...puntoMedio(Q[i], Q[i + 1]));
    camino.lineTo(...Q[Q.length - 1]);
    return camino;
  });
}
let hilosRio = null; // se trazan la primera vez
let vistaRio = { ...vistaMapa }; // el encuadre que hay ahora mismo en pantalla
function pintarRio(l, ahora) {
  hilosRio ||= trazarHilosRio();
  const { ctx } = l,
    v = vistaRio,
    s = l.ancho / v.w, // píxeles por unidad del mapa
    zoom = 2 ** Math.round(Math.log2(s)); // los trazos solo cambian de tamaño a saltos: si no, bailan al acercar
  ctx.save();
  ctx.scale(s, s);
  ctx.translate(-v.x, -v.y);
  ctx.lineCap = 'round';
  ctx.strokeStyle = l.colorAgua;
  CORRIENTES.forEach(({ trazo, rapidez, opacidad }, i) => {
    ctx.globalAlpha = opacidad;
    ctx.lineWidth = Math.min(0.5, 1.8 / s);
    ctx.setLineDash(trazo.map(q => q / zoom));
    ctx.lineDashOffset = (-rapidez * (ahora / 1000)) / zoom;
    ctx.stroke(hilosRio[i]);
  });
  // Por debajo de los nombres y los pictogramas (cajasRotulos, mapa-vista.js)
  cajasRotulos.forEach(([x0, y0, x1, y1]) => ctx.clearRect(x0, y0, x1 - x0, y1 - y0));
  ctx.restore();
}

// --- Nieve en la sierra ----------------------------------------------------------------
// Minimapa de la provincia (lo llama construirMinimapa, provincia.js): en invierno, las cumbres en blanco
// (CUMBRES, datos/nieve.js) y copos cayendo sobre ellas; todo el año, cigüeñas
const COPOS = 70;
const OPACIDAD_NIEVE = { 1200: 0.6, 1500: 0.8, 1900: 1 }; // por cota: cuanto más alto, más blanco
function animarMinimapa(svg, encima, vista, aLienzo) {
  const nieva = esInvierno();
  let copos = [];
  if (nieva) {
    const capa = crearSvg('g', { class: 'nieve', 'aria-hidden': 'true' });
    svg.insertBefore(capa, encima);
    const corros = CUMBRES.flatMap(({ cota, r }) =>
      r.map(anillo => ({ cota, P: decodificarLinde(anillo).map(aLienzo) }))
    );
    corros.forEach(({ cota, P }) =>
      crearSvg(
        'path',
        {
          d: 'M' + P.map(q => q.map(n => n.toFixed(2)).join(' ')).join('L') + 'Z',
          'fill-opacity': OPACIDAD_NIEVE[cota]
        },
        capa
      )
    );
    // Cada copo cae sobre un punto de las cumbres, entre el borde y el centro de su corro
    const puntos = corros.flatMap(({ P }) => {
      const c = [0, 1].map(i => P.reduce((suma, q) => suma + q[i], 0) / P.length);
      return P.map(q => [q, c]);
    });
    copos = Array.from({ length: COPOS }, () => {
      const [q, c] = puntos[Math.floor(Math.random() * puntos.length)],
        k = Math.random();
      return {
        x: q[0] + (c[0] - q[0]) * k,
        y: q[1] + (c[1] - q[1]) * k,
        radio: 0.9 + Math.random() * 1.1,
        dura: 2600 + Math.random() * 2400,
        fase: Math.random()
      };
    });
  }
  ponerVelosLuz(svg, encima); // luz-dia.js
  pintarLuz();
  const pintar = (l, ahora) => {
    const { ctx } = l,
      s = l.ancho / vista.w,
      caida = 34;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(60, 70, 90, 0.35)';
    ctx.lineWidth = 0.6;
    copos.forEach(c => {
      const t = (ahora / c.dura + c.fase) % 1;
      ctx.globalAlpha = Math.min(1, 5 * t, 5 * (1 - t));
      ctx.beginPath();
      ctx.arc(
        (c.x - vista.x) * s + Math.sin((t + c.fase) * 7) * 4,
        (c.y - vista.y) * s - caida * (1 - t),
        c.radio,
        0,
        2 * Math.PI
      );
      ctx.fill();
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    pintarDehesa(l, ahora, vista, aLienzo); // dehesa.js
  };
  return crearLienzoVivo(svg, pintar, svg.parentNode); // el SVG es más grande que lo que se ve
}

// --- Lienzos ------------------------------------------------------------------------------
// Un lienzo encima de un mapa, del tamaño de su dibujo (sin el borde) o del hueco por el que se ve. pintar(l, ahora) pone lo suyo; las cigüeñas
// van siempre, por encima
function crearLienzoVivo(svg, pintar, hueco = svg) {
  const lienzo = crear('canvas', 'lienzo-vivo'),
    l = {
      lienzo,
      ctx: lienzo.getContext('2d'),
      svg,
      pintar,
      vuelo: null,
      proximo: performance.now() + PRIMER_VUELO,
      ancho: 0,
      alto: 0,
      aLaVista: false,
      pintado: 0 // cuándo se pintó por última vez
    };
  if (!l.ctx) return null;
  lienzo.setAttribute('aria-hidden', 'true');
  svg.after(lienzo);
  mapaVivo.lienzos.push(l);
  new ResizeObserver(() => {
    l.ancho = hueco.clientWidth;
    l.alto = hueco.clientHeight;
    const densidad = Math.min(2, devicePixelRatio || 1);
    lienzo.width = Math.round(l.ancho * densidad);
    lienzo.height = Math.round(l.alto * densidad);
    // Un SVG no tiene offsetLeft: su sitio sale de comparar su recuadro con el de su contenedor
    const caja = svg.parentNode,
      r = hueco.getBoundingClientRect(),
      rc = caja.getBoundingClientRect();
    Object.assign(lienzo.style, {
      left: r.left - rc.left - caja.clientLeft + hueco.clientLeft + 'px',
      top: r.top - rc.top - caja.clientTop + hueco.clientTop + 'px',
      width: l.ancho + 'px',
      height: l.alto + 'px'
    });
    l.colorAgua = getComputedStyle(document.documentElement).getPropertyValue('--agua-luz').trim();
    pintarLienzoVivo(l);
    arrancarMapaVivo();
  }).observe(hueco);
  new IntersectionObserver(entradas => {
    l.aLaVista = entradas[entradas.length - 1].isIntersecting; // si llegan varias juntas, vale la última
    arrancarMapaVivo();
  }).observe(hueco);
  return l;
}

const mapaVivoActivo = () => mapaVivo.encendido && !movimientoReducido();
const mapaVivoDescansa = ahora => ahora - mapaVivo.tocado > DESCANSO_MAPA_VIVO;

function pintarLienzoVivo(l, ahora = performance.now()) {
  if (!l.ancho) return;
  l.pintado = ahora;
  l.ctx.setTransform(l.lienzo.width / l.ancho, 0, 0, l.lienzo.height / l.alto, 0, 0);
  l.ctx.clearRect(0, 0, l.ancho, l.alto);
  if (!mapaVivoActivo()) return;
  l.pintar(l, ahora);
  // El tiempo y las campanas son de hoy: en «Salamanca en el tiempo» no salen
  if (l == lienzoCapital && !document.body.classList.contains('tiempo')) {
    if (typeof pintarClima == 'function') pintarClima(l, ahora); // clima.js, que carga después
    if (typeof pintarCampanas == 'function') pintarCampanas(l, ahora); // campanas.js
  }
  pintarVuelo(l, ahora);
}

function latirMapaVivo(ahora) {
  mapaVivo.marco = 0;
  if (ahora - mapaVivo.ultimo >= 1000 / MAPA_VIVO_POR_SEGUNDO - 4) {
    mapaVivo.ultimo = ahora;
    mapaVivo.fotogramas++;
    mapaVivo.lienzos.forEach(l => {
      // Si el mapa se está moviendo, ya se ha pintado con él en este fotograma
      if (l.aLaVista && Math.abs(ahora - l.pintado) > 12) pintarLienzoVivo(l, ahora);
    });
  }
  arrancarMapaVivo();
}

// Desde mapa-vista.js, cada vez que cambia lo que se ve del mapa: el río se mueve con él en el mismo fotograma
function moverMapaVivo() {
  vistaRio = { ...vistaMapa };
  if (lienzoCapital && lienzoCapital.aLaVista) pintarLienzoVivo(lienzoCapital);
}
// Pide el siguiente fotograma, si hay algo que mover. Al descansar, antes acaban de cruzar las cigüeñas
function arrancarMapaVivo() {
  if (mapaVivo.marco || !mapaVivoActivo()) return;
  const vistos = mapaVivo.lienzos.filter(l => l.aLaVista);
  if (!vistos.length || (mapaVivoDescansa(performance.now()) && !vistos.some(l => l.vuelo))) return;
  mapaVivo.marco = requestAnimationFrame(latirMapaVivo);
}
['pointerdown', 'pointermove', 'wheel', 'keydown', 'scroll'].forEach(que =>
  addEventListener(
    que,
    () => {
      mapaVivo.tocado = performance.now();
      arrancarMapaVivo();
    },
    { passive: true, capture: true }
  )
);

const lienzoCapital = crearLienzoVivo(mapaSvg, pintarRio);

// --- Interruptor «Mapa vivo» del panel de capas ---------------------------------------------
function ponerMapaVivo(encender) {
  mapaVivo.encendido = encender;
  escribirLocal(CLAVE_MAPA_VIVO, encender ? '1' : '0');
  marcarInterruptor($('#mvb'), encender);
  mapaVivo.lienzos.forEach(l => {
    l.vuelo = null;
    l.proximo = performance.now() + PRIMER_VUELO;
    pintarLienzoVivo(l);
  });
  pintarLuz(); // luz-dia.js
  pedirClima(); // clima.js: lo pone o lo quita
  arrancarMapaVivo();
}
marcarInterruptor($('#mvb'), mapaVivo.encendido);
$('#mvb').hidden = movimientoReducido(); // con «menos movimiento» no se anima nada: no hay qué apagar
$('#mvb').onclick = () => ponerMapaVivo(!mapaVivo.encendido);
