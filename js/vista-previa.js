// Vista previa al mantener pulsado un barrio o un pueblo, en el mapa de la capital y en el de la provincia:
// una tarjeta pequeña con el nombre, la foto, una curiosidad y si ya has estado, sin abrir la ficha.
// Tocar la tarjeta abre la ficha; tocar fuera, Escape o mover el mapa la cierran. Con el ratón sale también
// con el botón derecho. Si el dedo se mueve antes de tiempo es un arrastre del mapa y no sale nada; el toque
// corto sigue abriendo la ficha como siempre.

const ESPERA_PULSACION_LARGA = 480; // ms con el dedo quieto
const vistaPrevia = { caja: null, tragarClic: false, mapas: new Set() };

// Lo que enseña la tarjeta de una zona del mapa de la capital (barrio o pueblo de alrededor)
function datosVistaPreviaZona(z, marca = estadoApp.progreso.z[z.id]) {
  return {
    antetitulo: NOMBRES_GRUPOS[z.g],
    titulo: z.n,
    foto: FOTOS[z.id] || null,
    linea: (z.cur && z.cur[0]) || z.c || '',
    marca: marca || ''
  };
}

// Lo que enseña la de un municipio de la provincia: con ficha, su primera curiosidad; sin ella, sus habitantes
function datosVistaPreviaPueblo(m, marca = estadoMunicipio(m)) {
  const f = PUEBLOS[m.n],
    foto =
      (f && f.foto) ||
      (typeof fotoDePueblo == 'function' ? fotoDePueblo(paradasDeMunicipio(m), culturaDeMunicipio(m)) : null);
  return {
    antetitulo: m.cap ? 'La capital' : 'Pueblo · ' + PROVINCIA.com[m.c],
    titulo: m.n,
    foto: foto || null,
    linea:
      (f && f.cur && f.cur[0]) || (typeof textoHabitantes == 'function' && m.ine ? textoHabitantes(m) : ''),
    marca: marca || ''
  };
}

const TEXTO_MARCA_PREVIA = { v: '¡Vítor! Ya has estado', w: 'En «Quiero ir»', '': 'Aún sin pisar' };

function cerrarVistaPrevia() {
  const caja = vistaPrevia.caja;
  if (!caja) return;
  vistaPrevia.caja = null;
  caja.classList.add('fuera');
  setTimeout(() => caja.remove(), 180);
}

// datos: lo de arriba; abrir: qué hacer al tocarla; x, y: dónde está el dedo (la tarjeta sale encima)
function mostrarVistaPrevia(datos, abrir, x, y) {
  cerrarVistaPrevia();
  const estado = crear(
      'span',
      'vp-estado ' + (datos.marca || 'n'),
      datos.marca == 'v' ? dibujoVitor('vp-vitor') : null,
      TEXTO_MARCA_PREVIA[datos.marca]
    ),
    caja = crear(
      'button',
      'vista-previa' + (datos.foto ? '' : ' sin-foto'),
      datos.foto ? crear('span', 'vp-foto') : null,
      crear(
        'span',
        'vp-texto',
        crear('small', '', datos.antetitulo),
        crear('strong', '', datos.titulo),
        datos.linea ? crear('span', 'vp-linea', datos.linea) : null,
        crear('span', 'vp-pie', estado, crear('span', 'vp-ver', 'Ver ficha ›'))
      )
    );
  if (datos.foto) {
    const img = crear('img');
    img.alt = '';
    img.decoding = 'async';
    img.src = datos.foto[0];
    caja.querySelector('.vp-foto').append(img);
  }
  caja.type = 'button';
  caja.setAttribute('aria-label', datos.titulo + ': ' + TEXTO_MARCA_PREVIA[datos.marca] + '. Ver la ficha');
  caja.onclick = () => {
    cerrarVistaPrevia();
    abrir();
  };
  caja.style.visibility = 'hidden';
  document.body.append(caja);
  // Encima del dedo (si no cabe, debajo), sin salirse de la pantalla
  const ancho = caja.offsetWidth,
    alto = caja.offsetHeight,
    izquierda = Math.max(8, Math.min(innerWidth - ancho - 8, x - ancho / 2)),
    arriba = y - alto - 28 >= 8 ? y - alto - 28 : Math.min(innerHeight - alto - 8, y + 28);
  caja.style.left = izquierda + 'px';
  caja.style.top = Math.max(8, arriba) + 'px';
  caja.style.transformOrigin = x - izquierda + 'px ' + (y < arriba ? 0 : alto) + 'px';
  caja.style.visibility = '';
  vistaPrevia.caja = caja;
  try {
    if (navigator.vibrate) navigator.vibrate(12);
  } catch (e) {
    // sin vibración (dentro de marcos, sin gesto…): no hace falta
  }
}

