// Rutas a pie: el camino en el mapa, paradas numeradas y navegación parada a parada.
// Datos en js/datos/rutas.js (RUTAS) y js/datos/tramos.js (TRAMOS_RUTAS). Las paradas son monumentos
// (se abre su ficha) o sitios propios (murales, bares…, con su propia ficha).
// Enlaces: #rutas (la lista), #ruta y #ruta/3 (la monumental), #ruta-murales y #ruta-murales/3 (las demás).

const VELOCIDAD_A_PIE = 4.2; // km/h, paseando
let rutaActiva = false;
let rutaElegida = 0; // índice en RUTAS de la ruta que se ve

const rutaActual = () => RUTAS[rutaElegida];
const tramosDe = r => TRAMOS_RUTAS[r.id] || [];
const metrosRuta = (r = rutaActual()) => tramosDe(r).reduce((s, t) => s + t.m, 0);
const minutosA = m => Math.max(1, Math.round((m / 1000 / VELOCIDAD_A_PIE) * 60));
const textoTiempo = min => (min < 60 ? min + ' min' : Math.floor(min / 60) + ' h ' + (min % 60) + ' min');
const hashRuta = (r = rutaActual()) => (r.id == 'monumental' ? 'ruta' : 'ruta-' + r.id);
const hashParada = (i, r = rutaActual()) => hashRuta(r) + '/' + (i + 1);

// Una parada como objeto común: { id, n, x, y, la, lo, monumento (si lo es), sitio (si es propio) }
function datosParada(p) {
  if (typeof p == 'string') {
    const m = buscarMonumento(p);
    return { id: p, n: m.n, x: m.x, y: m.y, la: m.la, lo: m.lo, monumento: m };
  }
  const [x, y] = proyectar(p.la, p.lo);
  return { id: p.id, n: p.n, x, y, la: p.la, lo: p.lo, sitio: p };
}

// --- Dibujo: una capa por ruta, solo se ve la elegida -----------------------------
const capaRuta = $('#ruta');
capaRuta.style.display = 'none';
const dibujosRutas = RUTAS.map((r, k) => {
  const g = crearSvg('g', { class: 'ruta-' + r.id }, capaRuta),
    // Cada tramo lleva debajo un borde blanco: así la ruta se ve sobre cualquier color, también sobre
    // las zonas pisadas, que son del mismo rojo
    trazos = tramosDe(r).map(t => {
      const d = 'M' + t.p.map(q => puntoTexto(proyectar(q[0], q[1]))).join('L'),
        borde = crearSvg('path', { d, class: 'rt-borde', 'vector-effect': 'non-scaling-stroke' }, g),
        trazo = crearSvg('path', { d, class: 'rt', 'vector-effect': 'non-scaling-stroke' }, g);
      return { borde, trazo };
    }),
    // Números de las paradas: junto al pictograma si es un monumento; si no, en el sitio y se pueden pulsar
    numeros = r.paradas.map((p, i) => {
      const d = datosParada(p),
        n = crearSvg('g', { class: 'rtn' + (d.sitio ? ' sitio' : '') }, g);
      crearSvg('circle', { r: 8 }, n);
      crearSvg('text', { y: 3.5, 'text-anchor': 'middle' }, n).textContent = i + 1;
      if (d.sitio) {
        crearSvg('title', {}, n).textContent = d.n;
        n.onclick = () => gestosMapa.arrastre <= UMBRAL_TOQUE && abrirParada(i, k);
      }
      return { g: n, x: d.x, y: d.y, sitio: !!d.sitio };
    });
  g.style.display = 'none';
  return { g, trazos, numeros };
});

