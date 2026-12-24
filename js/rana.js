// Busca la rana: algunos días, en algunas fotos de las fichas, asoma una rana por el borde de abajo, como la de la
// fachada de la Universidad. Al tocarla salta y se va, y se cuenta. Qué fotos la llevan depende del día y de la foto
// (ranaEnFoto): si está, está para todos, y cada día cambia de sitio. Las pilladas se apuntan en este navegador
// (charro-ranas), fuera del progreso. No es la rana del mapa (#fr, logros.js), que es la del logro.
// Para verla en todas: ?rana=1. charro-rana = '0' la esconde (lo usan las pruebas).

const UNA_DE_CADA = 5; // fotos con rana
const CLAVE_RANAS = 'charro-ranas';
const ESPERA_RANA = 1500; // ms desde que se abre la ficha: cuando la foto ya está en su sitio

// null, o por dónde asoma ({ x: 0 a 1 }) la rana de esa foto ese día
function ranaEnFoto(foto, dia) {
  const h = [...(dia + '|' + foto)].reduce(
    (n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0,
    2166136261
  );
  // Los números bajos de esta cuenta se parecen entre fotos seguidas: se toman los altos
  return (h >>> 12) % UNA_DE_CADA ? null : { x: ((h >>> 4) % 100) / 100 };
}

// { d: día, fotos: las de hoy ya pilladas, n: total }
function leerRanas() {
  let r = null;
  try {
    r = JSON.parse(leerLocal(CLAVE_RANAS));
  } catch (e) {
    // ilegible: se empieza de cero
  }
  const n = r && r.n > 0 ? Math.floor(r.n) : 0,
    deHoy = r && r.d == fechaHoy() && Array.isArray(r.fotos);
  return { d: fechaHoy(), fotos: deHoy ? r.fotos : [], n };
}

// La rana, de frente. saltando: con las patas estiradas, para el salto
function dibujoRana(saltando) {
  const svg = crearSvg('svg', { class: 'rana', viewBox: '0 0 64 48', 'aria-hidden': 'true' }),
    p = (clase, d) => crearSvg('path', { class: clase, d }, svg);
  if (saltando) p('rana-pata', 'M18 32Q4 34 8 47M46 32Q60 34 56 47M20 24Q8 20 4 26M44 24Q56 20 60 26');
  p('rana-cuerpo', 'M12 48V26Q12 12 32 12T52 26V48Z');
  [20, 44].forEach(cx => {
    crearSvg('circle', { class: 'rana-cuerpo', cx, cy: 13, r: 9 }, svg);
    crearSvg('circle', { class: 'rana-ojo', cx, cy: 12, r: 5.6 }, svg);
    crearSvg('ellipse', { class: 'rana-pupila', cx, cy: 12, rx: 3.2, ry: 2.3 }, svg);
  });
  p('rana-boca', 'M20 27Q32 35 44 27');
  p('rana-boca', 'M29.5 21h.01M34.5 21h.01');
  if (!saltando) p('rana-pata', 'M14 45Q17 38 21 45M43 45Q47 38 50 45');
  return svg;
}

const huecoRana = crear('div', 'rana-hueco');
$('#ph').after(huecoRana);
let esperaRana = 0;
// Desde pintarFotoDe (ficha.js), con cada foto (o sin ella)
function asomarRana(foto) {
  clearTimeout(esperaRana);
  huecoRana.textContent = '';
  if (!foto || leerLocal('charro-rana') == '0') return;
  const siempre = new URLSearchParams(location.search).get('rana') == '1',
    sitio = ranaEnFoto(foto[0], fechaHoy()) || (siempre && { x: 0.6 });
  if (!sitio || (!siempre && leerRanas().fotos.includes(foto[0]))) return;
  esperaRana = setTimeout(() => {
    const boton = crear('button', 'rana-boton', dibujoRana());
    boton.setAttribute('aria-label', 'Una rana asoma en la foto: tócala');
    boton.style.left = 6 + sitio.x * 70 + '%';
    boton.onclick = () => pillarRana(boton, foto[0]);
    huecoRana.replaceChildren(boton);
  }, ESPERA_RANA);
}

function pillarRana(boton, foto) {
  const r = leerRanas();
  r.n++;
  if (!r.fotos.includes(foto)) r.fotos.push(foto);
  escribirLocal(CLAVE_RANAS, JSON.stringify(r));
  const caja = boton.getBoundingClientRect();
  if (boton == document.activeElement) $('#nm').focus({ preventScroll: true }); // que el foco no se pierda con ella
  boton.remove();
  aviso(r.n == 1 ? '¡Croac! Has pillado a la rana' : `¡Croac! Ya van ${r.n} ranas`, { tipo: 'logro' });
  if (!movimientoReducido()) saltarRana(caja);
}

// Salta desde donde estaba: se encoge, sube en arco hacia el lado con más sitio y cae fuera de la pantalla
function saltarRana(caja) {
  const rana = crear('div', 'rana-saltando', dibujoRana(true)),
    lado = caja.left + caja.width / 2 < innerWidth / 2 ? 1 : -1,
    lejos = Math.min(230, innerWidth * 0.45) * lado,
    alto = Math.max(20, Math.min(230, caja.top - 20)), // con la foto casi fuera, un salto corto
    PASOS = 16;
  Object.assign(rana.style, { left: caja.left + 'px', top: caja.top + 'px', width: caja.width + 'px' });
  document.body.append(rana);
  const caida = innerHeight - caja.top + 80,
    // Altura en el momento t: una parábola que sube «alto» y acaba por debajo de la pantalla
    subida = Math.sqrt(alto) / (Math.sqrt(alto) + Math.sqrt(alto + caida)),
    arco = Array.from({ length: PASOS + 1 }, (_, i) => {
      const t = i / PASOS,
        y = alto * (((t - subida) / subida) ** 2 - 1);
      return {
        offset: 0.14 + 0.86 * t,
        transform: `translate(${(lejos * t).toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(lado * 50 * t).toFixed(1)}deg)`
      };
    }),
    vuelo = rana.animate(
      [
        { offset: 0, transform: 'none' },
        { offset: 0.09, transform: 'translate(0, 9px) scale(1.18, 0.7)' },
        ...arco
      ],
      { duration: 1250 }
    );
  vuelo.onfinish = vuelo.oncancel = () => rana.remove();
}
