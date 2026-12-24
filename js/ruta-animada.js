// Rutas que se dibujan: al abrir una ruta, el camino se traza solo y alguien lo recorre de parada en parada: un
// caminante en las rutas a pie (mapa de la capital) y un coche en las de la provincia (mapa de su ficha). Al abrir una
// parada, llega andando desde la anterior. Al acabar se va y el mapa queda como siempre. Con «menos movimiento»,
// nada de esto: la ruta sale ya dibujada.

const RUTA_POR_TRAMO = 700, // ms que se tarda, de media, en cada tramo
  RUTA_DURA = [3200, 9500], // y lo mínimo y lo máximo andando la ruta entera
  RUTA_EN_PARADA = 240, // ms parado en cada parada
  RUTA_HASTA_PARADA = 1900, // ms en llegar a una parada desde la anterior
  RUTA_ESPERA = 450; // ms antes de echar a andar, mientras sube la ficha

// --- Cálculos --------------------------------------------------------------------
// Cuándo se recorre cada tramo: más tiempo cuanto más largo, con un descanso en cada parada
function planDeRuta(
  metros,
  andando = Math.min(RUTA_DURA[1], Math.max(RUTA_DURA[0], metros.length * RUTA_POR_TRAMO))
) {
  const total = metros.reduce((s, m) => s + m, 0) || 1;
  let t = 0;
  const tramos = metros.map(m => {
    const desde = t,
      hasta = desde + (andando * m) / total;
    t = hasta + RUTA_EN_PARADA;
    return { desde, hasta };
  });
  return { tramos, dura: tramos.length ? tramos[tramos.length - 1].hasta : 0 };
}
// En qué tramo va en el momento t y cuánto lleva de él (0 a 1; 1 mientras descansa en la parada)
function momentoDeRuta({ tramos }, t) {
  const i = tramos.findIndex((x, k) => k == tramos.length - 1 || t < tramos[k + 1].desde),
    { desde, hasta } = tramos[i];
  return { tramo: i, k: hasta > desde ? Math.min(1, Math.max(0, (t - desde) / (hasta - desde))) : 1 };
}
// Un camino ([[x, y]…]) con lo que se lleva andado en cada punto, para cortarlo por donde toque
function medirCamino(P) {
  const andado = [0];
  for (let i = 1; i < P.length; i++)
    andado.push(andado[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { P, andado, largo: andado[andado.length - 1] };
}
// El camino hasta la fracción k: { P (los puntos ya andados), en: [x, y], hacia: el lado al que se va (1 o -1) }
function cortarCamino({ P, andado, largo }, k) {
  const hasta = largo * k;
  let i = andado.findIndex((a, n) => n && a >= hasta);
  if (i < 1) i = P.length - 1;
  const trozo = andado[i] - andado[i - 1],
    q = trozo ? Math.min(1, (hasta - andado[i - 1]) / trozo) : 1,
    [x0, y0] = P[i - 1],
    [x1, y1] = P[i],
    en = [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q];
  return { P: [...P.slice(0, i), en], en, hacia: x1 < x0 ? -1 : 1 };
}
const trazoCamino = P => 'M' + P.map(q => q.map(n => n.toFixed(2)).join(' ')).join('L');

// --- Quién la recorre ----------------------------------------------------------------
// Los dos miran a la derecha y tienen los pies (o las ruedas) en 0,0. mover(s): s, segundos andando (null, parado)
function crearCaminante(padre) {
  const g = crearSvg('g', { class: 'caminante' }, padre),
    cuerpo = crearSvg('g', {}, g);
  crearSvg('ellipse', { class: 'sombra', rx: 7, ry: 2.2 }, cuerpo);
  const baston = crearSvg('path', { class: 'baston' }, cuerpo),
    piernas = [0, 1].map(() => crearSvg('path', { class: 'pierna' }, cuerpo)),
    alto = crearSvg('g', {}, cuerpo);
  crearSvg('path', { class: 'chaqueta', d: 'M-4 -10V-17a4 4 0 0 1 8 0V-10Z' }, alto);
  crearSvg('path', { class: 'faja', d: 'M-4 -11.6H4V-8.8H-4Z' }, alto);
  crearSvg('circle', { class: 'cara', cx: 0.6, cy: -23, r: 3.3 }, alto);
  crearSvg(
    'path',
    {
      class: 'sombrero',
      d: 'M-7 -24.6Q0 -26.6 7.6 -24.6Q0 -22.8 -7 -24.6ZM-3 -25.4V-28.4Q0 -29.8 3.4 -28.4V-25.4Z'
    },
    alto
  );
  const mover = s => {
    const paso = s == null ? 0 : Math.sin(s * 11);
    piernas.forEach((p, i) => p.setAttribute('d', `M0 -9.5L${((i ? -1 : 1) * paso * 4.2).toFixed(2)} -0.4`));
    baston.setAttribute('d', `M3 -14.5L${(7 + paso * 2.4).toFixed(2)} -0.4`);
    alto.setAttribute('transform', `translate(0 ${(-Math.abs(paso) * 1.3).toFixed(2)})`);
  };
  mover(null);
  return { g, cuerpo, mover };
}
function crearCoche(padre) {
  const g = crearSvg('g', { class: 'coche-ruta' }, padre),
    cuerpo = crearSvg('g', {}, g);
  crearSvg('ellipse', { class: 'sombra', rx: 12, ry: 2.4 }, cuerpo);
  const alto = crearSvg('g', {}, cuerpo);
  crearSvg(
    'path',
    { class: 'carroceria', d: 'M-11 -3V-8Q-11 -9.5 -9 -9.6L-6 -14.4H3L7 -9.6Q11 -9.2 11 -6.5V-3Z' },
    alto
  );
  crearSvg(
    'path',
    { class: 'luna', d: 'M-6.8 -9.6L-4.8 -12.8H-1.8V-9.6ZM-0.4 -9.6V-12.8H2.2L4.8 -9.6Z' },
    alto
  );
  [-6, 6].forEach(cx => crearSvg('circle', { class: 'rueda', cx, cy: -2.6, r: 2.6 }, cuerpo));
  const mover = s =>
    alto.setAttribute('transform', `translate(0 ${s == null ? 0 : (Math.sin(s * 23) * 0.35).toFixed(2)})`);
  return { g, cuerpo, mover };
}

// --- La animación ----------------------------------------------------------------------
let rutaEnMarcha = null; // cómo acabar la que está en marcha
function pararRutaAnimada() {
  if (rutaEnMarcha) rutaEnMarcha();
}

// tramos: [{ P: puntos en el mapa, m: metros, lineas: [path…], llegada: el número de la parada donde acaba }]
// crearFigura(padre), padre, escala(): cuánto mide la figura en unidades del mapa por píxel
// dibujar: si el camino se va trazando (la ruta entera) o ya está dibujado (de una parada a la siguiente)
function recorrerRuta({ tramos, crearFigura, padre, escala, dibujar, dura }) {
  pararRutaAnimada();
  if (movimientoReducido() || !tramos.length || tramos.some(t => t.P.length < 2)) return;
  const caminos = tramos.map(t => medirCamino(t.P)),
    plan = planDeRuta(
      tramos.map(t => t.m),
      dura
    ),
    enteros = tramos.map(t => t.lineas.map(l => l.getAttribute('d'))),
    mapa = padre.ownerSVGElement || padre,
    figura = crearFigura(padre),
    inicio = performance.now() + RUTA_ESPERA;
  let marco = 0,
    pintado = 0,
    hechos = 0; // tramos ya andados
  const mostrar = (n, si) => n && (n.style.opacity = si ? '' : 0);
  if (dibujar)
    tramos.forEach(t => {
      t.lineas.forEach(l => (l.style.display = 'none'));
      mostrar(t.llegada, false);
    });
  const terminarTramo = i => {
    const { lineas, llegada } = tramos[i];
    lineas.forEach((l, n) => {
      l.setAttribute('d', enteros[i][n]);
      l.style.display = '';
    });
    mostrar(llegada, true);
  };
  const acabar = () => {
    cancelAnimationFrame(marco);
    rutaEnMarcha = null;
    if (dibujar) tramos.forEach((_, i) => terminarTramo(i));
    figura.g.remove();
  };
  rutaEnMarcha = acabar;
  const colocar = ([x, y], hacia) => {
    figura.g.setAttribute('transform', escalaFija(x, y, escala()));
    figura.cuerpo.setAttribute('transform', `scale(${hacia} 1)`);
  };
  // Al llegar a una parada, su número da un salto
  const llegar = i => {
    if (dibujar) terminarTramo(i);
    const n = tramos[i].llegada;
    if (n && n.firstElementChild)
      n.firstElementChild.animate(
        [{ transform: 'scale(0.2)' }, { transform: 'scale(1.6)' }, { transform: 'none' }],
        {
          duration: 420,
          easing: 'ease-out'
        }
      );
  };
  const paso = ahora => {
    if (!mapa.getClientRects().length) return acabar(); // ya no se ve: otra ficha u otra pestaña
    marco = requestAnimationFrame(paso);
    if (ahora - pintado < 28) return; // a unos 30 fotogramas por segundo: cada uno redibuja un trozo del mapa
    pintado = ahora;
    const t = Math.max(0, ahora - inicio);
    if (t >= plan.dura + 900) return acabar();
    const { tramo, k } = momentoDeRuta(plan, t),
      { P, en, hacia } = cortarCamino(caminos[tramo], k);
    while (hechos < tramo || (hechos == tramo && k == 1)) llegar(hechos++);
    if (dibujar && k > 0 && k < 1)
      tramos[tramo].lineas.forEach(l => {
        l.setAttribute('d', trazoCamino(P));
        l.style.display = '';
      });
    colocar(en, hacia);
    figura.mover(t > 0 && k < 1 ? t / 1000 : null);
    figura.g.style.opacity = Math.min(1, Math.max(0, (plan.dura + 900 - t) / 400)); // al final se desvanece
  };
  colocar(caminos[0].P[0], 1);
  marco = requestAnimationFrame(paso);
}

// --- A pie, en el mapa de la capital ------------------------------------------------------
// Por encima de los monumentos, para que no lo tapen
const capaCaminante = crearSvg('g', { id: 'caminante', 'aria-hidden': 'true', style: 'pointer-events:none' });
mapaSvg.insertBefore(capaCaminante, $('#me'));
// parada: la que se abre (llega desde la anterior); sin ella, la ruta entera
function animarRutaAPie(parada) {
  const r = rutaActual(),
    { trazos, numeros } = dibujosRutas[rutaElegida],
    tramos = tramosDe(r).map((t, i) => ({
      P: t.p.map(q => proyectar(q[0], q[1])),
      m: t.m,
      lineas: [trazos[i].borde, trazos[i].trazo],
      llegada: numeros[i + 1] && numeros[i + 1].g
    })),
    una = parada != null;
  recorrerRuta({
    tramos: una ? tramos.slice(Math.max(0, parada - 1), parada) : tramos,
    crearFigura: crearCaminante,
    padre: capaCaminante,
    escala: () => ultimaEscala || vistaMapa.w / (tamMapa.w || 380),
    dibujar: !una,
    dura: una ? RUTA_HASTA_PARADA : undefined
  });
}

// --- En coche, en el mapa de la ficha ------------------------------------------------------
// sv: el de mapaRutaProvincia, con su dibujo { lineas: [[borde, camino] de cada tramo], numeros: [el de cada parada], escala }
function animarRutaEnCoche(r, sv, parada) {
  const { dibujo } = sv,
    tramos = tramosProvincia(r).map((t, i) => ({
      P: t.p.map(aLienzoProvincia),
      m: t.m,
      lineas: dibujo.lineas[i],
      // Varias paradas del mismo pueblo comparten número: sale al llegar a la primera
      llegada: dibujo.numeros.indexOf(dibujo.numeros[i]) == i ? dibujo.numeros[i] : null
    })),
    una = parada != null;
  recorrerRuta({
    tramos: una ? tramos.slice(parada, parada + 1) : tramos,
    crearFigura: crearCoche,
    padre: sv,
    escala: () => dibujo.escala,
    dibujar: !una,
    dura: una ? RUTA_HASTA_PARADA : undefined
  });
}