// Llamada desde colocarMonumentos: números a tamaño fijo (arriba a la derecha del pictograma, o encima del sitio)
function colocarRuta(u) {
  if (!rutaActiva) return;
  const d = dibujosRutas[rutaElegida];
  d.numeros.forEach(n =>
    n.g.setAttribute(
      'transform',
      n.sitio
        ? escalaFija(n.x, n.y, u)
        : 'translate(' + (n.x + 12 * u).toFixed(3) + ' ' + (n.y - 12 * u).toFixed(3) + ') scale(' + u + ')'
    )
  );
  d.trazos.forEach((t, i) => {
    t.trazo.classList.toggle('act', i == estadoApp.paradaActual);
    t.borde.classList.toggle('act', i == estadoApp.paradaActual);
  });
  d.numeros.forEach((n, i) => n.g.classList.toggle('sel', i == estadoApp.paradaActual));
}

function activarRuta(si, k = rutaElegida) {
  pararRutaAnimada(); // ruta-animada.js
  rutaActiva = si;
  rutaElegida = k;
  capaRuta.style.display = si ? '' : 'none';
  document.body.classList.toggle('con-ruta', si); // las zonas pisadas se aclaran para que se vea la ruta
  dibujosRutas.forEach((d, i) => (d.g.style.display = si && i == k ? '' : 'none'));
  $('#rt').classList.toggle('on', si);
  $('#rt').setAttribute('aria-pressed', si);
  if (!si) estadoApp.paradaActual = -1;
  ajustarVista();
}

// Encuadra la ruta entera, con margen
function encuadrarRuta(r = rutaActual()) {
  const ps = tramosDe(r)
      .flatMap(t => t.p)
      .map(q => proyectar(q[0], q[1])),
    xs = ps.map(p => p[0]),
    ys = ps.map(p => p[1]),
    AR = proporcionMapa(),
    // En el móvil la ficha tapa la parte de abajo del mapa: la ruta tiene que caber en lo que queda a la vista
    aLaVista = esEscritorio() || !tamMapa.h ? 1 : Math.min(1, mapaVisiblePx() / tamMapa.h),
    ancho = Math.max(
      ANCHO_MINIMO * 1.2,
      Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) / AR / aLaVista) * 1.35
    );
  vistaMapa.w = ancho;
  vistaMapa.h = ancho * AR;
  vistaMapa.x = (Math.min(...xs) + Math.max(...xs)) / 2 - vistaMapa.w / 2;
  vistaMapa.y = (Math.min(...ys) + Math.max(...ys)) / 2 - (vistaMapa.h * aLaVista) / 2;
}

// Deja la ficha lista para un contenido propio (ni zona ni monumento)
function fichaLimpia(antetitulo, titulo) {
  estadoApp.zonaAbierta = null;
  olvidarMonumento();
  $('#here').hidden = true;
  $('#k').textContent = antetitulo;
  $('#nm').textContent = titulo;
  $('#hc').hidden = $('#hl').hidden = $('#mz').hidden = true;
  $('#cu').textContent = $('#ri').textContent = $('#eat').textContent = $('#ap').textContent = '';
  pintarFoto(null);
  const caja = $('#info');
  caja.textContent = '';
  caja.hidden = false;
  $('#nb').textContent = '';
  modoBotonesFicha('monumento');
  resaltarVia(null);
  return caja;
}
const cajaDatos = pares =>
  crear(
    'div',
    'datos',
    ...pares.map(([e, v]) => crear('div', 'dato', crear('small', '', e), crear('b', '', v)))
  );
const enlaceFuente = ([medio, url]) => {
  const a = crear('a', '', medio);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
};

