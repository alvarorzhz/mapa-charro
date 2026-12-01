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
// cúpula del centro. Caja de -52 a 52; cada trazo lleva --i para montarse en orden
function dibujoBotonCharro() {
  const svg = crearSvg('svg', { class: 'boton-charro', viewBox: '-52 -52 104 104', 'aria-hidden': 'true' }),
    punto = (r, a) => (Math.cos(a) * r).toFixed(2) + ' ' + (Math.sin(a) * r).toFixed(2),
    trazo = (d, i, clase = 'hilo') =>
      crearSvg('path', { d, pathLength: 1, class: clase, style: '--i:' + i }, svg),
    grados = Math.PI / 180;
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * grados;
    trazo(
      'M' +
        punto(30, a) +
        'C' +
        punto(40, a - 15 * grados) +
        ' ' +
        punto(48, a - 7 * grados) +
        ' ' +
        punto(47, a) +
        'C' +
        punto(48, a + 7 * grados) +
        ' ' +
        punto(40, a + 15 * grados) +
        ' ' +
        punto(30, a) +
        'Z',
      i
    );
    const [gx, gy] = punto(42, a + 15 * grados).split(' ');
    crearSvg('circle', { cx: gx, cy: gy, r: 1.8, class: 'grano', style: '--i:' + i }, svg);
  }
  trazo('M0-29a29 29 0 1 1 0 58a29 29 0 1 1 0-58', 12, 'aro');
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 + 22.5) * grados,
      [x, y] = punto(21, a).split(' ').map(Number);
    trazo('M' + (x - 4.5) + ' ' + y + 'a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0', 13 + i / 2);
  }
  trazo('M0-14a14 14 0 1 1 0 28a14 14 0 1 1 0-28', 17, 'aro');
  crearSvg('circle', { r: 9.5, class: 'cupula' }, svg);
  crearSvg('circle', { cx: -3, cy: -3.5, r: 2.6, class: 'cupula-luz' }, svg);
  return svg;
}

const colaBotonCharro = [];
let botonCharroFuera = null;

// celebrarConBotonCharro({ tipo: 'logro' | 'barrio', titulo, texto }): lo pone en cola y lo enseña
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
      crear('span', 'celebracion-texto', crear('small', '', c.titulo), crear('strong', '', c.texto))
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
