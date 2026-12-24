// Tiempo real: si en Salamanca llueve, nieva o hay niebla, también en el mapa de la capital (en el de la provincia no: el
// tiempo es el de la ciudad). El dato es de Open-Meteo (gratis para usos no comerciales, CC BY 4.0) y se pide siempre
// para el mismo punto, el centro de la ciudad: nunca se manda dónde está la persona. Se pinta en el lienzo del mapa vivo
// (mapa-vivo.js) y va con su interruptor. Dentro de Claude no hay: el visor no deja pedir datos a otras webs.
// Para verlo cualquier día: ?tiempo=lluvia, ?tiempo=nieve o ?tiempo=niebla.

const URL_CLIMA =
  'https://api.open-meteo.com/v1/forecast?latitude=40.965&longitude=-5.664' +
  '&current=weather_code,temperature_2m,wind_speed_10m,wind_direction_10m&timezone=Europe%2FMadrid';
const CLAVE_CLIMA = 'charro-clima'; // lo último que llegó, con su hora
const CLIMA_FRESCO = 20 * 60000, // ms sin volver a pedirlo
  CLIMA_CADUCA = 90 * 60000; // ms hasta que ya no vale (sin conexión)

// --- Qué tiempo hace ------------------------------------------------------------------
// Códigos WMO de Open-Meteo: [texto, tipo de dibujo, fuerza de 0 a 1]
const CODIGOS_CLIMA = {
  0: ['despejado'],
  1: ['casi despejado'],
  2: ['nubes y claros'],
  3: ['cubierto'],
  45: ['niebla', 'niebla', 1],
  48: ['niebla helada', 'niebla', 1],
  51: ['llovizna', 'lluvia', 0.25],
  53: ['llovizna', 'lluvia', 0.35],
  55: ['llovizna', 'lluvia', 0.45],
  56: ['llovizna helada', 'lluvia', 0.3],
  57: ['llovizna helada', 'lluvia', 0.45],
  61: ['lluvia', 'lluvia', 0.5],
  63: ['lluvia', 'lluvia', 0.75],
  65: ['lluvia fuerte', 'lluvia', 1],
  66: ['lluvia helada', 'lluvia', 0.5],
  67: ['lluvia helada', 'lluvia', 0.9],
  71: ['nieve', 'nieve', 0.45],
  73: ['nieve', 'nieve', 0.7],
  75: ['nevada fuerte', 'nieve', 1],
  77: ['nieve en granos', 'nieve', 0.4],
  80: ['chubascos', 'lluvia', 0.5],
  81: ['chubascos', 'lluvia', 0.75],
  82: ['chubascos fuertes', 'lluvia', 1],
  85: ['chubascos de nieve', 'nieve', 0.6],
  86: ['chubascos de nieve', 'nieve', 1],
  95: ['tormenta', 'lluvia', 0.9],
  96: ['tormenta con granizo', 'lluvia', 1],
  99: ['tormenta con granizo', 'lluvia', 1]
};
// De lo que responde Open-Meteo a { texto, tipo, fuerza, grados, inclina }, o null si no se entiende. inclina: hacia dónde
// empuja el viento lo que cae (de -1, a la izquierda, a 1); la dirección que dan es de dónde viene
function leerClima(actual) {
  const c = actual && CODIGOS_CLIMA[actual.weather_code];
  if (!c || !Number.isFinite(actual.temperature_2m)) return null;
  const viento = Number.isFinite(actual.wind_speed_10m) ? actual.wind_speed_10m : 0,
    rumbo = Number.isFinite(actual.wind_direction_10m) ? actual.wind_direction_10m : 0;
  return {
    texto: c[0],
    tipo: c[1] || '',
    fuerza: c[2] || 0,
    grados: Math.round(actual.temperature_2m) || 0, // sin «-0»
    inclina: Math.max(-1, Math.min(1, (-Math.sin((rumbo * Math.PI) / 180) * viento) / 40))
  };
}

let clima = null, // lo que hace ahora (leerClima)
  climaPedido = 0; // cuándo se pidió por última vez
const CLIMAS_PRUEBA = { lluvia: 63, nieve: 73, niebla: 45 };