// --- Seguimiento: «La he hecho» / «La quiero hacer» (progreso.j.rs) -------------------------------
const todasLasRutas = () => [...RUTAS, ...RUTAS_PROVINCIA];
const buscarRuta = id => todasLasRutas().find(r => r.id == id);
const estadoRuta = id => ((estadoApp.progreso.j || {}).rs || {})[id] || '';
const rutasHechas = () => todasLasRutas().filter(r => estadoRuta(r.id) == 'v');
function ponerEstadoRuta(id, s) {
  const j = (estadoApp.progreso.j = estadoApp.progreso.j || {});
  j.rs = { ...(j.rs || {}) };
  if (s) j.rs[id] = s;
  else delete j.rs[id];
  guardar();
  actualizar(); // el siguiente logro y su barra
  pintarBotonesFicha();
}
// Pulsar el botón marcado lo quita (con «Deshacer»); pulsar el otro cambia la marca
function marcarRuta(id, s) {
  apuntarTarea('marca'); // medicion.js
  conAvisoDeLogros(() => marcarRutaSinLogros(id, s)); // y anuncia los logros de rutas hechas
}
function marcarRutaSinLogros(id, s) {
  const antes = estadoRuta(id),
    n = buscarRuta(id).nombre;
  if (antes == s) {
    ponerEstadoRuta(id, '');
    aviso(n + ': quitada de «' + (s == 'v' ? 'La he hecho' : 'La quiero hacer') + '»', {
      accion: ['Deshacer', () => ponerEstadoRuta(id, s)]
    });
  } else {
    ponerEstadoRuta(id, s);
    aviso(s == 'v' ? '¡Vítor! Ruta hecha: ' + n : 'Apuntada para hacerla: ' + n, {
      tipo: s == 'v' ? 'exito' : 'info'
    });
    if (s == 'v') tocarTamboril();
  }
}
// La etiqueta de las tarjetas de la lista
const ETIQUETAS_RUTA = { v: '✔ La has hecho', w: '★ La quieres hacer' };
const etiquetaRuta = id =>
  estadoRuta(id) ? crear('span', 'marca-ruta m' + estadoRuta(id), ETIQUETAS_RUTA[estadoRuta(id)]) : null;
function abrirRutaPorId(id) {
  const k = RUTAS.findIndex(r => r.id == id);
  if (k >= 0) abrirRuta(k);
  else abrirRutaProvincia(RUTAS_PROVINCIA.findIndex(r => r.id == id));
}
function seguirRuta(id) {
  modoBotonesFicha('ruta');
  estadoApp.rutaSeguida = id;
  pintarBotonesFicha();
}

