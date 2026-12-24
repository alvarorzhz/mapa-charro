// Pestaña Provincia: municipios, pedanías, minimapa, comarcas y buscador

// Marca de un municipio (los del alfoz que están en el mapa usan la de su zona) o de una clave
const estadoMunicipio = m => (m.z ? estadoApp.progreso.z[m.z] : (estadoApp.progreso.p || {})[m.k]);
const estadoClave = k => (estadoApp.progreso.p || {})[k];
const tienePedaniaPisada = m => m.P.some(p => estadoClave(p.k) == 'v');
// Color de un municipio en los mapas: v (He estado), w (Quiero ir), pv (alguna pedanía pisada) o ''.
// La capital cuenta como pisada si se ha estado en alguna zona del centro (capitalPisada).
const marcaDeMunicipio = (m, capitalPisada) => {
  const marca = m.cap ? (capitalPisada ? 'v' : '') : estadoMunicipio(m);
  return marca == 'v' || marca == 'w' ? marca : tienePedaniaPisada(m) ? 'pv' : '';
};

let puebloSeleccionado = null;
// Se construye la primera vez que se abre la pestaña:
//   { filas: [{ botones, el, grupo }], caminos: Map(municipio -> path), comarcas: [...], filtros, botonesSeleccion, encuadrar(m) }
let vistaProvincia = null;

// Marca o desmarca un pueblo (m<INE>) o una pedanía (p<INE>:<slug>). Pisar cualquiera marca también «Resto de la provincia».
function marcarEnProvincia(clave, marca, nombre) {
  apuntarTarea('marca'); // medicion.js
  conAvisoDeLogros(() => {
    estadoApp.progreso.p = estadoApp.progreso.p || {};
    estadoApp.progreso.gv = estadoApp.progreso.gv || [];
    if (estadoApp.progreso.p[clave] == marca) {
      const conGpsAntes = estadoApp.progreso.gv.includes(clave);
      delete estadoApp.progreso.p[clave];
      aviso(nombre + ': quitado de «' + (marca == 'v' ? 'He estado' : 'Quiero ir') + '»', {
        accion: [
          'Deshacer',
          () => {
            estadoApp.progreso.p[clave] = marca;
            if (conGpsAntes && !estadoApp.progreso.gv.includes(clave)) estadoApp.progreso.gv.push(clave);
            guardar();
            actualizar();
            if (typeof pintarBotonesFicha == 'function') pintarBotonesFicha();
            aviso('Recuperado: ' + nombre, { tipo: 'exito' });
          }
        ]
      });
    } else {
      estadoApp.progreso.p[clave] = marca;
      // Con GPS si estás en ese municipio (o en el municipio de esa pedanía)
      const conGps =
        ubicacionReciente() &&
        ubicacion.pid &&
        (ubicacion.pid == clave || clave.startsWith('p' + ubicacion.pid.slice(1) + ':'));
      if (marca == 'v' && conGps && !estadoApp.progreso.gv.includes(clave)) estadoApp.progreso.gv.push(clave);
      if (marca == 'v' && estadoApp.progreso.z.resto != 'v') {
        estadoApp.progreso.z.resto = 'v';
        pintarZona(zonaResto);
      }
      aviso(
        marca == 'v'
          ? conGps
            ? '¡Vítor! ' + nombre + ', con GPS'
            : '¡Vítor! ' + nombre
          : nombre + ': apuntado en «Quiero ir»',
        { tipo: 'exito' }
      );
      if (marca == 'v') tocarTamboril();
    }
    if (estadoApp.progreso.p[clave] != 'v')
      estadoApp.progreso.gv = estadoApp.progreso.gv.filter(x => x != clave);
    guardar();
    actualizar();
  });
}

function marcarMunicipio(m, marca) {
  if (m.z) {
    marcarZona(m.z, marca);
    actualizarProvincia();
  } else marcarEnProvincia(m.k, marca, m.n);
}

// Pareja de botones He estado / Quiero ir. leer() da la marca actual; marcar(marca) la cambia.
function crearBotonesMarcar(leer, marcar, nombre) {
  const caja = crear('span', 'qb');
  ESTADOS_MARCA.forEach(([marca, texto]) => {
    const b = crear('button', 'q', texto);
    b.dataset.s = marca;
    if (nombre) b.setAttribute('aria-label', texto + ': ' + nombre); // si no, el lector oye «He estado» 400 veces
    b.onclick = e => {
      e.stopPropagation();
      marcar(marca);
    };
    caja.appendChild(b);
  });
  caja._leer = leer;
  return caja;
}
function pintarBotonesMarcar(caja) {
  const marca = caja._leer();
  caja.querySelectorAll('.q').forEach(b => {
    b.className = 'q' + (marca == b.dataset.s ? ' on ' + marca : '');
    b.setAttribute('aria-pressed', marca == b.dataset.s);
  });
}
const botonesMunicipio = m =>
  crearBotonesMarcar(
    () => estadoMunicipio(m),
    marca => marcarMunicipio(m, marca),
    m.n
  );
