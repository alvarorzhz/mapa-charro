// Formas para modelar los monumentos del mapa en 3D (herramientas/modelos-monumentos.js), en metros: x hacia el
// este, y hacia el norte y las alturas sobre el suelo. MapLibre solo levanta prismas, así que un tejado, una
// cúpula o un arco se hacen con rodajas. Cada función devuelve una lista de piezas { r, b, h, c }: r, el
// polígono (contorno y patios); b y h, de qué altura a qué altura; c, el material (sin él, piedra).
const clipping = require('polygon-clipping');

// polygon-clipping se atasca a veces con lados casi iguales: se redondea al centímetro y, si aun así falla, se
// prueba con un redondeo un poco más grueso
const redondear = (g, paso) =>
  typeof g[0] == 'number'
    ? g.map(v => +(Math.round(v / paso) * paso).toFixed(4))
    : g.map(x => redondear(x, paso));
const recortes = Object.fromEntries(
  ['union', 'difference', 'intersection'].map(op => [
    op,
    (...g) => {
      for (const paso of [0.01, 0.013, 0.02, 0.031, 0.05])
        try {
          return clipping[op](...g.map(x => redondear(x, paso)));
        } catch (e) {
          if (paso == 0.05) throw e;
        }
    }
  ])
);

const abrir = r => (r[0][0] == r[r.length - 1][0] && r[0][1] == r[r.length - 1][1] ? r.slice(0, -1) : r);
const superficie = r =>
  r.reduce((s, [x, y], i) => s + x * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * y, 0) / 2;
// El contorno, en sentido contrario a las agujas del reloj y los patios al revés: el interior queda siempre a
// la izquierda de cada lado
const orientar = poligono =>
  poligono.map((r, i) => {
    const a = abrir(r);
    return superficie(a) > 0 == (i == 0) ? a : [...a].reverse();
  });
const area = poligono => poligono.reduce((s, r, i) => s + (i ? -1 : 1) * Math.abs(superficie(abrir(r))), 0);

// Las franjas de «d» metros pegadas a los lados de un polígono, por dentro (hacia = 1) o por fuera (-1). En las
// esquinas que se abren hacia ese lado se alargan hasta juntarse en inglete
function franjas(poligono, d, hacia, libres = () => false) {
  return orientar(poligono).flatMap((r, k) => {
    const n = r.length,
      u = r.map((p, i) => {
        const q = r[(i + 1) % n],
          l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        return [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
      }),
      // Cuánto se alarga la franja en el vértice i: d · tan(giro / 2) si la esquina se abre hacia la franja
      largo = i => {
        const a = u[(i - 1 + n) % n],
          b = u[i],
          giro = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]);
        return giro * hacia < 0 ? d * Math.min(3, Math.tan(Math.abs(giro) / 2)) : 0;
      };
    return r.flatMap((p, i) => {
      const q = r[(i + 1) % n],
        [ux, uy] = u[i],
        nx = -uy * hacia,
        ny = ux * hacia,
        l0 = largo(i),
        l1 = largo((i + 1) % n);
      if (k == 0 && libres(p, q)) return [];
      return [
        [
          [
            [p[0] - nx * 0.01, p[1] - ny * 0.01],
            [q[0] - nx * 0.01, q[1] - ny * 0.01],
            [q[0] + nx * d + ux * l1, q[1] + ny * d + uy * l1],
            [p[0] + nx * d - ux * l0, p[1] + ny * d - uy * l0]
          ]
        ]
      ];
    });
  });
}
// El polígono metido «d» metros hacia dentro (puede partirse en varios). libres(p, q): los lados que no se meten
function meter(poligono, d, libres) {
  if (d <= 0) return [poligono];
  return recortes
    .difference([poligono], ...franjas(poligono, d, 1, libres).map(f => [f]))
    .filter(p => area(p) > 0.4);
}
// El polígono sacado «d» metros hacia fuera (solo el contorno)
const sacar = (contorno, d) =>
  recortes.union([[contorno]], ...franjas([contorno], d, -1).map(f => [f]))[0].slice(0, 1);