// --- Lista única de rutas (el botón «Rutas»): a pie por la ciudad y en coche por la provincia ---------
const FILTROS_RUTAS = [
  ['todas', 'Todas'],
  ['pie', 'A pie'],
  ['coche', 'Por la provincia']
];
// La foto de una ruta: la de su primera parada que tenga (monumento de la capital o parada de la provincia);
// si ninguna tiene, la del barrio de su primera parada (murales, tapas…)
function fotoDeRuta(r) {
  for (const p of r.paradas) {
    const foto = typeof p == 'string' ? fotoDeMonumento(buscarMonumento(p)) : p.foto;
    if (foto) return foto;
  }
  const primera = r.paradas[0];
  return (primera && typeof primera != 'string' && FOTOS[zonaDePunto(primera.la, primera.lo)]) || null;
}
const tarjetaRuta = (id, icono, nombre, detalle, resumen, abrir, foto) => {
  const b = crear(
    'button',
    'tarjeta-ruta',
    miniaturaFoto(foto, crear('span', 'icono', icono)),
    crear(
      'span',
      'texto',
      etiquetaRuta(id),
      crear('b', '', nombre),
      crear('small', '', detalle),
      crear('span', 'resumen', resumen)
    )
  );
  b.onclick = abrir;
  return b;
};
function abrirRutas() {
  activarRuta(false);
  const caja = fichaLimpia(todasLasRutas().length + ' rutas · a pie y en coche', 'Rutas');
  caja.appendChild(
    crear(
      'p',
      'hab',
      'A pie por la ciudad, parada a parada por calles y sin atrochar, o en coche por la provincia.'
    )
  );
  const filtros = crear('div', 'fl');
  FILTROS_RUTAS.forEach(([clave, texto]) => {
    const b = crear('button', clave == estadoApp.filtroRutas ? 'on' : '', texto);
    b.setAttribute('aria-pressed', clave == estadoApp.filtroRutas);
    b.onclick = () => {
      estadoApp.filtroRutas = clave;
      abrirRutas();
    };
    filtros.appendChild(b);
  });
  caja.appendChild(filtros);
  if (estadoApp.filtroRutas != 'coche') {
    caja.appendChild(crear('h3', '', 'A pie, por la ciudad'));
    const lista = crear('div', 'rutas');
    RUTAS.forEach((r, k) => {
      const m = metrosRuta(r);
      lista.appendChild(
        tarjetaRuta(
          r.id,
          r.icono,
          r.nombre,
          'Medio día · ' +
            r.paradas.length +
            ' paradas · ' +
            textoDistancia(m) +
            ' · ' +
            textoTiempo(minutosA(m)) +
            ' andando' +
            (perfilDe(r) ? ' · ' + dificultadRuta(m, perfilDe(r)).toLowerCase() : '') +
            (perfilDe(r) && perfilDe(r).escaleras.length ? ' · con escaleras' : ''),
          r.resumen,
          () => abrirRuta(k),
          fotoDeRuta(r)
        )
      );
    });
    caja.appendChild(lista);
  }
  if (estadoApp.filtroRutas != 'pie') {
    caja.appendChild(crear('h3', '', 'Por la provincia, en coche'));
    const lista = crear('div', 'rutas');
    RUTAS_PROVINCIA.forEach((r, k) =>
      lista.appendChild(
        tarjetaRuta(
          r.id,
          r.icono,
          r.nombre,
          DURACIONES[r.duracion] +
            ' · ' +
            r.tema +
            ' · ' +
            r.paradas.length +
            ' paradas · ' +
            kmProvincia(r) +
            ' km' +
            (esCircularProvincia(r) ? ' · circular' : ''),
          r.resumen,
          () => abrirRutaProvincia(k),
          fotoDeRuta(r)
        )
      )
    );
    caja.appendChild(lista);
  }
  $('#ap').textContent =
    'Caminos por calles y carreteras reales de OpenStreetMap. Los tiempos son orientativos y no cuentan las paradas.';
  estadoApp.fichaAlta = estadoApp.filtroRutas == 'coche'; // las de la provincia no usan el mapa de la capital
  mostrarFicha();
  enlaceFicha('rutas', 'Rutas');
}

// «Accesibilidad: …» con los tramos que tienen escaleras (por nombre de parada) o sin ellas
function textoAccesibilidad(r, perfil) {
  const nombre = id => datosParada(r.paradas.find(p => (typeof p == 'string' ? p : p.id) == id)).n;
  const conEscaleras = tramosDe(r).filter(t => tieneEscaleras(perfil, t));
  if (!conEscaleras.length)
    return 'Accesibilidad: OpenStreetMap no marca escaleras en el camino. El suelo (adoquín, losas) no está comprobado.';
  return (
    'Accesibilidad: hay escaleras ' +
    (conEscaleras.length == 1 ? 'en el tramo ' : 'en los tramos ') +
    conEscaleras
      .map(t => 'de ' + nombre(t.de) + ' a ' + nombre(t.a))
      .join(', ')
      .replace(/, (?=[^,]*$)/, ' y ') +
    '; con silla de ruedas o carrito, mejor buscar otro camino ahí.'
  );
}

