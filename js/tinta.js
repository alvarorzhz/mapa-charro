// Barrio conquistado: al marcar «He estado», el rojo del vítor no aparece de golpe, se extiende por la zona como
// tinta desde su centro. Una mancha irregular que crece, recortada con la forma de la zona, encima de ella; la zona
// guarda su color de antes hasta que la mancha la llena. Lo usan el mapa de la capital (animarVitor, mapa-vista.js) y
// el minimapa de la provincia (actualizarProvincia, provincia.js). Con «menos movimiento», el color cambia y ya está.

const DURA_TINTA = 1250, // ms
  PUNTOS_TINTA = 44, // vértices del borde de la mancha
  GOTAS_TINTA = 7; // salpicaduras que van por delante
const ONDAS_TINTA = [
  // [picos en la vuelta, cuánto se nota]: la suma de lo segundo es lo que el borde entra o sale como mucho
  [3, 0.13],
  [7, 0.08],
  [12, 0.04]
];
const VAIVEN_TINTA = ONDAS_TINTA.reduce((suma, [, cuanto]) => suma + cuanto, 0);

// Cuánto ha avanzado la tinta en el momento t (0 a 1): sale deprisa y se va frenando
const avanceTinta = t => 1 - Math.pow(1 - t, 2.6);

// El borde de la mancha: «alcance» es la distancia del centro a lo más lejano de la zona. Con t = 1 la cubre entera
function trazoTinta([x, y], alcance, t, fases) {
  const radio = (alcance * avanceTinta(t)) / (1 - VAIVEN_TINTA),
    P = Array.from({ length: PUNTOS_TINTA }, (_, i) => {
      const a = (i / PUNTOS_TINTA) * 2 * Math.PI,
        r =
          radio *
          ONDAS_TINTA.reduce((s, [picos, cuanto], k) => s + cuanto * Math.sin(picos * a + fases[k]), 1);
      return [x + Math.cos(a) * r, y + Math.sin(a) * r];
    }),
    texto = q => q.map(n => n.toFixed(2)).join(' ');
  let d = 'M' + texto(puntoMedio(P[P.length - 1], P[0]));
  P.forEach((p, i) => (d += 'Q' + texto(p) + ' ' + texto(puntoMedio(p, P[(i + 1) % P.length]))));
  d += 'Z';
  // Las gotas saltan por delante del borde y la mancha se las va tragando
  for (let i = 0; i < GOTAS_TINTA; i++) {
    const a = fases[0] + i * 2.4,
      lejos = radio * (1.12 + 0.07 * (i % 4)),
      r = alcance * 0.035 * (1 + (i % 3) * 0.5) * Math.min(1, t * 5),
      gx = x + Math.cos(a) * lejos - r,
      gy = y + Math.sin(a) * lejos,
      n = r.toFixed(2);
    d += `M${texto([gx, gy])}a${n} ${n} 0 1 0 ${(2 * r).toFixed(2)} 0a${n} ${n} 0 1 0 ${(-2 * r).toFixed(2)} 0Z`;
  }
  return d;
}

const tintasEnMarcha = new Map(); // zona (su elemento) → cómo acabar la suya
let cuentaTintas = 0;

// figura: el polygon o path de la zona, que aún tiene el color de antes; centro: de dónde sale la tinta, en las
// unidades de su mapa; vigente(): si deja de serlo (se ha quitado la marca), la tinta desaparece
function extenderTinta(figura, centro, vigente = () => true) {
  if (tintasEnMarcha.has(figura)) tintasEnMarcha.get(figura)();
  if (movimientoReducido() || !figura.getClientRects().length) return;
  const caja = figura.getBBox();
  if (!caja.width) return;
  const antes = getComputedStyle(figura),
    alcance = Math.max(
      ...[caja.x, caja.x + caja.width].flatMap(x =>
        [caja.y, caja.y + caja.height].map(y => Math.hypot(x - centro[0], y - centro[1]))
      )
    ),
    fases = ONDAS_TINTA.map(() => Math.random() * 2 * Math.PI),
    capa = crearSvg('g', { class: 'tinta', 'aria-hidden': 'true' }),
    id = 'tinta-' + ++cuentaTintas,
    recorte = crearSvg('clipPath', { id }, capa),
    forma = figura.cloneNode(false);
  ['id', 'class', 'style', 'role', 'tabindex', 'aria-label'].forEach(a => forma.removeAttribute(a));
  recorte.appendChild(forma);
  Object.assign(figura.style, { transition: 'none', fill: antes.fill, fillOpacity: antes.fillOpacity });
  const mancha = crearSvg('path', { 'clip-path': `url(#${id})`, class: 'tinta-mancha' }, capa),
    inicio = performance.now();
  let marco = 0;
  figura.parentNode.after(capa);
  const acabar = () => {
    cancelAnimationFrame(marco);
    tintasEnMarcha.delete(figura);
    // Primero el color nuevo, sin transición (si no, volvería a verse el de antes un momento), y luego fuera la mancha
    figura.style.fill = figura.style.fillOpacity = '';
    void getComputedStyle(figura).fill;
    figura.style.transition = '';
    capa.remove();
  };
  tintasEnMarcha.set(figura, acabar);
  const paso = ahora => {
    const t = Math.max(0, ahora - inicio) / DURA_TINTA;
    if (t >= 1 || !vigente()) return acabar();
    mancha.setAttribute('d', trazoTinta(centro, alcance, t, fases));
    marco = requestAnimationFrame(paso);
  };
  paso(inicio);
}
