// Utilidades comunes: proyección, textos, DOM, SVG, geometría y gestos

// --- Proyección y geometría -------------------------------------------------

// Pasa latitud/longitud a coordenadas del mapa de la ciudad (viewBox 0 0 400 480)
const proyectar = (la, lo) => [200 + (lo + 5.671) * 1850.2, 240 - (la - 40.985) * 2446.4];

// Lindes de la provincia: vienen como incrementos en milésimas de grado [dLat, dLon, dLat, dLon...]
const decodificarLinde = r => {
  const puntos = [];
  let la = 0,
    lo = 0;
  for (let i = 0; i < r.length; i += 2) {
    la += r[i];
    lo += r[i + 1];
    puntos.push([la / 1000, lo / 1000]);
  }
  return puntos;
};

// 1045 → «1.045», como se escriben las cifras (toLocaleString no pone el punto con cuatro cifras)
const conMiles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const puntoTexto = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1);
const puntoMedio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// Recorta el polígono P quedándose con la mitad más cercana a «a» que a «b» (para repartir zonas sin límite oficial)
function recortarSemiplano(P, a, b) {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2,
    nx = b[0] - a[0],
    ny = b[1] - a[1],
    lado = p => (p[0] - mx) * nx + (p[1] - my) * ny,
    resultado = [];
  for (let i = 0; i < P.length; i++) {
    const p = P[i],
      q = P[(i + 1) % P.length],
      fp = lado(p),
      fq = lado(q);
    if (fp <= 0) resultado.push(p);
    if (fp * fq < 0) {
      const t = fp / (fp - fq);
      resultado.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return resultado;
}

// ¿Está el punto (la, lo) dentro del polígono P de [lat, lon]?
const dentroDePoligono = (P, la, lo) => {
  let dentro = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i],
      b = P[j];
    if (a[0] > la != b[0] > la && lo < ((b[1] - a[1]) * (la - a[0])) / (b[0] - a[0]) + a[1]) dentro = !dentro;
  }
  return dentro;
};

// Distancia aproximada en km entre dos puntos cercanos (válida a la latitud de Salamanca)
const distanciaKm = (la1, lo1, la2, lo2) => Math.hypot((la1 - la2) * 111.2, (lo1 - lo2) * 84.2);

// --- Textos -----------------------------------------------------------------

// Minúsculas y sin tildes, para buscar
const normalizar = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Cuántas letras hay que cambiar, poner, quitar o cruzar (dos seguidas al revés) para pasar de a a b.
// Deja de contar al pasar de «tope» y devuelve tope + 1: así una palabra muy distinta cuesta poco.
function distanciaEdicion(a, b, tope = Infinity) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  let antes = null,
    fila = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    let menor = i;
    for (let j = 1; j <= b.length; j++) {
      const igual = a[i - 1] == b[j - 1];
      let d = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (igual ? 0 : 1));
      if (antes && i > 1 && j > 1 && a[i - 1] == b[j - 2] && a[i - 2] == b[j - 1])
        d = Math.min(d, antes[j - 2] + 1);
      nueva.push(d);
      menor = Math.min(menor, d);
    }
    if (menor > tope) return tope + 1;
    [antes, fila] = [fila, nueva];
  }
  return Math.min(fila[b.length], tope + 1);
}

// Erratas que se perdonan según lo larga que es la palabra buscada: ninguna hasta 3 letras,
// una hasta 5 y dos desde 6 («salamnca» → salamanca, «chamberri» → chamberí)
const erratasPermitidas = palabra => (palabra.length <= 3 ? 0 : palabra.length <= 5 ? 1 : 2);