// --- Resumen de una ruta --------------------------------------------------------------
function abrirRuta(k = rutaElegida) {
  activarRuta(true, k);
  const r = rutaActual(),
    total = metrosRuta(r),
    caja = fichaLimpia('Ruta a pie', r.nombre);
  estadoApp.paradaActual = -1;
  caja.appendChild(crear('p', 'hab', r.resumen));
  if (r.id == 'monumental')
    caja.appendChild(
      crear('p', 'mu', 'Para empezar, queda donde siempre: en el Toscano o debajo del reloj.')
    );
  const perfil = perfilDe(r);
  caja.appendChild(
    cajaDatos(
      [
        ['Distancia', textoDistancia(total)],
        ['Andando', textoTiempo(minutosA(total))],
        ['Paradas', String(r.paradas.length)],
        ['Dificultad', dificultadRuta(total, perfil)],
        ['Desnivel', textoDesnivel(perfil)],
        ['Recorrido', textoRecorrido(tramosDe(r))]
      ].filter(([, valor]) => valor)
    )
  );
  if (perfil) caja.appendChild(crear('p', 'mu', textoAccesibilidad(r, perfil)));
  const lista = crear('ol', 'paradas');
  r.paradas.forEach((p, i) => {
    const d = datosParada(p),
      tramo = tramosDe(r)[i],
      b = crear(
        'button',
        '',
        d.monumento ? iconoMonumento(d.monumento.tipo, 22) : null,
        crear('span', '', d.n),
        tramo
          ? crear(
              'small',
              '',
              textoDistancia(tramo.m) +
                ' hasta la siguiente' +
                (tieneEscaleras(perfil, tramo) ? ' · con escaleras' : '')
            )
          : null
      );
    b.onclick = () => abrirParada(i);
    lista.appendChild(crear('li', '', b));
  });
  caja.appendChild(lista);
  const ap = $('#ap');
  ap.append(
    'Camino por calles reales de OpenStreetMap. El tiempo es andando sin prisa, sin contar las paradas.'
  );
  if (perfil)
    ap.append(
      ' Desnivel con el modelo de elevación EU-DEM de 25 m (Copernicus), aproximado; escaleras según OpenStreetMap. Dificultad por distancia y subida: fácil hasta 3 km y 30 m, moderada hasta 6 km y 100 m.'
    );
  if (r.fuente) ap.append(' Fuente: ', enlaceFuente(r.fuente), '.');
  const empezar = crear('button', 'principal', 'Empezar la ruta');
  empezar.onclick = () => abrirParada(0);
  const cerca = crear('button', '', 'Empezar por la más cercana a mí');
  cerca.onclick = empezarPorLaMasCercana;
  const otras = crear('button', '', 'Ver todas las rutas');
  otras.onclick = abrirRutas;
  const quitar = crear('button', '', 'Quitar la ruta del mapa');
  quitar.onclick = () => {
    activarRuta(false);
    $('#x').click();
  };
  $('#nb').append(empezar, cerca, otras, quitar);
  encuadrarRuta(r);
  seguirRuta(r.id);
  mostrarFicha();
  animarRutaAPie(); // ruta-animada.js
  enlaceFicha(hashRuta(r), r.nombre);
}

// --- Cada parada ----------------------------------------------------------------------
function abrirParada(i, k = rutaElegida) {
  activarRuta(true, k);
  const d = datosParada(rutaActual().paradas[i]);
  if (d.monumento) abrirMonumento(d.id, i);
  else abrirSitio(d, i);
  animarRutaAPie(i); // llega andando desde la anterior
}

// Ficha de un sitio propio de una ruta (un mural, un bar…)
function abrirSitio(d, i) {
  const s = d.sitio,
    caja = fichaLimpia('', d.n);
  if (s.detalle) caja.appendChild(crear('p', 'hab', s.detalle));
  caja.appendChild(cajaDatos([['Dónde', s.dir]]));
  caja.appendChild(crear('p', 'curio', s.texto));
  const llegar = crear('a', 'llegar', 'Cómo llegar');
  llegar.href =
    'https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=;' + s.la + ',' + s.lo;
  llegar.target = '_blank';
  llegar.rel = 'noopener';
  // Su ficha en «Cultura y tradiciones», si la tiene
  if (s.cultura && elementoCultura(s.cultura)) {
    const c = elementoCultura(s.cultura),
      cul = crear('button', '', categoriaCultura(c.cat)[2] + ' ' + c.n + ': su historia');
    cul.onclick = () => abrirElementoCultura(c.id);
    $('#nb').append(cul);
  }
  // El barrio donde está, si cae dentro de un límite del mapa
  const idZona = zonaDePunto(s.la, s.lo);
  if (idZona) {
    const barrio = crear('button', '', 'Ver ' + buscarZona(idZona).n);
    barrio.onclick = () => abrirFicha(idZona);
    $('#nb').append(barrio);
  }
  $('#nb').append(llegar);
  $('#ap').append('Fuente: ', enlaceFuente(s.fuente), '.');
  estadoApp.visitaAbierta = { tipo: 'ru', ruta: rutaActual().id, id: d.id, n: d.n }; // para los logros (logros.js)
  modoBotonesFicha('visita');
  pintarNavegacionRuta(i);
  centrarMapaEn(d.x, d.y, Math.min(vistaMapa.w, 20));
  mostrarFicha();
  enlaceFicha(hashParada(i), d.n);
}