const cortar = (a, b) => recortes.intersection([a], [b]);
const quitar = (a, ...b) => recortes.difference([a], ...b.map(p => [p]));
const juntar = (...a) => recortes.union(...a.map(p => [p]));

const muro = (r, h, b = 0, c) => ({ r: typeof r[0][0] == 'number' ? [r] : r, b, h, ...(c ? { c } : {}) });

// Un cuerpo con su tejado: muros hasta el alero y, encima, la cubierta en rodajas hasta la cumbrera, con la
// misma pendiente por todos los lados (como un faldón de verdad). hastiales: [[p, q]…], los lados sin faldón
function cuerpo(poligono, alero, cumbre, { b = 0, c = 'teja', hastiales = [], paso = 0.55, vuelo = 0 } = {}) {
  const p = typeof poligono[0][0] == 'number' ? [poligono] : poligono,
    libres = (a, z) => hastiales.some(([m, n]) => enSegmento(a, m, n) && enSegmento(z, m, n)),
    piezas = [muro(p, alero, b)];
  let dentro = 0,
    fuera = 40;
  for (let i = 0; i < 12; i++) {
    const d = (dentro + fuera) / 2;
    if (meter(p, d, libres).length) dentro = d;
    else fuera = d;
  }
  const n = Math.max(3, Math.min(9, Math.round((cumbre - alero) / paso)));
  // La primera rodaja es el alero, que vuela un poco sobre el muro
  piezas.push(...sacarTodo(p, vuelo).map(r => muro(r, alero + 0.35, alero, c)));
  for (let i = 1; i <= n; i++)
    for (const r of meter(p, (dentro * (i - 0.4)) / n, libres))
      piezas.push(muro(r, alero + 0.35 + ((cumbre - alero - 0.35) * i) / n, alero, c));
  return piezas;
}
const enSegmento = (p, a, b) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
    t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1];
  return t > -0.5 && t < l + 0.5 && Math.abs((p[0] - a[0]) * u[1] - (p[1] - a[1]) * u[0]) < 0.4;
};
const sacarTodo = (p, d) =>
  d > 0 ? recortes.union([p], ...franjas(p, d, -1).map(f => [f])).filter(q => area(q) > 0.4) : [p];

// Una caja de ancho × fondo girada «giro» grados (contra las agujas del reloj)
function caja([x, y], ancho, fondo, giro, b, h, c) {
  return muro(rectangulo([x, y], ancho, fondo, giro), h, b, c);
}
function rectangulo([x, y], ancho, fondo, giro = 0) {
  const a = (giro * Math.PI) / 180,
    [co, se] = [Math.cos(a), Math.sin(a)];
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ].map(([i, j]) => {
    const u = (i * ancho) / 2,
      v = (j * fondo) / 2;
    return [x + u * co - v * se, y + u * se + v * co];
  });
}
const poligonoRegular = ([x, y], radio, lados, giro = 0) =>
  Array.from({ length: lados }, (_, i) => {
    const a = ((giro + (360 * i) / lados) * Math.PI) / 180;
    return [x + radio * Math.cos(a), y + radio * Math.sin(a)];
  });
// Una corona circular entre dos radios
const corona = (centro, fuera, dentro, lados = 48) => [
  poligonoRegular(centro, fuera, lados),
  poligonoRegular(centro, dentro, lados)
];

// Un pináculo: un pilar con su remate en punta
const pinaculo = (p, lado, giro, b, h, punta) => [
  caja(p, lado, lado, giro, b, h),
  ...[0.75, 0.5, 0.25].map((f, i) =>
    caja(p, lado * f, lado * f, giro, h + ((punta - h) * i) / 3, h + ((punta - h) * (i + 1)) / 3)
  )
];
// Un chapitel o tejado en pirámide sobre cualquier planta convexa
const piramide = (r, b, h, c = 'teja', n = 6) => {
  const cx = r.reduce((s, p) => s + p[0], 0) / r.length,
    cy = r.reduce((s, p) => s + p[1], 0) / r.length;
  return Array.from({ length: n }, (_, i) => {
    const f = 1 - (i + 0.4) / n;
    return muro(
      r.map(([x, y]) => [cx + (x - cx) * f, cy + (y - cy) * f]),
      b + ((h - b) * (i + 1)) / n,
      b + ((h - b) * i) / n,
      c
    );
  });
};
// Una cúpula de media naranja (o más alta: h - b no tiene por qué ser el radio)
const cupula = (centro, radio, lados, b, h, c, giro = 0, n = 8) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i + 0.35) / n;
    return muro(
      poligonoRegular(centro, radio * Math.sqrt(1 - t * t), lados, giro),
      b + ((h - b) * (i + 1)) / n,
      b + ((h - b) * i) / n,
      c
    );
  });