async function pedirClima() {
  const prueba = CLIMAS_PRUEBA[new URLSearchParams(location.search).get('tiempo')];
  if (prueba)
    return ponerClima(
      leerClima({ weather_code: prueba, temperature_2m: 7, wind_speed_10m: 14, wind_direction_10m: 260 })
    );
  if (EN_MARCO || !mapaVivoActivo()) return ponerClima(null);
  let guardado = null;
  try {
    guardado = JSON.parse(leerLocal(CLAVE_CLIMA));
  } catch (e) {
    // ilegible: se pide otra vez
  }
  const edad = guardado && guardado.t <= Date.now() ? Date.now() - guardado.t : Infinity;
  ponerClima(edad < CLIMA_CADUCA ? leerClima(guardado.actual) : null);
  if (edad < CLIMA_FRESCO || Date.now() - climaPedido < 60000 || navigator.onLine === false) return;
  climaPedido = Date.now();
  try {
    const r = await fetch(URL_CLIMA, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(8000)
    });
    if (!r.ok) return;
    const { current } = await r.json(),
      nuevo = leerClima(current);
    if (!nuevo) return;
    escribirLocal(CLAVE_CLIMA, JSON.stringify({ t: Date.now(), actual: current }));
    if (mapaVivoActivo()) ponerClima(nuevo);
  } catch (e) {
    // sin conexión o sin respuesta: el mapa se queda como está
  }
}

// --- Cartelito en el mapa y línea del panel de capas -----------------------------------
const NOMBRES_CLIMA = { lluvia: 'Llueve', nieve: 'Nieva', niebla: 'Hay niebla' };
const PICTOS_CLIMA = {
  lluvia:
    'M7 14a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.3 3.3 0 0 1 17 14zM8 17l-1 3.5M12.5 17l-1 3.5M17 17l-1 3.5',
  nieve: 'M7 14a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.3 3.3 0 0 1 17 14zM8 18h.01M12 20.5h.01M16 18h.01',
  niebla: 'M7 11a3.6 3.6 0 0 1 0-7 5.5 5.5 0 0 1 10.5 1.3A3 3 0 0 1 17 11zM3 14.5h14M7 18h14M4 21.5h11'
};
const cartelClima = crear('p', 'clima-ahora');
cartelClima.hidden = true;
$('.mw').appendChild(cartelClima);
function ponerClima(nuevo) {
  const antes = clima && clima.tipo;
  clima = nuevo;
  const tipo = clima && clima.tipo,
    linea = $('#clima-panel');
  cartelClima.hidden = !tipo;
  if (tipo) {
    const svg = crearSvg('svg', { class: 'picto', viewBox: '0 0 24 24', 'aria-hidden': 'true' });
    crearSvg('path', { d: PICTOS_CLIMA[tipo] }, svg);
    cartelClima.replaceChildren(svg, `${NOMBRES_CLIMA[tipo]} · ${clima.grados}°`);
    cartelClima.title = 'El tiempo ahora en Salamanca, según Open-Meteo';
  }
  linea.hidden = !clima;
  if (clima)
    linea.replaceChildren(
      `Ahora en Salamanca: ${clima.texto}, ${clima.grados} °C. Datos: `,
      enlaceFuente(['Open-Meteo', 'https://open-meteo.com/']),
      ' (CC BY 4.0).'
    );
  if (tipo != antes) ajustarVista(); // los rótulos se apartan del cartelito
  if (lienzoCapital) pintarLienzoVivo(lienzoCapital);
  arrancarMapaVivo();
}

// --- Dibujo ----------------------------------------------------------------------------------
const GOTAS_LLUVIA = 170, // con toda la fuerza, en un mapa de 380 × 456
  COPOS_CLIMA = 90,
  BANCOS_NIEBLA = 7;
