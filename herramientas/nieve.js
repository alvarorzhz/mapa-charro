// Las cumbres de la sierra que se pintan de blanco en invierno en el mapa de la provincia (js/mapa-vivo.js):
// curvas de nivel sacadas de las teselas de relieve/ (MDT25 del IGN, herramientas/relieve.js), solo dentro de
// la provincia, en js/datos/nieve.js. Uso, desde la raíz del repositorio:  node herramientas/nieve.js
// El archivo no se edita a mano.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { sinExport } = require('./datos');
const { leerPng } = require('./png');

const RAIZ = path.join(__dirname, '..');
const COTAS = [1200, 1500, 1900], // metros
  ZOOM = 10,
  TAM = 512,
  PASO = 0.004, // grados entre dos puntos de la rejilla
  MINIMO = 14, // puntos: los corros más pequeños no se ven
  TOLERANCIA = 0.0012; // grados, al simplificar

const contexto = {};
vm.runInNewContext(
  sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/provincia.js'), 'utf8')) + ';this.P = PROVINCIA;',
  contexto
);
const anillos = contexto.P.m.flatMap(m =>
  m.r.map(r => {
    const puntos = [];
    for (let i = 0, la = 0, lo = 0; i < r.length; i += 2)
      puntos.push([(la += r[i]) / 1000, (lo += r[i + 1]) / 1000]);
    return puntos;
  })
);
const dentro = (R, la, lo) => {
  let si = false;
  for (let i = 0, j = R.length - 1; i < R.length; j = i++)
    if (R[i][0] > la != R[j][0] > la)
      if (lo < ((R[j][1] - R[i][1]) * (la - R[i][0])) / (R[j][0] - R[i][0]) + R[i][1]) si = !si;
  return si;
};

const teselas = new Map();
function altura(la, lo) {
  const total = 2 ** ZOOM * TAM,
    r = (la * Math.PI) / 180,
    px = Math.floor(((lo + 180) / 360) * total),
    py = Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * total),
    archivo = path.join(RAIZ, 'relieve', String(ZOOM), `${Math.floor(px / TAM)}/${Math.floor(py / TAM)}.png`);
  if (!teselas.has(archivo)) teselas.set(archivo, leerPng(fs.readFileSync(archivo)));
  const { ancho, canales, px: datos } = teselas.get(archivo),
    i = ((py % TAM) * ancho + (px % TAM)) * canales;
  return datos[i] * 256 + datos[i + 1] + datos[i + 2] / 256 - 32768;
}

// La sierra está en el sur: por encima de 40,75° no hay ninguna cota de estas
const SUR = 40.2,
  NORTE = 40.75,
  OESTE = -6.95,
  ESTE = -5.05,
  filas = Math.round((NORTE - SUR) / PASO),
  columnas = Math.round((ESTE - OESTE) / PASO),
  rejilla = Array.from({ length: filas + 1 }, (_, f) =>
    Array.from({ length: columnas + 1 }, (_, c) => {
      const la = SUR + f * PASO,
        lo = OESTE + c * PASO;
      return anillos.some(R => dentro(R, la, lo)) ? altura(la, lo) : 0;
    })
  );

// Contornos de una cota («marching squares»): los trozos de cada casilla, unidos por sus extremos
function contornos(cota) {
  const siguiente = new Map(),
    clave = p => p.map(v => v.toFixed(6)).join(),
    // Fuera de la provincia la altura es 0: ahí el corte va a mitad de casilla, no pegado a la cumbre
    corte = (f1, c1, f2, c2) => {
      const a = rejilla[f1][c1],
        b = rejilla[f2][c2],
        t = a && b ? (cota - a) / (b - a) : 0.5;
      return [SUR + (f1 + (f2 - f1) * t) * PASO, OESTE + (c1 + (c2 - c1) * t) * PASO];
    };
  for (let f = 0; f < filas; f++)
    for (let c = 0; c < columnas; c++) {
      // Esquinas en orden; se entra en la zona alta por un lado y se sale por otro
      const esquinas = [
          [f, c],
          [f, c + 1],
          [f + 1, c + 1],
          [f + 1, c]
        ],
        alta = esquinas.map(([a, b]) => rejilla[a][b] >= cota),
        entradas = [],
        salidas = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        if (alta[i] == alta[j]) continue;
        // El punto de un lado se calcula siempre en el mismo sentido, para que case con la casilla vecina
        const [p, q] = [esquinas[i], esquinas[j]].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        (alta[j] ? entradas : salidas).push(corte(...p, ...q));
      }
      entradas.forEach((e, k) => siguiente.set(clave(salidas[k]), [salidas[k], e]));
    }
  const anillosCota = [];
  while (siguiente.size) {
    let [k] = siguiente.keys();
    const anillo = [];
    while (siguiente.has(k)) {
      const [desde, hasta] = siguiente.get(k);
      siguiente.delete(k);
      anillo.push(desde);
      k = clave(hasta);
    }
    anillosCota.push(anillo);
  }
  return anillosCota.filter(a => a.length >= MINIMO);
}

// Douglas-Peucker
function simplificar(P) {
  if (P.length < 3) return P;
  const [a, b] = [P[0], P[P.length - 1]],
    largo = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
  let peor = 0,
    donde = 0;
  P.forEach((p, i) => {
    const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / largo;
    if (d > peor) [peor, donde] = [d, i];
  });
  if (peor <= TOLERANCIA) return [a, b];
  return [...simplificar(P.slice(0, donde + 1)).slice(0, -1), ...simplificar(P.slice(donde))];
}
const simplificarAnillo = P => {
  const mitad = P.length >> 1;
  return [
    ...simplificar(P.slice(0, mitad + 1)).slice(0, -1),
    ...simplificar([...P.slice(mitad), P[0]]).slice(0, -1)
  ];
};

// Como las lindes de provincia.js: incrementos en milésimas de grado
const codificar = P => {
  let la = 0,
    lo = 0;
  return P.flatMap(p => {
    const [y, x] = p.map(v => Math.round(v * 1000)),
      paso = [y - la, x - lo];
    [la, lo] = [y, x];
    return paso;
  });
};
const cumbres = COTAS.map(cota => ({
  cota,
  r: contornos(cota)
    .map(simplificarAnillo)
    .filter(P => P.length > 3)
    .map(codificar)
}));
fs.writeFileSync(
  path.join(RAIZ, 'js/datos/nieve.js'),
  `// Cumbres de la provincia por encima de cada cota (metros), como anillos de incrementos en milésimas de grado
// (decodificarLinde, util.js). Del relieve del IGN (MDT25, CC BY 4.0). Generado por herramientas/nieve.js: no
// editar a mano.
export const CUMBRES = ${JSON.stringify(cumbres)};
`
);
let maxima = 0;
rejilla.forEach(f => f.forEach(h => (maxima = Math.max(maxima, h))));
console.log(
  cumbres.map(c => `${c.cota} m: ${c.r.length} corros`).join(' · '),
  `· punto más alto de la rejilla: ${Math.round(maxima)} m`
);