// Puntos repartidos entre A y B: n tramos iguales, el centro de cada uno
const tramos = (A, B, n) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  });
// n + 1 puntos de A a B, extremos incluidos
const postes = (A, B, n) =>
  Array.from({ length: n + 1 }, (_, i) => [A[0] + ((B[0] - A[0]) * i) / n, A[1] + ((B[1] - A[1]) * i) / n]);
const giroDe = (A, B) => (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI;

// Ventanas, balcones o arcos ciegos en una fachada de A a B (el exterior, a la derecha según se anda de A a B):
// planchas oscuras que asoman un poco del muro. arco: el remate, en medio punto
function vanos(A, B, n, ancho, b, h, { arco = false, c = 'hueco', sale = 0.14, margen = 0 } = {}) {
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]),
    u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l],
    a = [A[0] + u[0] * margen, A[1] + u[1] * margen],
    z = [B[0] - u[0] * margen, B[1] - u[1] * margen],
    giro = giroDe(A, B);
  return tramos(a, z, n).flatMap(([x, y]) => {
    const p = [x + (u[1] * sale) / 2, y - (u[0] * sale) / 2],
      plancha = (f, b0, h0) => caja(p, ancho * f, sale, giro, b0, h0, c);
    if (!arco) return [plancha(1, b, h)];
    const arranque = h - ancho / 2;
    return [
      plancha(1, b, arranque + ancho * 0.12),
      plancha(0.88, arranque + ancho * 0.12, arranque + ancho * 0.3),
      plancha(0.6, arranque + ancho * 0.3, arranque + ancho * 0.45)
    ];
  });
}
// Una moldura o cornisa a lo largo de A-B
function cornisa(A, B, b, h, sale = 0.35, c) {
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]),
    u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l];
  return caja(
    [(A[0] + B[0]) / 2 + (u[1] * sale) / 2, (A[1] + B[1]) / 2 - (u[0] * sale) / 2],
    l + sale,
    sale,
    giroDe(A, B),
    b,
    h,
    c
  );
}
// Una arquería de verdad, con el hueco abierto: n arcos de A a B, en un muro de «grueso» metros centrado en la
// línea, con pilares de «pilar» metros. b: de dónde arranca; h: hasta dónde llega el muro; clave: lo alto del arco
function arqueria(A, B, n, { grueso, pilar, b = 0, h, clave, niveles = 4, c }) {
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]),
    paso = l / n,
    radio = (paso - pilar) / 2,
    arranque = clave - radio,
    giro = giroDe(A, B),
    piezas = [];
  const pie = (p, ancho, b0, h0) => caja(p, ancho, grueso, giro, b0, h0, c);
  for (const p of postes(A, B, n)) {
    piezas.push(pie(p, pilar, b, arranque));
    for (let i = 0; i < niveles; i++) {
      const y = (i + 0.6) / niveles;
      piezas.push(
        pie(
          p,
          paso - 2 * radio * Math.sqrt(1 - Math.min(0.995, y * y)),
          arranque + (radio * i) / niveles,
          arranque + (radio * (i + 1)) / niveles
        )
      );
    }
  }
  if (h > clave)
    piezas.push(caja([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], l + pilar, grueso, giro, clave, h, c));
  return piezas;
}

module.exports = {
  area,
  meter,
  sacar,
  cortar,
  quitar,
  juntar,
  muro,
  cuerpo,
  caja,
  rectangulo,
  poligonoRegular,
  corona,
  pinaculo,
  piramide,
  cupula,
  tramos,
  postes,
  giroDe,
  vanos,
  cornisa,
  arqueria
};
