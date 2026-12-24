// Luz del día: los mapas llevan la luz que hay ahora en Salamanca. Con el sol bajo se doran, de noche se oscurecen y en
// el de la capital se encienden las farolas, desde la Plaza Mayor hacia fuera. La altura del sol sale de posicionSol
// (hora-dorada.js). Son velos debajo de los nombres, los pictogramas y las marcas, para que se sigan leyendo. Va con el
// interruptor «Mapa vivo» (mapa-vivo.js). Para verlo a otra hora: ?luz=dia, ?luz=atardecer o ?luz=noche.
// Las farolas son un adorno: van repartidas por avenidas y calles de verdad, pero no son las que hay puestas.

const CLAVE_LUZ = 'charro-luz'; // lo mismo que ?luz=, guardado: lo usan las pruebas, para no depender de la hora
const ALTURAS_LUZ = { dia: 40, atardecer: 1.5, noche: -14 }; // grados del sol
const CADA_CUANTO_LUZ = 60000, // ms
  ENTRE_FAROLAS = 1.5, // unidades del mapa (unos 70 m)
  TANDAS_FAROLAS = 7; // se encienden por tandas

// Cuánto se ve cada velo (0 a 1) según la altura del sol, en grados, y si las farolas están encendidas
function luzDelDia(altura) {
  const rampa = (a, b) => Math.min(1, Math.max(0, (altura - a) / (b - a)));
  return {
    dorado: Math.min(rampa(11, 3), rampa(-7, -1)),
    noche: rampa(-1, -9),
    farolas: altura < -2.5
  };
}
function alturaSolAhora() {
  const fijada = new URLSearchParams(location.search).get('luz') || leerLocal(CLAVE_LUZ);
  return ALTURAS_LUZ[fijada] ?? posicionSol(new Date()).altura;
}

// --- Velos ------------------------------------------------------------------------
const velosLuz = []; // { dorado, noche } de cada mapa
function ponerVelosLuz(svg, encima) {
  const capa = crearSvg('g', { class: 'luz-dia', 'aria-hidden': 'true' }),
    velo = clase => crearSvg('rect', { class: clase, x: -2000, y: -2000, width: 6000, height: 6000 }, capa),
    v = { dorado: velo('luz-dorada'), noche: velo('luz-noche') };
  svg.insertBefore(capa, encima);
  velosLuz.push(v);
  return capa;
}

// --- Farolas de la capital -----------------------------------------------------------
// Un punto cada ENTRE_FAROLAS por las avenidas y por las calles del centro (las de las rutas a pie), sin repetir los que
// caen casi en el mismo sitio
function sitiosFarolas(lineas, separacion = ENTRE_FAROLAS) {
  const puestas = new Set(),
    farolas = [];
  lineas.forEach(P => {
    let falta = 0; // lo que queda hasta la siguiente
    for (let i = 1; i < P.length; i++) {
      const [x0, y0] = P[i - 1],
        [x1, y1] = P[i],
        largo = Math.hypot(x1 - x0, y1 - y0);
      let d = falta;
      for (; d < largo; d += separacion) {
        const x = x0 + ((x1 - x0) * d) / largo,
          y = y0 + ((y1 - y0) * d) / largo,
          hueco = Math.round(x / separacion) + ',' + Math.round(y / separacion);
        if (puestas.has(hueco)) continue;
        puestas.add(hueco);
        farolas.push([x, y]);
      }
      falta = d - largo;
    }
  });
  return farolas;
}
const capaLuzCapital = ponerVelosLuz(mapaSvg, $('#lim')),
  capaFarolas = crearSvg('g', { class: 'farolas' }, capaLuzCapital),
  plazaMayor = () => buscarMonumento('plazamayor');
let brilloPlaza = null; // las farolas se dibujan la primera vez que hacen falta
function dibujarFarolas() {
  const aMapa = P => P.map(q => proyectar(q[0], q[1])),
    farolas = sitiosFarolas([
      ...AVENIDAS.flatMap(a => a[2]).map(aMapa),
      ...Object.values(TRAMOS_RUTAS).flatMap(tramos => tramos.map(t => aMapa(t.p)))
    ])
      .map(([x, y]) => [x, y, Math.hypot(x - plazaMayor().x, y - plazaMayor().y)])
      .sort((a, b) => a[2] - b[2]),
    porTanda = Math.ceil(farolas.length / TANDAS_FAROLAS);
  const degradado = crearSvg('radialGradient', { id: 'brillo-plaza' }, capaFarolas);
  [
    [0, 0.95],
    [0.35, 0.5],
    [1, 0]
  ].forEach(([offset, opacidad]) =>
    crearSvg('stop', { offset, class: 'brillo-plaza', 'stop-opacity': opacidad }, degradado)
  );
  brilloPlaza = crearSvg(
    'circle',
    { class: 'plaza-encendida', r: 1, fill: 'url(#brillo-plaza)' },
    capaFarolas
  );
  for (let i = 0; i < TANDAS_FAROLAS; i++) {
    // Todas las de la tanda en un solo trazo: cada una es un punto redondo, con su halo debajo
    const d = farolas
        .slice(i * porTanda, (i + 1) * porTanda)
        .map(([x, y]) => `M${x.toFixed(2)} ${y.toFixed(2)}h.01`)
        .join(''),
      tanda = crearSvg('g', { class: 'tanda', style: '--i:' + i }, capaFarolas);
    ['halo', 'foco'].forEach(clase =>
      crearSvg('path', { d, class: clase, 'vector-effect': 'non-scaling-stroke' }, tanda)
    );
  }
  colocarFarolas();
}
// Desde recolocarSegunZoom (mapa-vista.js): más grandes cuanto más cerca, en píxeles
function colocarFarolas(u = ultimaEscala || vistaMapa.w / (tamMapa.w || 380)) {
  if (!brilloPlaza) return;
  capaFarolas.style.setProperty('--foco', (19 / Math.sqrt(vistaMapa.w)).toFixed(2) + 'px');
  brilloPlaza.setAttribute(
    'transform',
    `translate(${plazaMayor().x.toFixed(2)} ${plazaMayor().y.toFixed(2)}) scale(${Math.max(34 * u, 3).toFixed(3)})`
  );
}

// --- Ponerla ------------------------------------------------------------------------------
let luzPuesta = false; // hasta que se ha pintado el mapa: así se ve cómo cae la luz al abrir la app
function pintarLuz() {
  if (!luzPuesta) return;
  const luz = mapaVivoActivo() ? luzDelDia(alturaSolAhora()) : { dorado: 0, noche: 0, farolas: false };
  if (luz.farolas && !brilloPlaza) {
    dibujarFarolas();
    void capaFarolas.getBoundingClientRect(); // para que se vea cómo se encienden también la primera vez
  }
  velosLuz.forEach(v => {
    v.dorado.style.opacity = luz.dorado.toFixed(3);
    v.noche.style.opacity = luz.noche.toFixed(3);
  });
  capaFarolas.classList.toggle('encendidas', luz.farolas);
  mapaSvg.classList.toggle('de-noche', luz.farolas); // los límites entre barrios, en claro (estilos.css)
}
setTimeout(() => {
  luzPuesta = true;
  pintarLuz();
}, 700);
setInterval(() => document.visibilityState == 'visible' && pintarLuz(), CADA_CUANTO_LUZ);
document.addEventListener('visibilitychange', () => document.visibilityState == 'visible' && pintarLuz());
