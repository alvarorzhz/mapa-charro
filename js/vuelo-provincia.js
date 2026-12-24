// De la capital a la provincia y vuelta, como un vuelo: la cámara se eleva, la ciudad se aleja hasta quedar en su sitio
// del mapa de la provincia y, al volver, baja otra vez a ella. En el móvil es un cambio de pantalla (View Transitions,
// ver .vuelo-provincia en estilos.css) a la vez que el minimapa se abre; en escritorio la capital no se va de su sitio
// y solo vuela el minimapa. Con «menos movimiento», el cambio de siempre.

const VUELO_PROVINCIA = 1000, // ms
  ALTURA_SALIDA = 0.14; // trozo de la provincia que se ve al salir de la ciudad

// El encuadre { x, y, w } entre dos, en el momento t (0 a 1). El ancho cambia en escala logarítmica, y el centro, al
// paso que el ancho: así la ciudad no se sale de la vista
function encuadreDeVuelo(desde, hasta, t) {
  const k = t * t * (3 - 2 * t),
    w = desde.w * Math.pow(hasta.w / desde.w, k),
    q = Math.abs(hasta.w - desde.w) < 1e-6 ? k : (w - desde.w) / (hasta.w - desde.w);
  return { x: desde.x + (hasta.x - desde.x) * q, y: desde.y + (hasta.y - desde.y) * q, w };
}

// El minimapa, pegado a la capital
function encuadreCapital({ aLienzo }, entera) {
  const [x, y] = aLienzo([plazaMayor().la, plazaMayor().lo]),
    w = entera.w * ALTURA_SALIDA;
  return { x: x - w / 2, y: y - (w * entera.h) / entera.w / 2, w };
}
// Dónde está la capital en el hueco del minimapa, en píxeles, para que la ciudad encoja hacia ahí
function origenDelVuelo({ aLienzo, vista }) {
  const [x, y] = aLienzo([plazaMayor().la, plazaMayor().lo]),
    { clientWidth: ancho, clientHeight: alto } = $('.pmf'),
    dentro = (n, tam) => (Math.min(1, Math.max(0, n)) * tam).toFixed(1) + 'px';
  return dentro((x - vista.x) / vista.w, ancho) + ' ' + dentro((y - vista.y) / vista.h, alto);
}

let vueloActual = null; // la transición del último vuelo
const CLASES_VUELO = ['vuelo-provincia', 'vuelo-sube', 'vuelo-baja'];
// Lo llaman los botones «Capital» y «Provincia» (vistas.js)
function volarA(pestana) {
  const sube = pestana == 'prov',
    raiz = document.documentElement,
    yaEsta = sube == (estadoApp.pestana == 'prov'),
    // Con una partida a medias, cambiarPestana pregunta antes
    enJuego = typeof juego != 'undefined' && juego.activo;
  if (yaEsta || enJuego || movimientoReducido()) return conTransicion(() => cambiarPestana(pestana));
  const enMovil = !esEscritorio() && !!document.startViewTransition && estadoApp.pestana != 'list';
  if (enMovil) {
    raiz.classList.remove(...CLASES_VUELO);
    raiz.classList.add('vuelo-provincia', sube ? 'vuelo-sube' : 'vuelo-baja');
    if (!sube) raiz.style.setProperty('--vuelo-origen', origenDelVuelo(vistaProvincia));
  }
  const cambio = () => {
    cambiarPestana(pestana);
    if (!sube) return;
    const { vista, volar } = vistaProvincia,
      final = { ...vista };
    raiz.style.setProperty('--vuelo-origen', origenDelVuelo(vistaProvincia));
    volar(encuadreCapital(vistaProvincia, final), final, VUELO_PROVINCIA);
  };
  conTransicion(cambio);
  if (!enMovil) return;
  // Si se vuelve a pulsar a medio vuelo, este acaba al empezar el otro: las clases ya son del otro
  const este = (vueloActual = transicionActual),
    quitar = () => vueloActual == este && raiz.classList.remove(...CLASES_VUELO);
  este.finished.then(quitar, quitar);
}
