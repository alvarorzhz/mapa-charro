// Campanas: a las horas en punto, las torres repican en el mapa de la capital (tantos toques como la hora) y sueltan
// palomas. Sin sonido. Se pinta en el lienzo de la capital (pintarLienzoVivo, mapa-vivo.js) y va con «Mapa vivo».
// Para verlo a cualquier hora: ?campanas=1

const TORRES_CON_CAMPANAS = ['catedrales', 'clerecia', 'plazamayor', 'sanesteban']; // ids de MONUMENTOS
const ENTRE_TOQUES = 1100, // ms
  VUELO_PALOMAS = 7000,
  PALOMAS_POR_TORRE = 8,
  SEPARACION_TORRES = 46, // px: con el mapa lejos, solo tocan las que se distinguen
  RETRASO_TORRE = 260; // no van todas a la vez
let repique = null; // { inicio, toques, palomas } mientras suena

const faltaParaLaHora = ahora => 3600000 - (ahora.getTime() % 3600000);
const toquesDeLaHora = ahora =>
  +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Madrid' }).format(
    ahora
  ) % 12 || 12;

// Cómo está la campana a los «ms» de empezar: { giro (radianes), onda: de 0 a 1 desde el último toque, o null }
function momentoCampana(ms, toques) {
  if (ms < 0) return { giro: 0, onda: null };
  const n = Math.floor(ms / ENTRE_TOQUES),
    k = (ms % ENTRE_TOQUES) / ENTRE_TOQUES,
    amaina = n < toques ? 1 : Math.max(0, 1 - (ms - toques * ENTRE_TOQUES) / 1200);
  return {
    giro: Math.sin(k * 2 * Math.PI) * 0.55 * amaina * (n % 2 ? -1 : 1),
    onda: n < toques ? k : null
  };
}
const duraRepique = toques =>
  Math.max(toques * ENTRE_TOQUES + 1200, VUELO_PALOMAS + 800) + RETRASO_TORRE * TORRES_CON_CAMPANAS.length;

// Una paloma sale de la torre, da una vuelta cada vez más ancha y se va. azar: 4 números de 0 a 1
const crearPaloma = (azar = Array.from({ length: 4 }, Math.random)) => ({
  angulo: azar[0] * 2 * Math.PI,
  sentido: azar[1] < 0.5 ? -1 : 1,
  lejos: 90 + azar[2] * 120,
  tarda: azar[3] * 700
});
// Dónde va, en px desde la torre, o null si no ha salido o ya se ha ido
function sitioPaloma(p, ms) {
  const t = (ms - p.tarda) / VUELO_PALOMAS;
  if (t <= 0 || t >= 1) return null;
  const en = q => {
      const a = p.angulo + p.sentido * q * 5.2,
        r = 6 + p.lejos * Math.pow(q, 0.8);
      return [Math.cos(a) * r, Math.sin(a) * r * 0.62 - 70 * q * q];
    },
    [x, y] = en(t),
    [xs, ys] = en(t + 0.004);
  return { x, y, rumbo: Math.atan2(ys - y, xs - x), opacidad: Math.min(1, t * 14, (1 - t) * 4) };
}

// Vista desde arriba y mirando a la derecha: dos alas en punta, el cuerpo y la cola en abanico
function dibujarPaloma(ctx, x, y, { rumbo, opacidad }, aleteo) {
  const silueta = () => {
    ctx.beginPath();
    [1, -1].forEach(lado => {
      const a = lado * aleteo;
      ctx.moveTo(3.4, 0);
      ctx.quadraticCurveTo(3.6, 5 * a, -1.6, 11 * a);
      ctx.quadraticCurveTo(-2, 6 * a, -2.4, 0);
    });
    ctx.moveTo(7.4, 0);
    ctx.quadraticCurveTo(5, 1.9, 0, 1.8);
    ctx.lineTo(-7.4, 2.8);
    ctx.lineTo(-7.4, -2.8);
    ctx.lineTo(0, -1.8);
    ctx.quadraticCurveTo(5, -1.9, 7.4, 0);
  };
  ctx.save();
  ctx.globalAlpha = opacidad * 0.2;
  ctx.translate(x + 5, y + 10);
  ctx.rotate(rumbo);
  silueta();
  ctx.fillStyle = '#1e1204'; // la sombra en el suelo
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = opacidad;
  ctx.translate(x, y);
  ctx.rotate(rumbo);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#6d6a72';
  silueta();
  ctx.stroke(); // el borde, por fuera: el relleno tapa lo de dentro
  ctx.fillStyle = '#fffdf6';
  ctx.fill();
  ctx.restore();
}

