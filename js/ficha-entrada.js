// Cómo entra una ficha: la foto sale volando desde su sitio en el mapa y crece hasta su hueco, y las curiosidades
// y leyendas van entrando una a una según se ven. Con «menos movimiento», nada de esto: todo sale ya puesto.

const VUELO_FOTO = 720, // ms
  ESPERA_FOTO = 700, // si la foto tarda más en cargar, sale con su fundido de siempre
  TAM_SALIDA_FOTO = 34, // px: el círculo del que sale
  ENTRE_CURIOSIDADES = 130; // ms entre una curiosidad y la siguiente

// Dónde cae en pantalla un punto de un mapa (SVG), o null si el mapa no está a la vista o el punto queda fuera de él
// (o del hueco por el que se ve)
function puntoEnPantalla(svg, x, y, hueco = svg) {
  const r = hueco && hueco.getBoundingClientRect(),
    matriz = r && r.width && svg.getScreenCTM();
  if (!matriz) return null;
  const p = new DOMPoint(x, y).matrixTransform(matriz);
  return p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom ? [p.x, p.y] : null;
}
// El centro de un municipio en el minimapa de la provincia, si está abierto
function municipioEnPantalla(m) {
  const camino = vistaProvincia && vistaProvincia.caminos.get(m);
  if (!camino) return null;
  const c = camino.getBBox();
  return puntoEnPantalla($('#pm'), c.x + c.width / 2, c.y + c.height / 2, $('.pmf'));
}

// El hueco de la foto entre la salida (un círculo en «punto») y su sitio final, en el momento k (0 a 1)
function huecoFotoVolando([px, py], r, k) {
  const entre = (a, b) => a + (b - a) * k,
    ancho = entre(TAM_SALIDA_FOTO, r.width),
    alto = entre(TAM_SALIDA_FOTO, r.height);
  return {
    x: entre(px, r.left + r.width / 2) - ancho / 2,
    y: entre(py, r.top + r.height / 2) - alto / 2,
    ancho,
    alto,
    radio: entre(TAM_SALIDA_FOTO / 2, 12)
  };
}

let fotoVolando = null; // { copia, marco } mientras vuela
function pararFotoVolando() {
  if (!fotoVolando) return;
  cancelAnimationFrame(fotoVolando.marco);
  fotoVolando.copia.remove();
  fotoVolando = null;
  $('#ph').classList.remove('volando');
}

// Lleva la foto de la ficha abierta desde el mapa hasta su hueco. donde() da el punto de salida en pantalla: se
// mira en cada fotograma porque la página puede estar subiendo hasta el mapa, igual que el hueco sube con la hoja
function volarFoto(donde) {
  pararFotoVolando();
  const foto = $('#ph');
  if (movimientoReducido() || foto.hidden || !donde()) return;
  const ruta = foto.getAttribute('src'),
    pedida = performance.now(),
    cargada = () => foto.complete && foto.naturalWidth;
  if (!cargada()) {
    foto.addEventListener(
      'load',
      () => {
        if (foto.getAttribute('src') == ruta && performance.now() - pedida < ESPERA_FOTO) despegar();
      },
      { once: true }
    );
    return;
  }
  despegar();

  function despegar() {
    let salida = donde();
    if (!salida || foto.hidden || !$('#sh').classList.contains('o')) return;
    pararFotoVolando();
    const copia = crear('img', 'foto-volando'),
      caja = document.querySelector('.sb'),
      inicio = performance.now(),
      vuelo = (fotoVolando = { copia, marco: 0 });
    copia.alt = '';
    copia.src = ruta;
    copia.setAttribute('aria-hidden', 'true');
    foto.classList.add('volando');
    document.body.append(copia);
    const paso = ahora => {
      const t = Math.min(1, Math.max(0, ahora - inicio) / VUELO_FOTO),
        k = 1 - Math.pow(1 - t * t * (3 - 2 * t), 1.4); // sale despacio, para que se vea de dónde, y frena al llegar
      if (t >= 1 || foto.getAttribute('src') != ruta || !$('#sh').classList.contains('o'))
        return pararFotoVolando();
      salida = donde() || salida;
      const hueco = huecoFotoVolando(salida, foto.getBoundingClientRect(), k),
        c = caja.getBoundingClientRect(),
        // Lo que no cabe en la ficha (los botones de abajo, la cabecera) la va tapando al llegar
        sobraArriba = Math.max(0, c.top - hueco.y) * k,
        sobraAbajo = Math.max(0, hueco.y + hueco.alto - c.bottom) * k;
      Object.assign(copia.style, {
        width: hueco.ancho + 'px',
        height: hueco.alto + 'px',
        transform: `translate(${hueco.x}px, ${hueco.y}px)`,
        clipPath: `inset(${sobraArriba}px 0 ${sobraAbajo}px 0 round ${hueco.radio}px)`
      });
      vuelo.marco = requestAnimationFrame(paso);
    };
    paso(inicio);
  }
}

// Las curiosidades y leyendas de la ficha abierta entran una a una, cada una cuando asoma. El texto está puesto
// desde el principio (para el lector de pantalla y por si no hay IntersectionObserver): solo se anima su llegada
let vigiaCuriosidades = null;
function entrarUnaAUna() {
  if (vigiaCuriosidades) vigiaCuriosidades.disconnect();
  vigiaCuriosidades = null;
  if (movimientoReducido() || typeof IntersectionObserver == 'undefined') return;
  const vigia = (vigiaCuriosidades = new IntersectionObserver(
    entradas =>
      entradas
        .filter(e => e.isIntersecting)
        .forEach((e, i) => {
          vigia.unobserve(e.target);
          e.target.animate(
            [
              { opacity: 0, transform: 'translateX(-14px)' },
              { opacity: 1, transform: 'none' }
            ],
            {
              duration: 460,
              delay: Math.min(i, 5) * ENTRE_CURIOSIDADES,
              easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
              fill: 'backwards'
            }
          );
        }),
    { root: document.querySelector('.sb') }
  ));
  document.querySelectorAll('#cu p, #ri p, #info p.curio').forEach(p => vigia.observe(p));
}

// Las dos cosas, tras mostrarFicha()
function animarEntradaFicha(donde) {
  volarFoto(donde);
  entrarUnaAUna();
}