// Erratas entre lo buscado y una palabra (ya normalizadas), contando también el principio de la palabra
// para lo que aún se está escribiendo («penarand» → peñaranda); null si son demasiadas
function erratasEntre(buscada, palabra) {
  const tope = erratasPermitidas(buscada);
  if (!tope) return palabra.startsWith(buscada) ? 0 : null;
  const d = Math.min(
    distanciaEdicion(buscada, palabra, tope),
    palabra.length > buscada.length
      ? distanciaEdicion(buscada, palabra.slice(0, buscada.length), tope)
      : Infinity
  );
  return d <= tope ? d : null;
}

const slug = s =>
  normalizar(s)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// --- Fechas ------------------------------------------------------------------
// Los días son siempre los de Salamanca, aunque el móvil esté en otra zona horaria: el reto del día, la
// agenda, la hora dorada y las rachas cambian de día a la vez para todos.
const ZONA_HORARIA = 'Europe/Madrid';
const partesEnSalamanca = (fecha, opciones) =>
  Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: ZONA_HORARIA, hourCycle: 'h23', ...opciones })
      .formatToParts(fecha)
      .map(p => [p.type, p.value])
  );
// El día de Salamanca de un momento, como 'AAAA-MM-DD'
function diaEnSalamanca(fecha = new Date()) {
  const p = partesEnSalamanca(fecha, { year: 'numeric', month: '2-digit', day: '2-digit' });
  return p.year + '-' + p.month + '-' + p.day;
}
const fechaHoy = () => diaEnSalamanca();
// Hoy en Salamanca como Date a las 00:00 de este navegador, para contar días y meses con getDate() y compañía
const hoyEnSalamanca = () => new Date(fechaHoy() + 'T00:00:00');
const sumarDias = (dia, n) => new Date(Date.parse(dia + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
// Un día 'AAAA-MM-DD' en español; a mediodía, para que ninguna zona horaria lo cambie de día
const textoFecha = (dia, opciones = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(dia + 'T12:00:00').toLocaleDateString('es-ES', opciones);

// --- Ajustes de este navegador (localStorage) ---------------------------------
// En modo privado, sin espacio o dentro de algunos visores localStorage falla: entonces se lee null y
// lo que se escribe se pierde sin más (son comodidades; el progreso tiene su propio aviso en estado.js)

const leerLocal = k => {
  try {
    return localStorage.getItem(k);
  } catch (e) {
    return null;
  }
};
// Con null (o undefined) borra la clave
const escribirLocal = (k, v) => {
  try {
    if (v == null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch (e) {
    // no se puede guardar: se sigue sin recordarlo
  }
};
// Lo guardado como JSON; si falta o está roto, «vacio»
const leerLocalJson = (k, vacio) => {
  try {
    return JSON.parse(leerLocal(k)) || vacio;
  } catch (e) {
    return vacio;
  }
};

// --- DOM y SVG --------------------------------------------------------------

const $ = s => document.querySelector(s);
const SVG_NS = 'http://www.w3.org/2000/svg';
const mapaSvg = $('#m');
const esEscritorio = () => matchMedia('(min-width:900px)').matches;
// La persona ha pedido menos animaciones en su sistema: los saltos de vista y desplazamientos van sin animar
const movimientoReducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const comoDesplazar = () => (movimientoReducido() ? 'auto' : 'smooth');
// Hace un cambio de pantalla con View Transitions (lo nuevo entra con muelle, ver estilos.css) donde el navegador
// las tiene y no se ha pedido menos movimiento; si no, el cambio va tal cual. Con transición, el cambio llega un
// fotograma después: transicionActual.updateCallbackDone dice cuándo (lo esperan las pruebas)
let transicionActual = null;
const conTransicion = cambio => {
  if (!document.startViewTransition || movimientoReducido()) return cambio();
  transicionActual = document.startViewTransition(cambio);
  transicionActual.ready.catch(() => {}); // si otro cambio la corta, el navegador la salta: no es un error
};

// Alto/ancho del mapa en pantalla
// Tamaño del mapa en pantalla, guardado para no forzar al navegador a medirlo en cada zoom
const tamMapa = { w: 0, h: 0 };
const medirMapa = () => {
  tamMapa.w = mapaSvg.clientWidth;
  tamMapa.h = mapaSvg.clientHeight;
};
const proporcionMapa = () => {
  if (!tamMapa.w) medirMapa();
  return tamMapa.w && tamMapa.h ? tamMapa.h / tamMapa.w : 1.2;
};

// Crea un elemento HTML: crear('p', 'mu', 'texto') o crear('div', 'er', hijo1, hijo2...)
function crear(etiqueta, clase, ...hijos) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  e.append(...hijos.filter(h => h != null && h !== ''));
  return e;
}

// Microanimación de una vez (subir una cifra, un latido): pone la clase y la quita al acabar, para poder
// repetirla. Con «menos movimiento» el CSS apaga las animaciones y no se ve nada
function animarUnaVez(elemento, clase) {
  if (!elemento) return;
  elemento.classList.remove(clase);
  void elemento.offsetWidth; // reinicia la animación si ya estaba puesta
  elemento.classList.add(clase);
  elemento.addEventListener('animationend', () => elemento.classList.remove(clase), { once: true });
}

// Miniatura de una foto ([ruta, pie] o nada) para las filas de las listas. «sello» (un nodo, opcional)
// va en una esquina; sin foto queda solo el sello, en grande
function miniaturaFoto(foto, sello) {
  const caja = crear('span', 'miniatura' + (foto ? '' : ' sin-foto'), sello);
  caja.setAttribute('aria-hidden', 'true');
  if (foto) {
    const img = crear('img');
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = foto[0];
    caja.prepend(img);
  }
  return caja;
}

// El vítor de la app (el mismo del arranque, index.html): V, I, T, R, O y C, cada trazo con su turno (--i) para
// pintarse en orden con stroke-dashoffset. Lo usan el aviso de «¡Vítor!», el sello de la ficha y la vista previa
const TRAZOS_VITOR = [
  'M14 22 50 112 86 22',
  'M50 112V10',
  'M33 10h34',
  'M50 18h9a11 11 0 0 1 0 22h-9m7 0 10 19',
  'M41 68a9 9 0 1 0 18 0a9 9 0 1 0-18 0',
  'M61 54a17 17 0 1 0 0 28'
];
function dibujoVitor(clase = '') {
  const svg = crearSvg('svg', {
    class: 'vitor-dibujo ' + clase,
    viewBox: '0 0 100 120',
    'aria-hidden': 'true'
  });
  TRAZOS_VITOR.forEach((d, i) => crearSvg('path', { d, pathLength: 1, style: '--i:' + i }, svg));
  return svg;
}

// Carga un script de otra web (cdnjs, gstatic) solo si es exactamente el esperado: «integridad» es su huella
// (SRI, sha384); si el archivo cambia, el navegador no lo ejecuta y la promesa falla
const cargarScriptExterno = (src, integridad) =>
  new Promise((bien, mal) => {
    if (!/^sha(256|384|512)-[A-Za-z0-9+/]+=*$/.test(integridad || ''))
      return mal(new Error('Sin huella SRI para ' + src));
    const s = document.createElement('script');
    s.src = src;
    s.integrity = integridad;
    s.crossOrigin = 'anonymous';
    s.referrerPolicy = 'no-referrer';
    s.onload = bien;
    s.onerror = () => {
      s.remove();
      mal(new Error('No se pudo cargar ' + src));
    };
    document.head.appendChild(s);
  });

// Crea un elemento SVG con sus atributos y lo cuelga de «padre»
const crearSvg = (etiqueta, atributos, padre) => {
  const e = document.createElementNS(SVG_NS, etiqueta);
  for (const k in atributos) e.setAttribute(k, atributos[k]);
  if (padre) padre.appendChild(e);
  return e;
};

// Mensaje breve abajo de la pantalla (arriba tapaba los botones del mapa con la ficha abierta) y, con una
// ficha abierta, encima de sus botones. opciones:
//   tipo: 'info' (por defecto), 'exito', 'logro' o 'error' (cada uno con su color; el de error dura más
//         y lo anuncian antes los lectores de pantalla)
//   discreto: más pequeño y un poco más rato (avisos que no vienen de algo que acabas de hacer)
//   accion: [texto, alPulsar] para un botón dentro del aviso, como «Deshacer» (dura 10 s y no se va
//           mientras el ratón o el foco están encima)
// Se acepta aviso(texto, true) como discreto, como antes.
let temporizadorAviso, ocultarAviso;
// Dónde se pone el aviso para no tapar nada de abajo: encima de la ficha abierta en el móvil (sobre el
// mapa, no sobre su foto ni su texto), encima de su fila de botones en el escritorio y encima de la
// tarjeta del primer paseo si está abajo, y encima de la leyenda del mapa si está donde iría. Devuelve el `bottom` en px, o '' para dejar el de estilos.css.
const alturaLibreAviso = () => {
  const techos = [],
    visible = el => el && el.offsetHeight && el.getBoundingClientRect(),
    ficha = $('#sh').classList.contains('o') && $('#sh'),
    caja = innerWidth < 900 ? visible(ficha) : visible(ficha && $('#sh .bt')),
    paseo = visible($('#paseo'));
  if (caja && caja.top > 60) techos.push(caja.top);
  else if (ficha && visible($('#sh .bt'))) techos.push(visible($('#sh .bt')).top);
  if (paseo && paseo.top > innerHeight / 2) techos.push(paseo.top);
  // La cartela de la leyenda del mapa, si está abajo del todo, donde iría el aviso
  const leyenda = visible($('.leyenda-mini'));
  if (leyenda && leyenda.bottom > innerHeight - 80 && leyenda.top < innerHeight) techos.push(leyenda.top);
  const arriba = Math.min(...techos.filter(y => y > 0 && y < innerHeight));
  return arriba < innerHeight ? innerHeight - arriba + 10 + 'px' : '';
};
const aviso = (texto, opciones = {}) => {
  if (opciones === true) opciones = { discreto: true };
  const { tipo = 'info', discreto = false, accion = null } = opciones,
    t = $('#ts'),
    clase = tipo + (discreto ? ' discreto' : ''),
    ocultar = () => {
      t.className = clase;
      const b = t.querySelector('button');
      if (b) b.remove(); // que no se quede un botón invisible al que se llegue con el tabulador
    };
  t.textContent = '';
  // Al marcar «He estado» (y en los demás «¡Vítor!»), el vítor se pinta a trazos al lado del texto
  if (tipo == 'exito' && texto.startsWith('¡Vítor!')) t.append(dibujoVitor('vitor-aviso'));
  t.append(crear('span', '', texto));
  if (accion) {
    const b = crear('button', '', accion[0]);
    b.onclick = () => {
      clearTimeout(temporizadorAviso);
      ocultar();
      accion[1]();
    };
    t.append(b);
  }
  t.style.bottom = alturaLibreAviso();
  t.setAttribute('role', tipo == 'error' ? 'alert' : 'status');
  t.className = 'on ' + clase + (accion ? ' con-accion' : '');
  clearTimeout(temporizadorAviso);
  ocultarAviso = ocultar;
  temporizadorAviso = setTimeout(ocultar, accion ? 10000 : tipo == 'error' ? 4000 : discreto ? 3500 : 2000);
};
// Un aviso con botón no se va mientras el ratón o el foco están en él; al salir, quedan 4 s
{
  const parar = () => $('#ts').classList.contains('con-accion') && clearTimeout(temporizadorAviso),
    seguir = () => {
      if (!$('#ts').classList.contains('con-accion') || $('#ts').contains(document.activeElement)) return;
      clearTimeout(temporizadorAviso);
      temporizadorAviso = setTimeout(ocultarAviso, 4000);
    };
  $('#ts').addEventListener('pointerenter', parar);
  $('#ts').addEventListener('focusin', parar);
  $('#ts').addEventListener('pointerleave', seguir);
  $('#ts').addEventListener('focusout', () => setTimeout(seguir));
}

// Botón que se enciende y se apaga (capas del mapa)
const marcarInterruptor = (boton, encendido) => {
  boton.classList.toggle('on', encendido);
  boton.setAttribute('aria-pressed', encendido);
};

// Fila de botones de filtro (Todos / He estado / Quiero ir / Sin pisar)
const FILTROS = [
  ['all', 'Todos'],
  ['v', 'He estado'],
  ['w', 'Quiero ir'],
  ['n', 'Sin pisar']
];
// ¿Una marca ('v', 'w' o nada) pasa el filtro?
const cumpleFiltro = (filtro, marca) => filtro == 'all' || (filtro == 'n' ? !marca : marca == filtro);
function crearBotonesFiltro(actual, alElegir) {
  const fila = crear('div', 'fl');
  // Para el lector: «Mostrar» y el filtro elegido pulsado (los botones de cada fila se llaman igual)
  fila.setAttribute('role', 'group');
  fila.setAttribute('aria-label', 'Mostrar');
  FILTROS.forEach(([clave, texto]) => {
    const b = crear('button', clave == actual ? 'on' : '', texto);
    b.setAttribute('aria-pressed', clave == actual);
    b.dataset.f = clave;
    b.onclick = () => alElegir(clave);
    fila.appendChild(b);
  });
  return fila;
}

// --- Hoja que se arrastra con el dedo (la ficha en el móvil) -----------------
// A qué altura se queda la hoja al soltarla: alto = píxeles que asoma ahora, velocidad = px/ms del dedo
// (positiva hacia abajo), paradas = alturas posibles de menor a mayor (0 = cerrada). Con un gesto rápido
// va a la siguiente parada en esa dirección; si no, a la más cercana a donde llegaría por la inercia.
const VELOCIDAD_LANZAR = 0.4;
function paradaAlSoltar(alto, velocidad, paradas) {
  if (velocidad <= -VELOCIDAD_LANZAR) return paradas.find(p => p > alto + 4) ?? paradas[paradas.length - 1];
  if (velocidad >= VELOCIDAD_LANZAR) return [...paradas].reverse().find(p => p < alto - 4) ?? paradas[0];
  const destino = alto - velocidad * 200;
  return paradas.reduce((a, b) => (Math.abs(b - destino) < Math.abs(a - destino) ? b : a));
}

// --- Gestos sobre un mapa SVG -----------------------------------------------
// Arrastrar con un dedo o el ratón, pellizcar con dos dedos y rueda del ratón.
//   aPunto(clientX, clientY) -> [x, y] en coordenadas del mapa
//   zoom(factor, x, y)       acerca (factor > 1) o aleja alrededor de (x, y)
//   mover(fx, fy)            desplaza el mapa una fracción fx/fy de su ancho/alto en pantalla
//   puedeMover()             false si el mapa no se puede arrastrar ahora
//   medir()                  rectángulo del mapa en pantalla (por defecto, el del elemento)
//   rueda(deltaPx, x, y)     opcional: qué hacer con la rueda (si no, zoom a saltos)
//   alTocar()                opcional: al apoyar un dedo (p. ej. para parar una animación)
//   alSoltar(vx, vy)         opcional: al levantar el último dedo, con la velocidad del arrastre en px/ms
// Devuelve { arrastre, dedos }: arrastre = píxeles movidos desde que se pulsó (para no tomar un
// arrastre por un toque, ver UMBRAL_TOQUE) y dedos = punteros apoyados ahora.
const UMBRAL_TOQUE = 6;
function activarGestos(
  el,
  {
    aPunto,
    zoom,
    mover,
    puedeMover = () => true,
    medir = () => el.getBoundingClientRect(),
    rueda,
    alTocar,
    alSoltar
  }
) {
  const punteros = new Map(),
    gestos = { arrastre: 0, dedos: 0 };
  let muestras = []; // últimos movimientos { t, dx, dy } para calcular la velocidad al soltar
  el.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const [x, y] = aPunto(e.clientX, e.clientY),
        delta = e.deltaY * (e.deltaMode == 1 ? 16 : e.deltaMode == 2 ? 400 : 1);
      if (rueda) rueda(delta, x, y);
      else zoom(delta < 0 ? 1.25 : 1 / 1.25, x, y);
    },
    { passive: false }
  );
  el.addEventListener('pointerdown', e => {
    punteros.set(e.pointerId, [e.clientX, e.clientY]);
    gestos.dedos = punteros.size;
    gestos.arrastre = 0;
    muestras = [];
    if (alTocar) alTocar();
  });
  el.addEventListener('pointermove', e => {
    if (!punteros.has(e.pointerId)) return;
    const antes = punteros.get(e.pointerId),
      ahora = [e.clientX, e.clientY];
    if (punteros.size == 2) {
      // Pellizco: el punto del mapa que estaba entre los dedos sigue entre los dedos, acercándose
      // o alejándose según cambia su separación, y moviéndose con ellos
      const otro = [...punteros.entries()].find(a => a[0] != e.pointerId)[1],
        dAntes = Math.hypot(antes[0] - otro[0], antes[1] - otro[1]),
        dAhora = Math.hypot(ahora[0] - otro[0], ahora[1] - otro[1]),
        medioAntes = [(antes[0] + otro[0]) / 2, (antes[1] + otro[1]) / 2],
        medioAhora = [(ahora[0] + otro[0]) / 2, (ahora[1] + otro[1]) / 2];
      if (dAntes > 0 && dAhora > 0) {
        const [x, y] = aPunto(medioAntes[0], medioAntes[1]);
        zoom(dAhora / dAntes, x, y);
        const r = medir();
        mover((medioAhora[0] - medioAntes[0]) / r.width, (medioAhora[1] - medioAntes[1]) / r.height);
      }
      gestos.arrastre = UMBRAL_TOQUE + 3;
      muestras = [];
    } else if (punteros.size == 1) {
      const dx = ahora[0] - antes[0],
        dy = ahora[1] - antes[1];
      gestos.arrastre += Math.abs(dx) + Math.abs(dy);
      if (gestos.arrastre > UMBRAL_TOQUE && puedeMover()) {
        const r = medir();
        mover(dx / r.width, dy / r.height);
        const t = performance.now();
        // Los últimos movimientos (como mucho 5 y de los últimos 200 ms: en un móvil lento llegan espaciados)
        muestras.push({ t, dx, dy });
        muestras = muestras.filter(m => t - m.t < 200).slice(-5);
      }
    }
    punteros.set(e.pointerId, ahora);
  });
  const soltar = e => {
    if (!punteros.has(e.pointerId)) return;
    punteros.delete(e.pointerId);
    gestos.dedos = punteros.size;
    if (punteros.size) return;
    // Velocidad de los últimos movimientos, si el dedo seguía moviéndose al soltar
    const t = performance.now();
    let vx = 0,
      vy = 0;
    if (muestras.length > 1 && t - muestras[muestras.length - 1].t < 80) {
      // Distancia recorrida entre el primer movimiento guardado y el último, entre el tiempo que pasó
      const despues = muestras.slice(1),
        dt = Math.max(16, muestras[muestras.length - 1].t - muestras[0].t);
      vx = despues.reduce((s, m) => s + m.dx, 0) / dt;
      vy = despues.reduce((s, m) => s + m.dy, 0) / dt;
    }
    muestras = [];
    if (alSoltar) alSoltar(vx, vy);
  };
  el.addEventListener('pointerup', soltar);
  el.addEventListener('pointercancel', soltar);
  return gestos;
}