let formaCampana = null;
function dibujarCampana(ctx, x, y, { giro, onda }, tam) {
  formaCampana ||= new Path2D('M0 0C5 0 5.4 5 6 9Q6.6 12 8.6 13.4H-8.6Q-6.6 12 -6 9C-5.4 5 -5 0 0 0Z');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(tam, tam);
  ctx.lineCap = 'round';
  if (onda != null)
    [1, -1].forEach(lado => {
      ctx.globalAlpha = 1 - onda;
      ctx.strokeStyle = '#a8221c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const medio = lado > 0 ? 0 : Math.PI;
      ctx.arc(0, 8, 11 + onda * 13, medio - 0.6, medio + 0.6);
      ctx.stroke();
    });
  ctx.globalAlpha = 1;
  ctx.rotate(giro);
  ctx.fillStyle = ctx.strokeStyle = '#4a2f10';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(-Math.sin(giro) * 5, 14.4, 2, 0, 2 * Math.PI); // el badajo
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fill(formaCampana);
  ctx.stroke(formaCampana);
  ctx.beginPath();
  ctx.moveTo(-5.6, 10);
  ctx.lineTo(5.6, 10);
  ctx.stroke();
  ctx.restore();
}

// Desde pintarLienzoVivo (mapa-vivo.js), en cada fotograma
function pintarCampanas(l, ahora) {
  if (!repique) return;
  const ms = ahora - repique.inicio;
  if (ms > duraRepique(repique.toques)) {
    repique = null;
    return;
  }
  const s = l.ancho / vistaRio.w,
    torres = [];
  TORRES_CON_CAMPANAS.forEach(id => {
    const { x, y } = buscarMonumento(id),
      t = { x: (x - vistaRio.x) * s, y: (y - vistaRio.y) * s, id };
    if (torres.every(o => Math.hypot(o.x - t.x, o.y - t.y) >= SEPARACION_TORRES)) torres.push(t);
  });
  torres.forEach(({ x, y, id }, i) => {
    const suyo = ms - i * RETRASO_TORRE,
      fin = duraRepique(repique.toques) - ms,
      tam = Math.min(1, Math.max(0, suyo / 250), Math.max(0, fin / 300));
    if (tam > 0) dibujarCampana(l.ctx, x, y - 30, momentoCampana(suyo, repique.toques), tam);
    repique.palomas[id].forEach((p, k) => {
      const sitio = sitioPaloma(p, suyo);
      if (sitio)
        dibujarPaloma(
          l.ctx,
          x + sitio.x,
          y - 14 + sitio.y,
          sitio,
          0.45 + 0.55 * Math.abs(Math.sin(ahora / 70 + k))
        );
    });
  });
}

function repicar(toques = toquesDeLaHora(new Date())) {
  if (!mapaVivoActivo() || document.visibilityState != 'visible') return;
  repique = {
    inicio: performance.now(),
    toques,
    palomas: Object.fromEntries(
      TORRES_CON_CAMPANAS.map(id => [id, Array.from({ length: PALOMAS_POR_TORRE }, () => crearPaloma())])
    )
  };
  mapaVivo.tocado = performance.now(); // aunque estuviera descansando
  arrancarMapaVivo();
}
// A la hora en punto. Un temporizador se retrasa si el equipo duerme: si llega tarde, no se toca y se espera a la otra
function esperarLaHora() {
  setTimeout(
    () => {
      if (Date.now() % 3600000 < 20000) repicar();
      esperarLaHora();
    },
    faltaParaLaHora(new Date()) + 50
  );
}
esperarLaHora();
if (new URLSearchParams(location.search).get('campanas')) setTimeout(() => repicar(), 1500);