const botonesPedania = p =>
  crearBotonesMarcar(
    () => estadoClave(p.k),
    marca => marcarEnProvincia(p.k, marca, p.n),
    p.n
  );

// --- Construcción de la pestaña ---------------------------------------------

// Minimapa de municipios con zoom y arrastre. Devuelve { caminos, encuadrar(m) }.
// Autovías, nacionales y la CL-517 (datos/carreteras-provincia.js) en una capa «capa» de un mapa de la
// provincia con la proyección aLienzo. Devuelve una función que pone los escudos (A-62…) a la escala «f»,
// para que no crezcan al acercar el mapa. «visto» es lo que se ve, si no es todo el viewBox.
function pintarCarreterasProvincia(capa, aLienzo) {
  const linea = l =>
    'M' +
    decodificarLinde(l)
      .map(q =>
        aLienzo(q)
          .map(v => v.toFixed(2))
          .join(' ')
      )
      .join('L');
  const orden = [...CARRETERAS_PROVINCIA].sort((a, b) => 'cna'.indexOf(a.t) - 'cna'.indexOf(b.t)),
    caminos = orden.map(c => c.l.map(linea).join(''));
  // Primero todos los bordes y luego los trazos, para que los cruces queden limpios
  orden.forEach((c, i) => crearSvg('path', { d: caminos[i], class: 'pmv-b ' + c.t }, capa));
  orden.forEach((c, i) => crearSvg('path', { d: caminos[i], class: 'pmv-t ' + c.t }, capa));
  // Un escudo por carretera en su tramo más largo: a mitad o, si ahí pisa otro escudo, los botones del
  // mapa o se sale de lo que se ve, en el primero de los otros sitios del tramo donde quepa (si no, no sale)
  const SITIOS_ESCUDO = [0.5, 0.35, 0.65, 0.2, 0.8],
    escudos = orden.map(c => {
      const P = c.l.map(decodificarLinde).sort((a, b) => b.length - a.length)[0],
        g = crearSvg('g', { class: 'pmv-e ' + c.t }, capa),
        w = c.ref.length * 5.4 + 8;
      crearSvg('rect', { x: -w / 2, y: -7, width: w, height: 14, rx: 3 }, g);
      crearSvg('text', { y: 3.3, 'text-anchor': 'middle' }, g).textContent = c.ref;
      crearSvg('title', {}, g).textContent = c.ref + ': ' + c.n;
      return { g, w, sitios: SITIOS_ESCUDO.map(t => aLienzo(P[Math.floor((P.length - 1) * t)])) };
    });
  return (f, visto) => {
    const svg = capa.ownerSVGElement,
      vb = visto ? { x: visto.x, y: visto.y, width: visto.w, height: visto.h } : svg && svg.viewBox.baseVal,
      matriz = svg && svg.getScreenCTM(),
      puestos = [],
      pisan = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
    // Los botones de zoom, en unidades del lienzo
    if (matriz && svg.parentNode)
      (svg.closest('.pmw') || svg.parentNode).querySelectorAll('.zb').forEach(el => {
        const r = el.getBoundingClientRect(),
          inv = matriz.inverse(),
          p1 = new DOMPoint(r.left, r.top).matrixTransform(inv),
          p2 = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
        if (r.width) puestos.push([p1.x, p1.y, p2.x, p2.y]);
      });
    const dentro = c =>
      !vb ||
      !vb.width ||
      (c[0] >= vb.x && c[1] >= vb.y && c[2] <= vb.x + vb.width && c[3] <= vb.y + vb.height);
    escudos.forEach(({ g, w, sitios }) => {
      const caja = ([x, y]) => [x - (w / 2 + 1) * f, y - 8 * f, x + (w / 2 + 1) * f, y + 8 * f],
        sitio = sitios.find(q => {
          const c = caja(q);
          return dentro(c) && !puestos.some(o => pisan(c, o));
        });
      g.style.display = sitio ? '' : 'none';
      if (!sitio) return;
      puestos.push(caja(sitio));
      g.setAttribute(
        'transform',
        `translate(${sitio[0].toFixed(2)} ${sitio[1].toFixed(2)}) scale(${f.toFixed(4)})`
      );
    });
  };
}

// Redibujar los 362 municipios en cada fotograma es lo que más cuesta, sobre todo en el iPhone. El SVG se dibuja con un
// margen alrededor de lo que se ve y, al arrastrar o pellizcar, se mueve con una transformación CSS la imagen ya
// pintada: solo se redibuja al salirse del margen, si la escala cambia bastante o al terminar.
const MARGEN_MINIMAPA = 0.25, // fracción del recuadro, por cada lado; la misma que en .pmf #pm (estilos.css)
  ESCALA_SIN_REDIBUJAR = 1.18; // cuánto se puede estirar o encoger la imagen ya pintada