// Mantener pulsado en «el»: buscar(destino del toque) da lo que hay debajo (o nada) y alPulsar(eso, x, y)
// enseña su vista previa. No toca los gestos del mapa (activarGestos): solo escucha.
function activarPulsacionLarga(el, buscar, alPulsar) {
  const punteros = new Set();
  let espera = null,
    inicio = null;
  const cancelar = () => {
    clearTimeout(espera);
    espera = null;
  };
  vistaPrevia.mapas.add(el);
  el.addEventListener('pointerdown', e => {
    punteros.add(e.pointerId);
    cancelar();
    if (punteros.size > 1 || e.button > 0) return;
    const objetivo = buscar(e.target);
    if (!objetivo) return;
    inicio = [e.clientX, e.clientY];
    espera = setTimeout(() => {
      espera = null;
      vistaPrevia.tragarClic = true; // el clic que llega al soltar no abre la ficha
      alPulsar(objetivo, inicio[0], inicio[1]);
    }, ESPERA_PULSACION_LARGA);
  });
  el.addEventListener('pointermove', e => {
    if (espera && Math.abs(e.clientX - inicio[0]) + Math.abs(e.clientY - inicio[1]) > UMBRAL_TOQUE)
      cancelar();
    // Si ya está abierta y el dedo arrastra el mapa, se quita de en medio
    else if (vistaPrevia.caja && punteros.size && inicio) {
      if (Math.abs(e.clientX - inicio[0]) + Math.abs(e.clientY - inicio[1]) > 3 * UMBRAL_TOQUE)
        cerrarVistaPrevia();
    }
  });
  const soltar = e => {
    punteros.delete(e.pointerId);
    cancelar();
  };
  el.addEventListener('pointerup', soltar);
  el.addEventListener('pointercancel', soltar);
  // Android saca el menú del navegador al mantener pulsado; con el ratón, el botón derecho enseña la vista previa
  el.addEventListener('contextmenu', e => {
    const objetivo = buscar(e.target);
    if (!objetivo) return;
    e.preventDefault();
    if (vistaPrevia.caja || espera) return;
    alPulsar(objetivo, e.clientX, e.clientY);
  });
}

// Tocar fuera la cierra (y si ese toque era en un mapa, no abre otra cosa); Escape también
addEventListener(
  'pointerdown',
  e => {
    vistaPrevia.tragarClic = false;
    if (!vistaPrevia.caja || vistaPrevia.caja.contains(e.target)) return;
    if ([...vistaPrevia.mapas].some(m => m.contains(e.target))) vistaPrevia.tragarClic = true;
    // Si ese toque empieza otra pulsación larga, la vista previa nueva sustituye a esta
    cerrarVistaPrevia();
  },
  true
);
addEventListener(
  'click',
  e => {
    if (!vistaPrevia.tragarClic) return;
    vistaPrevia.tragarClic = false;
    e.stopPropagation();
    e.preventDefault();
  },
  true
);
addEventListener('keydown', e => e.key == 'Escape' && cerrarVistaPrevia());
addEventListener('resize', cerrarVistaPrevia);

const sinVistaPrevia = () => typeof juego != 'undefined' && juego.activo; // en el juego, sería chivarse

// Mapa de la capital: los polígonos de las zonas
activarPulsacionLarga(
  mapaSvg,
  destino => (sinVistaPrevia() ? null : zonas.find(z => z.e == destino)),
  (z, x, y) => mostrarVistaPrevia(datosVistaPreviaZona(z), () => abrirFicha(z.id), x, y)
);

// Minimapa de la provincia (provincia.js lo llama al construirlo): caminos = Map(municipio → su path)
function activarVistaPreviaProvincia(svg, caminos) {
  const porCamino = new Map([...caminos].map(([m, p]) => [p, m]));
  activarPulsacionLarga(
    svg,
    destino => porCamino.get(destino),
    (m, x, y) =>
      mostrarVistaPrevia(
        datosVistaPreviaPueblo(m),
        () => (PUEBLOS[m.n] && !m.cap ? abrirPueblo(m) : seleccionarPueblo(m, true)),
        x,
        y
      )
  );
}