// Anterior / siguiente (también la llama abrirMonumento cuando el monumento se abre como parada)
function pintarNavegacionRuta(i) {
  const r = rutaActual(),
    paradas = r.paradas.map(datosParada);
  estadoApp.paradaActual = i;
  $('#k').textContent = r.nombre + ' · parada ' + (i + 1) + ' de ' + paradas.length;
  const nav = crear('div', 'navruta');
  if (i > 0) {
    const ant = crear('button', '', '← ' + paradas[i - 1].n);
    ant.onclick = () => abrirParada(i - 1);
    nav.appendChild(ant);
  }
  if (i < paradas.length - 1) {
    const t = tramosDe(r)[i],
      sig = crear(
        'button',
        'principal',
        'Siguiente: ' +
          paradas[i + 1].n +
          ' (' +
          textoDistancia(t.m) +
          ', ' +
          minutosA(t.m) +
          ' min' +
          (tieneEscaleras(perfilDe(r), t) ? ', con escaleras' : '') +
          ') →'
      );
    sig.onclick = () => abrirParada(i + 1);
    nav.appendChild(sig);
  } else
    nav.appendChild(
      crear('p', 'fin', '¡Fin de la ruta! Has recorrido ' + textoDistancia(metrosRuta(r)) + '.')
    );
  const resumen = crear('button', '', 'Ver toda la ruta');
  resumen.onclick = () => abrirRuta();
  nav.appendChild(resumen);
  $('#nb').prepend(nav);
}

// Con el GPS, abre la parada más cercana (fuera de Claude; dentro no hay permiso de ubicación)
function empezarPorLaMasCercana() {
  if (ubicacionBloqueada() || !navigator.geolocation || !window.isSecureContext) {
    aviso('Aquí no puedo usar tu ubicación: empiezo por la primera');
    abrirParada(0);
    return;
  }
  aviso('Buscando dónde estás…');
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: la, longitude: lo } = pos.coords,
        paradas = rutaActual().paradas.map(datosParada),
        distancias = paradas.map(d => distanciaKm(la, lo, d.la, d.lo)),
        i = distancias.indexOf(Math.min(...distancias));
      aviso(
        'La más cercana: ' + paradas[i].n + ', a ' + textoDistancia(Math.round(distancias[i] * 100) * 10)
      );
      abrirParada(i);
    },
    () => {
      aviso('No te he podido localizar: empiezo por la primera', { tipo: 'error' });
      abrirParada(0);
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
  );
}

// El botón abre la lista de rutas; si hay una en el mapa, la quita (y cierra su ficha si estaba abierta)
$('#rt').onclick = () => {
  if (estadoApp.pestana != 'map' && !esEscritorio()) cambiarPestana('map'); // en el móvil, la ruta se ve en el mapa
  if (!rutaActiva) return abrirRutas();
  const fichaDeRuta = $('#sh').classList.contains('o') && hashActual().split('/')[0].startsWith('ruta');
  activarRuta(false);
  if (fichaDeRuta) $('#x').click();
};