// Siempre los mismos, con el sitio de 0 a 1: así no saltan al cambiar el mapa de tamaño
const sembrar = n => Array.from({ length: n }, () => [Math.random(), Math.random(), Math.random()]);
const semillasClima = {
  lluvia: sembrar(GOTAS_LLUVIA),
  nieve: sembrar(COPOS_CLIMA),
  niebla: sembrar(BANCOS_NIEBLA)
};
const vuelta = (x, tope) => ((x % tope) + tope) % tope;
let coloresClima = { t: -Infinity };
function leerColoresClima(ahora) {
  if (ahora - coloresClima.t < 1500) return coloresClima; // pueden cambiar con el tema
  const css = getComputedStyle(document.documentElement),
    color = v => css.getPropertyValue(v).trim(),
    niebla = color('--niebla');
  if (niebla != coloresClima.niebla) {
    // Un banco de niebla: una nube redonda y difusa, dibujada una vez
    const banco = crear('canvas'),
      ctx = banco.getContext('2d');
    banco.width = banco.height = 128;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    // Primero la forma y luego el color: un degradado de la niebla a «transparent» pasa por el gris
    g.addColorStop(0, 'rgb(0 0 0 / 1)');
    g.addColorStop(1, 'rgb(0 0 0 / 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = niebla;
    ctx.fillRect(0, 0, 128, 128);
    coloresClima.banco = banco;
  }
  return Object.assign(coloresClima, {
    t: ahora,
    niebla,
    lluvia: color(temaActual() == 'dark' || alturaSolAhora() < -5 ? '--lluvia-noche' : '--lluvia'),
    nieve: color('--nieve')
  });
}
const PINTAR_CLIMA = {
  lluvia({ ctx, ancho, alto }, ahora, cuantas, fuerza, inclina, { lluvia }) {
    const largo = 9 + 7 * fuerza,
      dx = inclina * largo * 0.8;
    ctx.strokeStyle = lluvia;
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    semillasClima.lluvia.slice(0, cuantas).forEach(([x, y, z]) => {
      const baja = y * (alto + 40) + (ahora / 1000) * (330 + 190 * z),
        py = vuelta(baja, alto + 40) - 20,
        px = vuelta(x * ancho + (py / largo) * dx, ancho);
      ctx.moveTo(px - dx, py - largo);
      ctx.lineTo(px, py);
    });
    ctx.stroke();
    // Salpicaduras: un aro que se abre donde cae una gota
    ctx.lineWidth = 1;
    semillasClima.lluvia.slice(0, Math.ceil(cuantas / 6)).forEach(([x, y, z], i) => {
      const s = ahora / 620 + z * 9,
        t = s % 1,
        n = Math.floor(s) + i; // cada vez en otro sitio
      ctx.globalAlpha *= 1 - t;
      ctx.beginPath();
      ctx.ellipse(
        vuelta(x + n * 0.377, 1) * ancho,
        vuelta(y + n * 0.619, 1) * alto,
        1 + 5 * t,
        0.5 + 2.2 * t,
        0,
        0,
        7
      );
      ctx.stroke();
      ctx.globalAlpha /= 1 - t || 1;
    });
  },
  nieve({ ctx, ancho, alto }, ahora, cuantas, fuerza, inclina, { nieve, lluvia }) {
    ctx.fillStyle = nieve;
    ctx.strokeStyle = lluvia;
    ctx.lineWidth = 0.5;
    semillasClima.nieve.slice(0, cuantas).forEach(([x, y, z]) => {
      const s = ahora / 1000,
        py = vuelta(y * (alto + 10) + s * (24 + 26 * z), alto + 10) - 5,
        px = vuelta(x * ancho + Math.sin(s * 0.9 + z * 20) * 9 + s * inclina * 22, ancho);
      ctx.beginPath();
      ctx.arc(px, py, 1.3 + 1.7 * z, 0, 7);
      ctx.fill();
      ctx.stroke();
    });
  },
  niebla({ ctx, ancho, alto }, ahora, cuantas, fuerza, inclina, { banco }) {
    semillasClima.niebla.forEach(([x, , z], i) => {
      const w = ancho * (0.9 + 0.5 * z),
        h = alto * (0.42 + 0.2 * z),
        px = vuelta(x * (ancho + w) + (ahora / 1000) * (5 + 7 * z) * (inclina < 0 ? -1 : 1), ancho + w) - w;
      ctx.drawImage(banco, px, ((i + 0.5) / BANCOS_NIEBLA) * alto - h / 2, w, h);
    });
  }
};
// Desde pintarLienzoVivo (mapa-vivo.js). Antes de que el mapa descanse, la lluvia y la nieve paran del todo: si no, se
// quedarían colgadas en el aire
function pintarClima(l, ahora) {
  if (!clima || !clima.tipo) return;
  const quedan = (DESCANSO_MAPA_VIVO - (ahora - mapaVivo.tocado)) / 1500,
    visible = clima.tipo == 'niebla' ? 1 : Math.min(1, Math.max(0, quedan));
  if (!visible) return;
  const lista = semillasClima[clima.tipo],
    superficie = Math.min(1.6, (l.ancho * l.alto) / (380 * 456)),
    cuantas = Math.round(Math.min(lista.length, lista.length * clima.fuerza * superficie));
  l.ctx.save();
  // La niebla, tenue: por debajo se tienen que distinguir los barrios
  l.ctx.globalAlpha = visible * { lluvia: 0.75, nieve: 0.95, niebla: 0.28 }[clima.tipo];
  PINTAR_CLIMA[clima.tipo](l, ahora, cuantas, clima.fuerza, clima.inclina, leerColoresClima(ahora));
  l.ctx.restore();
}

setTimeout(pedirClima, 1200); // cuando ya se ve el mapa
document.addEventListener('visibilitychange', () => document.visibilityState == 'visible' && pedirClima());
setInterval(() => document.visibilityState == 'visible' && pedirClima(), CLIMA_FRESCO);
