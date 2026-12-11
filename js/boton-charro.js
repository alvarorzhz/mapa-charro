// El botón charro: la celebración de lo que se consigue, como el vítor lo es de lo que se visita.
// Al conseguir un logro sale grande en el centro: se monta pétalo a pétalo (como se hace en filigrana, a mano),
// le pasa un brillo de plata y debajo va el nombre del logro. Al completar un barrio (marcado «He estado» y
// todos sus monumentos vistos) sale uno pequeño que gira y brilla. Se cierra solo o al tocar
// cualquier sitio (sin quitarle el toque a lo que haya debajo: no estorba); con «menos
// movimiento» sale ya montado y quieto. Si llegan varios a la vez, van uno detrás de otro.

// Barrios completos: marcados como «He estado» y con todos sus monumentos (al menos uno) visitados
function barriosCompletos(marcas = estadoApp.progreso.z, vistos = monumentosVisitados()) {
  const visto = new Set(vistos),
    porZona = {};
  MONUMENTOS.forEach(m => (porZona[m.zona] = porZona[m.zona] || []).push(m.id));
  return Object.keys(porZona).filter(id => marcas[id] == 'v' && porZona[id].every(m => visto.has(m)));
}

// El dibujo: doce pétalos de hilo, ocho lazos dentro, dos aros, granos de plata entre pétalo y pétalo y la
// cúpula del centro, en una caja de -52 a 52. Lo usan el SVG de la celebración y la imagen para compartir.
// Cada trazo lleva su turno (i) para montarse en orden
function trazosBotonCharro() {
  const punto = (r, a) => [+(Math.cos(a) * r).toFixed(2), +(Math.sin(a) * r).toFixed(2)],
    p = (r, a) => punto(r, a).join(' '),
    grados = Math.PI / 180,
    hilos = [],
    granos = [];
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * grados,
      [x, y] = punto(42, a + 15 * grados);
    hilos.push({
      d:
        'M' +
        p(30, a) +
        'C' +
        p(40, a - 15 * grados) +
        ' ' +
        p(48, a - 7 * grados) +
        ' ' +
        p(47, a) +
        'C' +
        p(48, a + 7 * grados) +
        ' ' +
        p(40, a + 15 * grados) +
        ' ' +
        p(30, a) +
        'Z',
      clase: 'hilo',
      i
    });
    granos.push({ x, y, i });
  }
  hilos.push({ d: 'M0-29a29 29 0 1 1 0 58a29 29 0 1 1 0-58', clase: 'aro', i: 12 });
  for (let i = 0; i < 8; i++) {
    const [x, y] = punto(21, (i * 45 + 22.5) * grados);
    hilos.push({
      d: 'M' + (x - 4.5) + ' ' + y + 'a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0',
      clase: 'hilo',
      i: 13 + i / 2
    });
  }
  hilos.push({ d: 'M0-14a14 14 0 1 1 0 28a14 14 0 1 1 0-28', clase: 'aro', i: 17 });
  return { hilos, granos, cupula: 9.5 };
}
function dibujoBotonCharro() {
  const svg = crearSvg('svg', { class: 'boton-charro', viewBox: '-52 -52 104 104', 'aria-hidden': 'true' }),
    { hilos, granos, cupula } = trazosBotonCharro();
  hilos.forEach(h => crearSvg('path', { d: h.d, pathLength: 1, class: h.clase, style: '--i:' + h.i }, svg));
  granos.forEach(g =>
    crearSvg('circle', { cx: g.x, cy: g.y, r: 1.8, class: 'grano', style: '--i:' + g.i }, svg)
  );
  crearSvg('circle', { r: cupula, class: 'cupula' }, svg);
  crearSvg('circle', { cx: -3, cy: -3.5, r: 2.6, class: 'cupula-luz' }, svg);
  return svg;
}
// El mismo botón en un lienzo (la imagen para compartir): centrado en (x, y), de radio r, en un color
function pintarBotonCharro(ctx, x, y, r, color) {
  const { hilos, granos, cupula } = trazosBotonCharro();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r / 52, r / 52);
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = 2.6;
  ctx.lineCap = ctx.lineJoin = 'round';
  hilos.forEach(h => ctx.stroke(new Path2D(h.d)));
  granos.forEach(g => {
    ctx.beginPath();
    ctx.arc(g.x, g.y, 1.9, 0, 2 * Math.PI);
    ctx.fill();
  });
  ctx.beginPath();
  ctx.arc(0, 0, cupula, 0, 2 * Math.PI);
  ctx.fill();
  ctx.restore();
}

// Qué se celebra al conseguir logros: cada comarca completa y cada época de «Salamanca en el tiempo» tienen el
// suyo (la época, con sus fechas grabadas debajo); los demás van juntos en uno («y N más»)
function celebracionesDeLogros(nuevos) {
  const propias = [],
    resto = [];
  nuevos.forEach(a => {
    const comarca = /^co(\d+)$/.exec(a.id),
      epoca = /^ep(\d+)$/.exec(a.id),
      etapa = epoca ? ETAPAS[CLAVES_ETAPA.indexOf(+epoca[1])] : null;
    if (comarca && PROVINCIA.com[+comarca[1]])
      propias.push({ tipo: 'logro', titulo: 'Comarca completa', texto: PROVINCIA.com[+comarca[1]] });
    else if (etapa)
      propias.push({ tipo: 'logro', titulo: 'Época completa', texto: etapa[1], fecha: etapa[0] });
    else resto.push(a);
  });
  if (resto.length)
    propias.push({
      tipo: 'logro',
      titulo: 'Logro conseguido',
      texto: resto[0].n + (resto.length > 1 ? ' (y ' + (resto.length - 1) + ' más)' : '')
    });
  return propias;
}

const colaBotonCharro = [];
let botonCharroFuera = null;

// celebrarConBotonCharro({ tipo: 'logro' | 'barrio' | 'reto', titulo, texto, fecha? }): lo pone en cola y lo
// enseña (el logro, grande en el centro; lo demás, pequeño arriba)
function celebrarConBotonCharro(celebracion) {
  colaBotonCharro.push(celebracion);
  if (!botonCharroFuera) siguienteBotonCharro();
}
function siguienteBotonCharro() {
  const c = colaBotonCharro.shift();
  if (!c) return (botonCharroFuera = null);
  const grande = c.tipo == 'logro',
    caja = crear(
      'div',
      'celebracion-charra ' + (grande ? 'grande' : 'pequena'),
      crear('span', 'boton-charro-caja', dibujoBotonCharro()),
      crear(
        'span',
        'celebracion-texto',
        crear('small', '', c.titulo),
        crear('strong', '', c.texto),
        c.fecha ? crear('span', 'fecha-grabada', c.fecha) : null
      )
    );
  caja.setAttribute('role', 'status');
  let cerrada = false;
  const cerrar = () => {
    if (cerrada) return;
    cerrada = true;
    clearTimeout(temporizador);
    removeEventListener('pointerdown', cerrar, true);
    removeEventListener('keydown', cerrar, true);
    caja.classList.add('fuera');
    setTimeout(() => {
      caja.remove();
      siguienteBotonCharro();
    }, 250);
  };
  const temporizador = setTimeout(cerrar, grande ? 3200 : 2400);
  addEventListener('pointerdown', cerrar, true);
  addEventListener('keydown', cerrar, true);
  botonCharroFuera = caja;
  document.body.append(caja);
  try {
    if (grande && navigator.vibrate && !movimientoReducido()) navigator.vibrate([12, 60, 12, 60, 30]);
  } catch (e) {
    // sin vibración (dentro de marcos, sin gesto…): no hace falta
  }
}