// La transformación { x, y, k } (px y escala, desde la esquina del SVG) que enseña «vista» con lo dibujado para
// «pintada» en un recuadro de ancho × alto px, o null si hay que redibujar
function moverPintado(pintada, vista, ancho, alto) {
  const k = pintada.w / vista.w,
    M = MARGEN_MINIMAPA,
    cabe = (p, tamP, v, tamV) => v >= p - M * tamP - 1e-6 && v + tamV <= p + (1 + M) * tamP + 1e-6;
  if (
    k > ESCALA_SIN_REDIBUJAR ||
    k < 1 / ESCALA_SIN_REDIBUJAR ||
    !cabe(pintada.x, pintada.w, vista.x, vista.w) ||
    !cabe(pintada.y, pintada.h, vista.y, vista.h)
  )
    return null;
  return {
    x: ((pintada.x - vista.x - M * pintada.w) * ancho) / vista.w + M * ancho,
    y: ((pintada.y - vista.y - M * pintada.h) * alto) / vista.h + M * alto,
    k
  };
}

function construirMinimapa(contenedor) {
  const caja = crear('div', 'pmw'),
    marco = crear('div', 'pmf'); // el recuadro por el que se ve el mapa, que es más grande (MARGEN_MINIMAPA)
  caja.appendChild(marco);
  contenedor.appendChild(caja);
  const sv = crearSvg(
    'svg',
    { id: 'pm', role: 'img', 'aria-label': 'Mapa de los municipios de la provincia de Salamanca' },
    marco
  );
  const boton = (texto, etiqueta) => {
    const b = crear('button', '', texto);
    b.setAttribute('aria-label', etiqueta);
    return b;
  };
  const zb = crear(
    'div',
    'zb',
    boton('+', 'Acercar'),
    boton('−', 'Alejar'),
    boton('⌂', 'Ver toda la provincia')
  );
  zb.lastChild.title = 'Ver toda la provincia';
  // «Estoy aquí», con el mismo icono que el del mapa de la capital (ubicacion.js)
  const localizar = crear('button', 'pzl');
  localizar.setAttribute('aria-label', 'Estoy aquí: buscar mi pueblo');
  localizar.title = 'Estoy aquí';
  localizar.append(...[...$('#zl').childNodes].map(n => n.cloneNode(true)));
  localizar.onclick = () => pedirUbicacion(localizar, alLocalizarEnProvincia, mensajeUbicacionProvincia);
  zb.appendChild(localizar);
  const tresD = botonMapa3d(); // mapa-3d.js; fuera de Claude
  if (tresD) zb.appendChild(tresD);
  caja.appendChild(zb);
  const mensaje = crear('p', 'gm');
  mensaje.id = 'pgm';
  mensaje.hidden = true;
  contenedor.appendChild(mensaje);
  // Leyenda de las carreteras, debajo del mapa
  contenedor.appendChild(
    crear(
      'div',
      'pml',
      crear('span', 'a', 'Autovía'),
      crear('span', 'n', 'Nacional'),
      crear('span', 'c', 'CL-517 (a las Arribes)')
    )
  );

  // Proyección propia: toda la provincia en un lienzo de W x H
  const LON0 = -6.94,
    LAT0 = 41.3,
    K = 100,
    aLienzo = ([la, lo]) => [(lo - LON0) * 0.755 * K, (LAT0 - la) * K],
    W = 1.86 * 0.755 * K,
    H = 1.07 * K;
  const vista = { x: 0, y: 0, w: W, h: H };
  let pintada = null, // la vista con la que está dibujado el SVG
    lienzoVivo = null, // el de la nieve, la dehesa y las cigüeñas (mapa-vivo.js)
    recuadro = null, // sitio de lo que se ve en la pantalla, medido una vez por gesto
    marcoPendiente = 0,
    finGesto = 0;
  const medirRecuadro = () => {
    const r = marco.getBoundingClientRect();
    return {
      left: r.left + marco.clientLeft,
      top: r.top + marco.clientTop,
      width: marco.clientWidth,
      height: marco.clientHeight
    };
  };
  const limitar = () => {
    vista.w = Math.min(W, Math.max(W / 8, vista.w));
    vista.h = (vista.w * H) / W;
    vista.x = Math.max(0, Math.min(W - vista.w, vista.x));
    vista.y = Math.max(0, Math.min(H - vista.h, vista.y));
  };
  // El dibujo entero, con su margen
  const redibujar = () => {
    const M = MARGEN_MINIMAPA,
      { x, y, w, h } = vista;
    sv.style.transform = '';
    sv.setAttribute('viewBox', [x - M * w, y - M * h, (1 + 2 * M) * w, (1 + 2 * M) * h].join(' '));
    sv.classList.toggle('cerca', w < W * 0.999); // sin sombras, que son lo más caro (estilos.css)
    pintada = { ...vista };
    escalarEscudos((0.36 * w) / W, vista);
    escalarSeleccion((0.36 * w) / W);
    escalarPunto((0.36 * w) / W);
  };
  // Enseña la vista moviendo lo ya pintado, si se puede; los animales van con el mapa en el mismo fotograma
  const mostrar = () => {
    const { width, height } = recuadro || medirRecuadro(),
      t = pintada && moverPintado(pintada, vista, width, height);
    if (t)
      sv.style.transform = `translate(${t.x.toFixed(2)}px, ${t.y.toFixed(2)}px) scale(${t.k.toFixed(5)})`;
    else redibujar();
    if (lienzoVivo) pintarLienzoVivo(lienzoVivo);
  };
  const ajustar = () => {
    limitar();
    redibujar();
    if (lienzoVivo) pintarLienzoVivo(lienzoVivo);
  };
  const terminarMovimiento = () => {
    clearTimeout(finGesto);
    if (!recuadro) return;
    cancelAnimationFrame(marcoPendiente);
    marcoPendiente = 0;
    recuadro = null;
    ajustar();
  };
  // En los gestos, como mucho una vez por fotograma. Con la rueda no hay dedos que soltar: acaba con una pausa
  const ajustarPronto = () => {
    limitar();
    recuadro ||= medirRecuadro();
    marcoPendiente ||= requestAnimationFrame(() => {
      marcoPendiente = 0;
      mostrar();
    });
    clearTimeout(finGesto);
    if (!gestos.dedos) finGesto = setTimeout(terminarMovimiento, ESPERA_FIN_GESTO);
  };
  const zoom = (factor, cx = vista.x + vista.w / 2, cy = vista.y + vista.h / 2, poner = ajustar) => {
    const w = Math.min(W, Math.max(W / 8, vista.w / factor)),
      r = w / vista.w;
    vista.x = cx - (cx - vista.x) * r;
    vista.y = cy - (cy - vista.y) * r;
    vista.w = w;
    poner();
  };

  // Trama para los pueblos con marca «Quiero ir»
  const trama = crearSvg(
    'pattern',
    { id: 'ph2', width: 4, height: 4, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
    crearSvg('defs', {}, sv)
  );
  crearSvg('rect', { width: 4, height: 4, style: 'fill:var(--arena)' }, trama);
  crearSvg('rect', { width: 1.3, height: 4, style: 'fill:var(--oro);opacity:.6' }, trama);

  const capaMunicipios = crearSvg('g', { class: 'pmg' }, sv),
    capaComarcas = crearSvg('g', { style: 'pointer-events:none' }, sv);
  const trazo = anillos =>
    anillos
      .map(
        r =>
          'M' +
          r
            .map(q =>
              aLienzo(q)
                .map(v => v.toFixed(1))
                .join(' ')
            )
            .join('L') +
          'Z'
      )
      .join('');
  const caminos = new Map();
  PROVINCIA.m.forEach(m => {
    const p = crearSvg('path', { d: trazo(m.R), class: 'pmm' }, capaMunicipios);
    p.onclick = () => {
      if (gestos.arrastre <= UMBRAL_TOQUE) seleccionarPueblo(m);
    };
    caminos.set(m, p);
  });
  PROVINCIA.co.forEach(rs =>
    crearSvg('path', { d: trazo(rs.map(decodificarLinde)), class: 'pmc' }, capaComarcas)
  );
  // El municipio elegido, por encima de todo: relleno, borde con halo y su nombre (que no crece al acercar)
  const capaSeleccion = crearSvg('g', { class: 'pms', 'aria-hidden': 'true' }, sv);
  let etiquetaSeleccion = null;
  const escalarSeleccion = f =>
    etiquetaSeleccion &&
    etiquetaSeleccion.g.setAttribute(
      'transform',
      `translate(${etiquetaSeleccion.x.toFixed(2)} ${etiquetaSeleccion.y.toFixed(2)}) scale(${f.toFixed(4)})`
    );
  const resaltar = m => {
    capaSeleccion.textContent = '';
    etiquetaSeleccion = null;
    if (!m) return;
    const d = trazo(m.R);
    crearSvg('path', { d, class: 'pms-b' }, capaSeleccion);
    crearSvg('path', { d, class: 'pms-t' }, capaSeleccion);
    // El nombre, en el centro del trozo más grande del término
    const anillo = [...m.R].sort((a, b) => b.length - a.length)[0].map(aLienzo),
      xs = anillo.map(q => q[0]),
      ys = anillo.map(q => q[1]),
      g = crearSvg('g', { class: 'pms-e' }, capaSeleccion);
    crearSvg('text', { 'text-anchor': 'middle', y: 4 }, g).textContent = m.n;
    etiquetaSeleccion = {
      g,
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2
    };
    escalarSeleccion((0.36 * vista.w) / W);
  };
  // Punto azul de «Estoy aquí»: el círculo de precisión a escala y el punto del mismo tamaño en pantalla
  const capaPosicion = crearSvg('g', { class: 'pmp', 'aria-hidden': 'true' }, sv);
  let marcaPunto = null;
  const escalarPunto = f =>
    marcaPunto &&
    marcaPunto.g.setAttribute(
      'transform',
      `translate(${marcaPunto.x.toFixed(2)} ${marcaPunto.y.toFixed(2)}) scale(${f.toFixed(4)})`
    );
  const posicion = (la, lo, precision) => {
    capaPosicion.textContent = '';
    marcaPunto = null;
    if (la == null) return;
    const [x, y] = aLienzo([la, lo]);
    crearSvg(
      'circle',
      {
        cx: x,
        cy: y,
        r: Math.max(0.3, (precision / 1000) * 0.9), // 1 km ≈ 0,9 en este lienzo
        fill: 'var(--autovia)',
        'fill-opacity': 0.15,
        stroke: 'var(--autovia)',
        'stroke-opacity': 0.5,
        'stroke-width': '1px',
        'vector-effect': 'non-scaling-stroke'
      },
      capaPosicion
    );
    const g = crearSvg('g', {}, capaPosicion);
    crearSvg('circle', { r: 7, fill: 'var(--autovia)', class: 'mepulse' }, g);
    crearSvg('circle', { r: 5, fill: 'var(--autovia)', stroke: '#fff', 'stroke-width': 2 }, g);
    marcaPunto = { g, x, y };
    escalarPunto((0.36 * vista.w) / W);
  };
  const escalarEscudos = pintarCarreterasProvincia(
    crearSvg('g', { class: 'pmv', 'aria-hidden': 'true' }, sv),
    aLienzo
  );

  const [acercar, alejar, todo] = zb.querySelectorAll('button');
  acercar.onclick = () => zoom(1.6);
  alejar.onclick = () => zoom(1 / 1.6);
  todo.onclick = () => {
    vista.x = vista.y = 0;
    vista.w = W;
    ajustar();
  };
  const gestos = activarGestos(sv, {
    aPunto: (cx, cy) => {
      const r = recuadro || medirRecuadro();
      return [vista.x + ((cx - r.left) / r.width) * vista.w, vista.y + ((cy - r.top) / r.height) * vista.h];
    },
    zoom: (factor, x, y) => zoom(factor, x, y, ajustarPronto),
    mover: (fx, fy) => {
      vista.x -= fx * vista.w;
      vista.y -= fy * vista.h;
      ajustarPronto();
    },
    medir: () => recuadro || medirRecuadro(),
    alSoltar: terminarMovimiento,
    puedeMover: () => vista.w < W // con la provincia entera a la vista no hay nada que arrastrar
  });
  ajustar();
  // Ir de un encuadre a otro (vuelo-provincia.js); si se toca el mapa por el camino, se queda ahí
  let vuelo = 0;
  const pararVuelo = () => {
    if (!vuelo) return;
    cancelAnimationFrame(vuelo);
    vuelo = 0;
    ajustar(); // nítido, por si se para a medio camino
  };
  ['pointerdown', 'wheel'].forEach(que =>
    caja.addEventListener(que, pararVuelo, { capture: true, passive: true })
  );
  const volar = (desde, hasta, ms) => {
    pararVuelo();
    const inicio = performance.now(),
      paso = ahora => {
        const t = Math.min(1, Math.max(0, ahora - inicio) / ms);
        Object.assign(vista, encuadreDeVuelo(desde, hasta, t));
        limitar();
        if (t < 1) mostrar();
        else ajustar();
        vuelo = t < 1 ? requestAnimationFrame(paso) : 0;
      };
    paso(inicio);
  };
  // En invierno, nieve en las sierras; y cigüeñas (mapa-vivo.js, carga después)
  if (typeof animarMinimapa == 'function') lienzoVivo = animarMinimapa(sv, capaComarcas, vista, aLienzo);
  // Mantener pulsado un municipio: su vista previa (vista-previa.js, carga después)
  if (typeof activarVistaPreviaProvincia == 'function') activarVistaPreviaProvincia(sv, caminos);

  // Acerca el minimapa al municipio m (sin alejarlo si ya estaba cerca)
  const encuadrar = m => {
    const ps = m.R.flat().map(aLienzo),
      xs = ps.map(q => q[0]),
      ys = ps.map(q => q[1]),
      cx = (Math.min(...xs) + Math.max(...xs)) / 2,
      cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    pararVuelo();
    vista.w = Math.max(W / 6, vista.w > W / 3 ? W / 3 : vista.w);
    vista.h = (vista.w * H) / W;
    vista.x = cx - vista.w / 2;
    vista.y = cy - vista.h / 2;
    ajustar();
  };
  return { caminos, encuadrar, resaltar, posicion, vista, volar, volando: () => !!vuelo, aLienzo };
}

// Lista desplegable por comarcas, con cada municipio y sus pedanías
function construirComarcas(contenedor) {
  PROVINCIA.com.forEach((nombre, ci) => {
    const titulo = crear('summary'),
      cuerpo = crear('div'),
      det = crear('details', 'pcd', titulo, cuerpo);
    const municipios = PROVINCIA.m.filter(m => m.c == ci).sort((a, b) => a.n.localeCompare(b.n, 'es'));
    // Las tradiciones de la comarca (cultura.js), arriba del todo
    const cultura = culturaDeComarca(ci);
    if (cultura.length) {
      const nb = crear('div', 'nb cul-comarca', '🎭 Cultura y tradiciones: ');
      cultura.forEach(c => {
        const b = crear('button', '', c.n);
        b.onclick = () => abrirElementoCultura(c.id);
        nb.appendChild(b);
      });
      cuerpo.appendChild(nb);
    }
    municipios.forEach(m => {
      const grupo = crear('div', 'pg'),
        nombreBoton = crear('button', 'nm', m.n),
        fila = crear('div', 'pr', nombreBoton);
      nombreBoton.onclick = () => seleccionarPueblo(m, true);
      // Habitantes según el INE, con sus pedanías (datos/habitantes.js)
      nombreBoton.appendChild(crear('small', 'habm', conMiles(HABITANTES.m[m.ine]) + ' hab.'));
      if (m.cap) fila.appendChild(crear('small', 'mu', 'la capital: se marca por barrios en el mapa'));
      else {
        if (m.z) nombreBoton.appendChild(crear('small', 'tagm', 'en el mapa'));
        // La ficha se abre desde la misma fila, sin pasar por el minimapa (pueblos.js)
        const ficha = botonFichaFila(m);
        if (ficha) fila.appendChild(ficha);
        const botones = botonesMunicipio(m);
        fila.appendChild(botones);
        vistaProvincia.filas.push({ botones, el: fila, grupo, conFicha: !!ficha });
      }
      grupo.appendChild(fila);
      m.P.forEach(p => {
        const botones = botonesPedania(p),
          filaP = crear('div', 'pr pd', crear('span', 'nm', p.n), botones);
        vistaProvincia.filas.push({ botones, el: filaP, grupo });
        grupo.appendChild(filaP);
      });
      cuerpo.appendChild(grupo);
    });
    contenedor.appendChild(det);
    const habitantes = municipios.reduce((s, m) => s + HABITANTES.m[m.ine], 0);
    vistaProvincia.comarcas.push({ det, titulo, municipios, nombre, habitantes });
  });
}

function construirProvincia() {
  const caja = $('#pv');
  caja.textContent = '';
  vistaProvincia = { filas: [], comarcas: [] };
  const cabecera = crear('div', 'pvh');
  const buscar = Object.assign(crear('input'), {
    id: 'pq',
    type: 'search',
    placeholder: 'Buscar pueblo o pedanía...',
    autocomplete: 'off'
  });
  buscar.setAttribute('aria-label', 'Buscar pueblo o pedanía');
  const cuenta = crear('div', 'pcn');
  cuenta.id = 'pcn';
  cabecera.append(buscar, cuenta);
  caja.appendChild(cabecera);
  Object.assign(vistaProvincia, construirMinimapa(caja));

  const seleccion = crear('div', 'psb');
  seleccion.id = 'psb';
  const pista = crear('p', 'mu', 'Pulsa un municipio del mapa para verlo aquí.');
  pista.style.margin = '0';
  seleccion.appendChild(pista);
  caja.appendChild(seleccion);

  // Marcar en el mapa los pueblos con alguna tradición (cultura.js)
  const conCultura = crear('button', 'capa ver-cultura', '🎭 Pueblos con tradiciones');
  marcarInterruptor(conCultura, false);
  conCultura.onclick = () => {
    const si = conCultura.getAttribute('aria-pressed') != 'true';
    marcarInterruptor(conCultura, si);
    marcarPueblosConCultura(si);
  };
  caja.appendChild(conCultura);

  // Solo los pueblos con ficha: se marcan en el minimapa y la lista se queda solo con ellos
  const conFicha = crear(
    'button',
    'capa ver-fichas',
    '📖 Pueblos con ficha (' + Object.keys(PUEBLOS).length + ')'
  );
  marcarInterruptor(conFicha, estadoApp.soloConFicha);
  conFicha.onclick = () => {
    estadoApp.soloConFicha = !estadoApp.soloConFicha;
    marcarInterruptor(conFicha, estadoApp.soloConFicha);
    aplicarFiltroProvincia();
  };
  caja.appendChild(conFicha);

  vistaProvincia.filtros = crearBotonesFiltro(estadoApp.filtroProvincia, clave => {
    estadoApp.filtroProvincia = clave;
    aplicarFiltroProvincia();
  });
  caja.appendChild(vistaProvincia.filtros);

  const resultados = crear('div');
  resultados.id = 'prs';
  caja.appendChild(resultados);

  const lista = crear('div');
  lista.id = 'pcl';
  caja.appendChild(lista);
  construirComarcas(lista);

  caja.appendChild(
    crear(
      'p',
      'mu pvn',
      'Municipios, pedanías y anejos según el anexo de municipios de Wikipedia; comarcas tradicionales según Llorente Maldonado (1976), que no son oficiales. Lindes de OpenStreetMap, simplificadas.'
    )
  );
  $('#pq').addEventListener('input', buscarEnProvincia);
  actualizarProvincia();
}

// --- Uso ----------------------------------------------------------------------

// Muestra un municipio en la barra de selección; con encuadrar=true también acerca el minimapa
function seleccionarPueblo(m, encuadrar) {
  puebloSeleccionado = m;
  const barra = $('#psb');
  barra.textContent = '';
  // El nombre va en su propia línea (estilos.css): los datos, debajo, sin el «·» delante
  const detalle =
    PROVINCIA.com[m.c] +
    (m.P.length ? ' · ' + m.P.length + (m.P.length == 1 ? ' pedanía' : ' pedanías') : '');
  barra.appendChild(crear('div', 'pst', crear('b', '', m.n), crear('small', '', detalle)));
  // Habitantes según el INE, con las pedanías (pueblos.js carga después, pero esto solo se llama al usarla)
  barra.appendChild(
    crear(
      'p',
      'habitantes',
      '👥 ' +
        textoHabitantes(m) +
        (m.P.length ? ', contando ' + (m.P.length == 1 ? 'su pedanía' : 'sus pedanías') : '')
    )
  );
  if (ubicacionReciente() && ubicacion.pid == m.k) {
    const aqui = crear('p', 'here', 'Estás en el término de ' + m.n + '.');
    aqui.style.margin = '6px 0';
    barra.appendChild(aqui);
  }
  if (m.cap) {
    const nota = crear('p', 'mu', 'La capi se marca por barrios en la pestaña Mapa.');
    nota.style.margin = '4px 0 0';
    barra.appendChild(nota);
  } else {
    const botones = botonesMunicipio(m);
    botones.classList.add('big');
    barra.appendChild(botones);
    pintarBotonesMarcar(botones);
    vistaProvincia.botonesSeleccion = botones;
  }
  // pueblos.js carga después, pero esto solo se llama al usar la pestaña
  const ficha = botonFichaPueblo(m);
  if (ficha) barra.appendChild(ficha);
  // Sus tradiciones (cultura.js)
  const cultura = culturaDeMunicipio(m);
  if (cultura.length) {
    const nb = crear('div', 'nb cul-psb', '🎭 ');
    cultura.forEach(c => {
      const b = crear('button', '', c.n);
      b.onclick = () => abrirElementoCultura(c.id);
      nb.appendChild(b);
    });
    barra.appendChild(nb);
  }
  vistaProvincia.caminos.forEach((p, mm) => p.classList.toggle('sel', mm == m));
  vistaProvincia.resaltar(m);
  enlaceVista();
  if (encuadrar) {
    vistaProvincia.encuadrar(m);
    $('.pmf').scrollIntoView({ behavior: comoDesplazar(), block: 'center' });
  }
}

// Oculta las filas que no cumplen el filtro. Si una pedanía cumple y su municipio no, el municipio
// se deja visible pero atenuado (clase ctx) para dar contexto.
function aplicarFiltroProvincia() {
  if (!vistaProvincia) return;
  vistaProvincia.filtros
    .querySelectorAll('button')
    .forEach(b => marcarInterruptor(b, b.dataset.f == estadoApp.filtroProvincia));
  const gruposVisibles = new Set();
  vistaProvincia.filas.forEach(f => {
    const ok =
      cumpleFiltro(estadoApp.filtroProvincia, f.botones._leer()) && (!estadoApp.soloConFicha || f.conFicha);
    f.el.hidden = !ok;
    if (ok) gruposVisibles.add(f.grupo);
  });
  document.querySelectorAll('#pcl .pg').forEach(g => {
    g.hidden = !gruposVisibles.has(g);
    if (gruposVisibles.has(g)) {
      const filaMunicipio = g.firstChild;
      if (filaMunicipio.hidden) {
        filaMunicipio.hidden = false;
        filaMunicipio.classList.add('ctx');
      } else filaMunicipio.classList.remove('ctx');
    }
  });
  vistaProvincia.comarcas.forEach(c => {
    const alguno = [...c.det.querySelectorAll('.pg')].some(g => !g.hidden);
    c.det.hidden = !alguno;
    if ((estadoApp.filtroProvincia != 'all' || estadoApp.soloConFicha) && alguno) c.det.open = true;
  });
  vistaProvincia.caminos.forEach((p, m) =>
    p.classList.toggle('fic', estadoApp.soloConFicha && !!PUEBLOS[m.n])
  );
}

// Repinta botones, colores del minimapa, contadores y filtros
function actualizarProvincia() {
  if (!vistaProvincia) return;
  vistaProvincia.filas.forEach(f => pintarBotonesMarcar(f.botones));
  if (vistaProvincia.botonesSeleccion) pintarBotonesMarcar(vistaProvincia.botonesSeleccion);
  const capitalPisada = zonas.some(z => z.g < 5 && estadoApp.progreso.z[z.id] == 'v');
  vistaProvincia.caminos.forEach((p, m) => {
    const marca = marcaDeMunicipio(m, capitalPisada);
    // El elegido, al marcarlo, se llena de tinta (tinta.js)
    if (marca == 'v' && m == puebloSeleccionado && !p.classList.contains('v')) {
      const c = p.getBBox();
      extenderTinta(p, [c.x + c.width / 2, c.y + c.height / 2], () => estadoMunicipio(m) == 'v');
    }
    p.setAttribute('class', 'pmm' + (marca ? ' ' + marca : '') + (m == puebloSeleccionado ? ' sel' : ''));
  });
  const pueblosPisados = pueblos.filter(m => estadoMunicipio(m) == 'v').length,
    pedaniasPisadas = pedanias.filter(p => estadoClave(p.k) == 'v').length,
    porVisitar =
      pueblos.filter(m => estadoMunicipio(m) == 'w').length +
      pedanias.filter(p => estadoClave(p.k) == 'w').length;
  const cifras = [pueblosPisados, pedaniasPisadas].map(n => crear('span', 'cifra', String(n)));
  $('#pcn').replaceChildren(
    cifras[0],
    ' de ' + pueblos.length + ' pueblos y ',
    cifras[1],
    ' de ' + pedanias.length + ' pedanías pisados' + (porVisitar ? ', ' + porVisitar + ' por visitar' : '')
  );
  // Al sumar, la cifra rueda (cuentakilometros.js)
  const antes = vistaProvincia.pisados;
  vistaProvincia.pisados = [pueblosPisados, pedaniasPisadas];
  if (antes) cifras.forEach((c, i) => rodarCifras(c, antes[i], vistaProvincia.pisados[i]));
  vistaProvincia.comarcas.forEach(c => {
    const marcables = c.municipios.filter(m => !m.cap),
      pisados = marcables.filter(m => estadoMunicipio(m) == 'v').length;
    c.titulo.textContent = c.nombre + ' · ' + pisados + '/' + marcables.length;
    c.titulo.appendChild(crear('small', 'habc', conMiles(c.habitantes) + ' habitantes'));
  });
  aplicarFiltroProvincia();
  if ($('#pq').value) buscarEnProvincia();
  repintarMapa3d();
}

function buscarEnProvincia() {
  const q = normalizar($('#pq').value.trim()),
    resultados = $('#prs');
  resultados.textContent = '';
  $('#pcl').hidden = !!q;
  vistaProvincia.filtros.hidden = !!q;
  if (!q) return;
  const encontrados = [
    ...PROVINCIA.m.map(m => ({ m, n: m.n })),
    ...pedanias.map(p => ({ p, m: p.m, n: p.n }))
  ]
    .map(h => [normalizar(h.n).indexOf(q), h])
    .filter(a => a[0] >= 0)
    .sort((a, b) => a[0] - b[0] || a[1].n.length - b[1].n.length) // primero los que empiezan así, y los más cortos
    .slice(0, 40);
  if (!encontrados.length) {
    resultados.appendChild(crear('p', 'mu', 'Ningún pueblo ni pedanía con ese nombre.'));
    return;
  }
  encontrados.forEach(([, h]) => {
    const nombre = crear(
        'button',
        'nm',
        h.n,
        crear('small', '', h.p ? 'pedanía de ' + h.m.n : PROVINCIA.com[h.m.c])
      ),
      fila = crear('div', 'pr sr2', nombre);
    nombre.onclick = () => seleccionarPueblo(h.m, true);
    const ficha = h.p ? null : botonFichaFila(h.m);
    if (ficha) fila.appendChild(ficha);
    if (h.p || !h.m.cap) {
      const botones = h.p ? botonesPedania(h.p) : botonesMunicipio(h.m);
      pintarBotonesMarcar(botones);
      fila.appendChild(botones);
    }
    resultados.appendChild(fila);
  });
}
