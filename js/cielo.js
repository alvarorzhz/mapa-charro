// El Cielo de Salamanca, en la ficha de la Universidad (con la misma entrada se ve): un mapa del cielo con las 14
// constelaciones que quedan de la bóveda (CONSTELACIONES_CIELO, datos/cielo.js), que se encienden una a una cuando
// asoma. Al tocar una, dice cuál es. Con «menos movimiento» salen todas encendidas.

const MONUMENTO_DEL_CIELO = 'universidad';
const ENTRE_CONSTELACIONES = 850, // ms
  ANCHO_CIELO = 320,
  ALTO_CIELO = 232;
const CLASES_CIELO = {
  zodiaco: 'signo del Zodiaco',
  norte: 'constelación del norte',
  sur: 'constelación del sur'
};

// Proyección acimutal equivalente (Lambert) centrada en el cielo de la bóveda. Como al mirar hacia arriba con el sur
// delante, el este queda a la izquierda
function proyectarCielo(ascension, declinacion) {
  const g = Math.PI / 180,
    [a0, d0] = [213 * g, -8 * g],
    a = ascension * g - a0,
    d = declinacion * g,
    k = Math.sqrt(2 / (1 + Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a)));
  return [
    -k * Math.cos(d) * Math.sin(a),
    -k * (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a))
  ];
}

// Las 14 ya en el dibujo: [{ c, puntos: [[x, y, radio]] }]
function constelacionesEnElDibujo() {
  const P = CONSTELACIONES_CIELO.map(c => c.estrellas.map(([a, d]) => proyectarCielo(a, d))),
    [xs, ys] = [0, 1].map(i => P.flat().map(q => q[i])),
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    margen = 14,
    s = Math.min((ANCHO_CIELO - 2 * margen) / (x1 - x0), (ALTO_CIELO - 2 * margen) / (y1 - y0));
  return CONSTELACIONES_CIELO.map((c, i) => ({
    c,
    puntos: P[i].map(([x, y], k) => [
      ANCHO_CIELO / 2 + (x - (x0 + x1) / 2) * s,
      ALTO_CIELO / 2 + (y - (y0 + y1) / 2) * s,
      Math.max(0.9, 3 - c.estrellas[k][2] * 0.42) // las que más brillan, más grandes
    ])
  }));
}

let encendidoCielo = 0; // el temporizador de la que toca
function bloqueCielo() {
  clearTimeout(encendidoCielo);
  const rotulo = crear('p', 'rotulo-cielo'),
    svg = crearSvg('svg', {
      viewBox: `0 0 ${ANCHO_CIELO} ${ALTO_CIELO}`,
      role: 'img',
      'aria-label':
        'Las constelaciones del Cielo de Salamanca: ' + CONSTELACIONES_CIELO.map(c => c.n).join(', ')
    });
  const grupos = constelacionesEnElDibujo().map(({ c, puntos }) => {
    const g = crearSvg('g', { class: 'constelacion' }, svg),
      d = linea =>
        'M' +
        linea
          .map(i =>
            puntos[i]
              .slice(0, 2)
              .map(n => n.toFixed(1))
              .join(' ')
          )
          .join('L');
    crearSvg('path', { d: c.lineas.map(d).join(''), class: 'toque' }, g);
    c.lineas.forEach(l => crearSvg('path', { d: d(l), class: 'linea', pathLength: 1 }, g));
    puntos.forEach(([x, y, r]) =>
      crearSvg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2) }, g)
    );
    g.onclick = () => {
      clearTimeout(encendidoCielo);
      grupos.forEach(o => o.classList.add('encendida'));
      elegir(g, c);
    };
    return g;
  });
  const elegir = (g, c) => {
    grupos.forEach(o => o.classList.toggle('elegida', o == g));
    rotulo.replaceChildren(
      ...(c ? [crear('b', '', c.n), ' · ' + CLASES_CIELO[c.clase]] : ['Toca una para ver cuál es'])
    );
  };
  const encender = i => {
    if (!svg.isConnected) return;
    if (i == grupos.length) return elegir(null);
    grupos[i].classList.add('encendida');
    elegir(grupos[i], CONSTELACIONES_CIELO[i]);
    encendidoCielo = setTimeout(() => encender(i + 1), ENTRE_CONSTELACIONES);
  };
  if (movimientoReducido() || typeof IntersectionObserver == 'undefined') {
    grupos.forEach(g => g.classList.add('encendida'));
    elegir(null);
  } else {
    const vigia = new IntersectionObserver(
      entradas => {
        if (!entradas.some(e => e.isIntersecting)) return;
        vigia.disconnect();
        encender(0);
      },
      { threshold: 0.6 }
    );
    vigia.observe(svg);
  }
  return crear(
    'div',
    'cielo',
    crear('h3', '', 'El Cielo de Salamanca'),
    svg,
    rotulo,
    crear(
      'p',
      'mu',
      'Las 14 constelaciones que quedan de la bóveda, con sus estrellas de verdad: Gallego pintó sus figuras.'
    )
  );
}
