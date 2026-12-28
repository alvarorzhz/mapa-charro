// Más edificios de la capital modelados para el mapa en 3D (los usa edificios-monumentos.js), con las mismas
// fuentes y medidas que modelos-monumentos.js: plantas de OpenStreetMap, cuerpos y cumbreras de la ortofoto PNOA
// y alturas del modelo LiDAR del IGN. Las ventanas, las portadas y los remates son aproximados.
//  - DE_LA_APP: monumentos de MONUMENTOS, por su id (se juntan con MODELOS);
//  - EMBLEMATICOS: los que no están en MONUMENTOS: llevan su id de OSM y el nombre que se lee en el 3D.
// Cada modelo recibe las plantas del edificio, [contorno, ...patios], en metros desde su «centro».
const F = require('./formas-3d');
const { cuerpo, muro, caja, vanos, cornisa, pinaculo, piramide, cupula, postes, giroDe } = F;

const util = p => F.area(p) > 6 && F.meter(p, 0.8).length > 0;
const largo = ([a, b], [c, d]) => Math.hypot(c - a, d - b);
// Un edificio por zonas: [[polígono, alero, cumbre, opciones], …]. Cada zona se queda con la parte de la planta
// que no han cogido las anteriores, y lo que sobra lleva el tejado de «resto»
function porZonas(planta, zonas, resto) {
  const piezas = [];
  let quedan = [planta];
  for (const [zona, alero, cumbre, op] of zonas) {
    for (const q of quedan)
      for (const p of F.cortar(q, [zona]).filter(util)) piezas.push(...techo(p, alero, cumbre, op));
    quedan = quedan.flatMap(q => F.quitar(q, [zona])).filter(util);
  }
  return resto ? [...piezas, ...quedan.flatMap(p => techo(p, ...resto))] : piezas;
}
// Con cumbre, tejado; sin ella, cubierta plana con su pretil
const techo = (p, alero, cumbre, op = {}) =>
  cumbre
    ? cuerpo(p, alero, cumbre, { vuelo: 0.3, ...op })
    : [
        muro(p, alero, 0, op.c),
        ...F.quitar(p, ...F.meter(p, 0.5)).map(q => muro(q, alero + 0.7, alero, op.c))
      ];
// Los lados de una planta con el exterior (o el patio) a la derecha según se anda
const lados = (r, patio = false) => {
  const a = largo(r[0], r[r.length - 1]) < 0.01 ? r.slice(0, -1) : r,
    s = a.reduce((t, [x, y], i) => t + x * a[(i + 1) % a.length][1] - a[(i + 1) % a.length][0] * y, 0),
    o = s > 0 == !patio ? a : [...a].reverse();
  return o.map((p, i) => [p, o[(i + 1) % o.length]]);
};
// Filas de ventanas [b, h] en todos los lados largos: una cada «cada» metros
const ventanas = (r, filas, { cada = 3.6, ancho = 1.1, min = 5, patio = false, arco = false } = {}) =>
  lados(r, patio)
    .filter(l => largo(...l) >= min)
    .flatMap(([A, B]) =>
      filas.flatMap(([b, h]) =>
        vanos(A, B, Math.max(1, Math.round((largo(A, B) - 1) / cada)), ancho, b, h, { margen: 0.5, arco })
      )
    );
const cornisas = (r, b, h, sale = 0.3, patio = false) =>
  lados(r, patio)
    .filter(l => largo(...l) > 2)
    .map(([A, B]) => cornisa(A, B, b, h, sale));
// Un punto del lado A-B, a una fracción t
const en = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
// Una portada: el recuadro que sobresale del muro y la puerta en arco. t: por dónde va el centro
function portada(A, B, t, ancho, alto, { puerta = ancho * 0.45, clave = alto * 0.45, n = 1 } = {}) {
  const l = largo(A, B),
    tramo = d => [en(A, B, t - d / 2 / l), en(A, B, t + d / 2 / l)],
    [a, b] = tramo(ancho),
    fuera = [((B[1] - A[1]) / l) * 0.4, (-(B[0] - A[0]) / l) * 0.4],
    [c, d] = tramo(Math.min(ancho - 0.6, puerta * n * 1.2)).map(p => [p[0] + fuera[0], p[1] + fuera[1]]);
  return [
    cornisa(a, b, 0, alto, 0.4, 'claro'),
    cornisa(a, b, alto, alto + 0.4, 0.7),
    ...vanos(c, d, n, puerta, 0, clave, { arco: true })
  ];
}
// Ejes propios de un edificio girado: de (a lo largo, a lo ancho) a metros
const ejes = giro => {
  const g = (giro * Math.PI) / 180,
    p = (u, v) => [u * Math.cos(g) - v * Math.sin(g), u * Math.sin(g) + v * Math.cos(g)];
  return { p, zona: (u0, u1, v0, v1) => [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)] };
};
// Una espadaña: un muro con sus huecos de campana y el remate escalonado
function espadana(c, ancho, giro, b, h, huecos = 2) {
  const g = (giro * Math.PI) / 180,
    q = (s, d) => [c[0] + s * Math.cos(g) - d * Math.sin(g), c[1] + s * Math.sin(g) + d * Math.cos(g)],
    a = ancho / 2 - 0.4;
  return [
    caja(c, ancho, 1, giro, b, h - 1),
    caja(c, ancho * 0.6, 1, giro, h - 1, h - 0.4),
    caja(c, ancho * 0.25, 1, giro, h - 0.4, h + 0.4),
    ...vanos(q(-a, -0.5), q(a, -0.5), huecos, 0.9, h - 3.2, h - 1.3, { arco: true }),
    ...vanos(q(a, 0.5), q(-a, 0.5), huecos, 0.9, h - 3.2, h - 1.3, { arco: true })
  ];
}
// Contrafuertes repartidos por un muro
const contrafuertes = (A, B, n, h, sale = 1.1) =>
  postes(A, B, n).map(p => caja(p, 0.9, sale * 2, giroDe(A, B), 0, h));

const DE_LA_APP = {
  // Base cuadrada, cuerpo octogonal y ocho garitas que asoman en cada cara
  clavero: {
    centro: [-5.663275, 40.962781],
    piezas() {
      const c = [0, 0.1],
        giro = -21,
        garitas = F.poligonoRegular(c, 4.6, 8, giro),
        piezas = [
          caja(c, 8.9, 8.9, giro, 0, 13),
          caja(c, 9.2, 9.2, giro, 12.6, 13),
          muro(F.poligonoRegular(c, 4.75, 8, giro + 22.5), 23.4, 13),
          muro(
            [F.poligonoRegular(c, 4.95, 8, giro + 22.5), F.poligonoRegular(c, 4.2, 8, giro + 22.5)],
            24.6,
            23.4
          )
        ];
      for (const g of garitas) {
        [0.45, 0.75, 1.05].forEach((r, i) =>
          piezas.push(muro(F.poligonoRegular(g, r, 10), 17.4 + (i + 1) * 0.6, 17.4 + i * 0.6))
        );
        piezas.push(
          muro(F.poligonoRegular(g, 1.05, 10), 24.8, 19.2),
          muro(F.poligonoRegular(g, 1.2, 10), 23.6, 23.2)
        );
        piezas.push(muro(F.poligonoRegular(g, 1.2, 10), 19.5, 19.2));
      }
      const base = F.rectangulo(c, 8.9, 8.9, giro);
      piezas.push(...ventanas(base, [[8.4, 10]], { cada: 9, ancho: 0.9, min: 4 }));
      piezas.push(...vanos(base[1], base[2], 1, 1.5, 0, 2.8, { arco: true }));
      return piezas;
    }
  },
  // Planta redonda, tejado en cono, las naves asomando por encima y la espadaña
  sanmarcos: {
    centro: [-5.663842, 40.969645],
    piezas([[r]]) {
      return [
        ...cuerpo([r], 7.8, 10.6, { vuelo: 0.4 }),
        ...cuerpo([F.rectangulo([-0.3, -0.8], 8, 8.4, -4)], 11.6, 13.8, { b: 8, vuelo: 0.2 }),
        ...espadana([4, -1.6], 4.4, 86, 8, 15.4),
        // Saeteras, los canecillos del alero y la puerta
        ...lados(r)
          .filter((_, i) => i % 3 == 0)
          .flatMap(([A, B]) => vanos(A, B, 1, 0.45, 3.6, 5.6)),
        ...cornisas(r, 7.3, 7.8, 0.25),
        ...portada(...lados(r)[11], 0.5, 3.4, 4.6)
      ];
    }
  },
  'casa-muertes': {
    centro: [-5.666436, 40.96574],
    piezas([p]) {
      const A = [-8.4, 5.9],
        B = [-9.8, -3.6];
      return [
        ...cuerpo(p, 11.2, 14.8, { vuelo: 0.4 }),
        // La portada: puerta en arco, el balcón con el busto del arzobispo Fonseca y dos ventanas con las calaveras
        ...portada(A, B, 0.55, 3.8, 10.2, { puerta: 2, clave: 3.6 }),
        cornisa(en(A, B, 0.36), en(A, B, 0.74), 4.4, 4.7, 0.8),
        ...vanos(
          en(A, B, 0.45).map((v, i) => v - (i ? 0 : 0.42)),
          en(A, B, 0.65).map((v, i) => v - (i ? 0 : 0.42)),
          1,
          1.3,
          4.9,
          7.3
        ),
        ...vanos(en(A, B, 0.02), en(A, B, 0.3), 1, 1, 5, 7),
        ...vanos(en(A, B, 0.78), en(A, B, 1), 1, 1, 5, 7),
        ...vanos(A, B, 2, 0.9, 8.4, 9.8, { margen: 0.3 }),
        cornisa(A, B, 10.7, 11.2, 0.4)
      ];
    }
  },
  // Cuatro arcos a la calle, el piso noble con sus medallones y la galería de arriba; dentro, el patio
  'palacio-salina': {
    centro: [-5.664481, 40.963073],
    piezas([p]) {
      const A = [23.9, -19.5],
        B = [26.8, -1.2],
        patio = p[1];
      return [
        ...cuerpo(p, 13, 16.2, { vuelo: 0.4 }),
        ...vanos(A, B, 4, 3.4, 0, 6.2, { arco: true, margen: 0.6 }),
        cornisa(A, B, 6.6, 7, 0.4),
        ...vanos(A, B, 4, 1.4, 7.6, 10, { margen: 0.6 }),
        cornisa(A, B, 10.5, 10.8, 0.3),
        ...vanos(A, B, 12, 0.95, 11.1, 12.6, { arco: true, margen: 0.6 }),
        cornisa(A, B, 12.7, 13.2, 0.5),
        ...(patio
          ? [
              ...ventanas(patio, [[0, 5.4]], { patio: true, arco: true, ancho: 2.4, cada: 3.4 }),
              ...cornisas(patio, 6, 6.4, 0.9, true),
              ...ventanas(patio, [[7.4, 9.8]], { patio: true, cada: 3.4 })
            ]
          : [])
      ];
    }
  },
  // Tres patios en fila, dos torres en las esquinas de la fachada (al norte) y otras dos a los lados
  calatrava: {
    centro: [-5.661077, 40.959785],
    piezas([p]) {
      const torres = [
          [
            [-24.9, 51.5],
            [-14.5, 51],
            [-15, 40.5],
            [-25.4, 41]
          ],
          [
            [19.6, 48.8],
            [30.2, 48],
            [29.4, 37.5],
            [18.9, 38]
          ],
          [
            [-30, 28.5],
            [-19, 28],
            [-19.6, 17],
            [-30.4, 17.6]
          ],
          [
            [17.4, 24.8],
            [28, 24.4],
            [27.4, 12],
            [16.8, 12.6]
          ]
        ],
        A = [19.6, 44.2],
        B = [-14.5, 46.4];
      return [
        ...porZonas(
          p,
          torres.map((t, i) => [t, i < 2 ? 19.2 : 20.6, i < 2 ? 21.4 : 23.6]),
          [12.4, 15.4]
        ),
        ...torres.flatMap((t, i) =>
          ventanas(t, [[i < 2 ? 15.4 : 16.4, i < 2 ? 17.8 : 19]], { cada: 4, ancho: 1.2 })
        ),
        ...ventanas(
          p[0],
          [
            [1.6, 3.8],
            [6, 8.2],
            [9.8, 11.4]
          ],
          { cada: 4.4 }
        ),
        ...p
          .slice(1)
          .flatMap(q => [
            ...ventanas(q, [[0, 4.6]], { patio: true, arco: true, ancho: 2.4, cada: 3.6 }),
            ...ventanas(q, [[6.4, 8.8]], { patio: true, cada: 3.6 }),
            ...cornisas(q, 5.3, 5.7, 0.3, true)
          ]),
        ...portada(A, B, 0.5, 7, 12.4, { puerta: 3, clave: 5.4 }),
        cornisa(A, B, 11.9, 12.5, 0.5)
      ];
    }
  },
  // El graderío baja hacia el césped y la cubierta sube hacia él
  helmantico: {
    centro: [-5.665037, 40.995508],
    piezas([p]) {
      const [fuera, campo] = p,
        ANCHO = 20,
        N = 5,
        anillo = (i, j) =>
          F.meter([fuera], (ANCHO * i) / N).flatMap(q =>
            F.quitar(q, ...F.meter([fuera], (ANCHO * j) / N), [campo])
          ),
        piezas = [];
      for (const q of F.quitar([fuera], ...F.meter([fuera], 0.8))) piezas.push(muro(q, 8, 0));
      for (let i = 0; i < N; i++)
        for (const q of anillo(i, i + 1).filter(util)) {
          piezas.push(muro(q, 7 - i, 0)); // las gradas
          piezas.push(muro(q, 8.9 + i * 0.85, 8 + i * 0.85, 'claro')); // la cubierta
        }
      piezas.push(
        ...ventanas(
          fuera,
          [
            [0, 3.4],
            [4.6, 6.8]
          ],
          { cada: 6, ancho: 2.6 }
        )
      );
      piezas.push(...F.meter([campo], 5).map(q => muro(q, 2.4, 0, 'cesped')));
      return piezas;
    }
  },
  // El centro comercial al oeste, más alto, y el vestíbulo acristalado de la estación al este
  'estacion-tren': {
    centro: [-5.648851, 40.97196],
    piezas([p]) {
      const alto = [
          [-90, -20],
          [-55, -75],
          [-1, -42],
          [-26.8, 7],
          [-64, 5]
        ],
        este = [
          [42, 70],
          [90, 40],
          [90, -10],
          [58, -10],
          [36, 34]
        ],
        N = [
          [49.2, 66.2],
          [27.1, 54.2]
        ];
      return [
        ...porZonas(
          p,
          [
            [alto, 18, 0],
            [este, 11.2, 0, { c: 'claro' }]
          ],
          [9.8, 0, { c: 'claro' }]
        ),
        ...lados(p[0])
          .filter(l => largo(...l) > 12)
          .flatMap(([A, B]) =>
            [
              [1, 4.4],
              [5.4, 8.8]
            ].flatMap(([b, h]) =>
              vanos(A, B, Math.round(largo(A, B) / 5), 4.2, b, h, { c: 'cristal', margen: 0.6 })
            )
          ),
        ...vanos(...N, 1, 16, 0.5, 9.6, { c: 'cristal', sale: 0.3 }),
        // Los lucernarios redondos de la cubierta
        ...[
          [-7, -5],
          [3, -1],
          [30, 19],
          [40, 24]
        ].flatMap(q => cupula(q, 3, 16, 9.8, 11, 'cristal', 0, 3))
      ];
    }
  }
};

const EMBLEMATICOS = {
  ursulas: {
    n: 'Convento de las Úrsulas',
    osm: 'relation/1183895',
    centro: [-5.667103, 40.966314],
    piezas([p]) {
      const capilla = [
          [-1, -49.6],
          [4.5, -57],
          [20, -59],
          [27, -46],
          [20.3, -39.5],
          [9, -33],
          [5.4, -38.7]
        ],
        nave = [
          [-21, -38],
          [-1, -49.6],
          [5.4, -38.7],
          [-14.6, -26.6]
        ],
        borde = F.cortar(p, [capilla])[0][0];
      return [
        ...porZonas(
          p,
          [
            [capilla, 24.6, 27],
            [nave, 18, 21]
          ],
          [9.6, 12.6]
        ),
        // La capilla mayor, con ventanales, crestería y pináculos
        ...ventanas(borde, [[11, 20]], { cada: 9, ancho: 1.5, min: 3, arco: true }),
        ...cornisas(borde, 23.8, 25.4, 0.35),
        ...lados(borde)
          .filter(l => largo(...l) > 2.4)
          .flatMap(([A, B]) => pinaculo(A, 0.9, giroDe(A, B), 0, 25.4, 28)),
        ...vanos([-17.6, -36.7], [-9.7, -41.4], 2, 1.1, 10, 15, { arco: true }),
        ...ventanas(p[0], [[5.6, 7.2]], { cada: 6, min: 14 }),
        ...p.slice(1).flatMap(q =>
          ventanas(
            q,
            [
              [0, 3.6],
              [5, 7]
            ],
            { patio: true, arco: true, cada: 3.4, ancho: 1.8 }
          )
        )
      ];
    }
  },
  spiritus: {
    n: 'Iglesia de Sancti Spiritus',
    osm: 'way/48707219',
    centro: [-5.65916, 40.965336],
    piezas([p]) {
      const alta = [
          [-9.2, -7.9],
          [14, -11],
          [20.6, -9.4],
          [25, -4],
          [22.4, 1.6],
          [15, 4],
          [-7.8, 6.9]
        ],
        coro = [
          [-30, -6.5],
          [-9.2, -8.9],
          [-7.8, 6],
          [-28, 8.4]
        ];
      return [
        ...porZonas(
          p,
          [
            [alta, 19.6, 24],
            [coro, 15.6, 18.6]
          ],
          [7.6, 10.4]
        ),
        ...contrafuertes([-7, 6.9], [15, 4.2], 3, 18),
        ...vanos([15, 4], [-7.8, 6.9], 3, 1.3, 12, 17, { arco: true }),
        ...vanos([-9.2, -7.9], [14, -11], 3, 1.3, 13, 17.5, { arco: true, sale: 0.3 }),
        // La portada renacentista, al sur
        ...portada([-9, -12.2], [13.6, -15.4], 0.45, 6, 9.4, { puerta: 2.4, clave: 4.4 })
      ];
    }
  },
  'san-benito': {
    n: 'Iglesia de San Benito',
    osm: 'way/46928273',
    centro: [-5.666131, 40.963808],
    piezas([p]) {
      const campanario = [
          [4.2, 4.6],
          [11.4, 4.8],
          [11.2, 10.8],
          [4, 10.7]
        ],
        nave = [
          [-15.4, -8.3],
          [7.4, -8.3],
          [7.4, -5.8],
          [13.4, -4],
          [13, 7.7],
          [4, 7.7],
          [-15.4, 7.7]
        ],
        O = [
          [-15.3, 6.2],
          [-15.1, -6.7]
        ];
      return [
        ...porZonas(
          p,
          [
            [campanario, 22, 24.2],
            [nave, 15.2, 18.6]
          ],
          [6.4, 8.2]
        ),
        ...ventanas(campanario, [[17.6, 20.6]], { cada: 3, arco: true }),
        // Los contrafuertes en diagonal de las esquinas
        caja([-16, 8.4], 3.4, 1.5, -45, 0, 14.6),
        caja([-15.6, -8.8], 3.4, 1.5, 50, 0, 14.6),
        caja([13.4, -5.4], 2.6, 1.5, -45, 0, 12),
        ...portada(...O, 0.5, 5.4, 11, { puerta: 2.4, clave: 5 }),
        ...vanos([-5, 7.7], [-13.8, 7.6], 1, 1.3, 8.6, 12.6, { arco: true }),
        ...vanos([-13.7, -8.3], [-5, -8.3], 1, 1.3, 8.6, 12.6, { arco: true })
      ];
    }
  },
  'san-cristobal': {
    n: 'Iglesia de San Cristóbal',
    osm: 'way/75497873',
    centro: [-5.659182, 40.963926],
    piezas([p]) {
      const zonas = [
        [
          [
            [-2.6, -3],
            [5.4, -2.4],
            [4.9, 5],
            [-3, 4.3]
          ],
          11.2,
          13.6
        ],
        [
          [
            [-16, -7],
            [-2.6, -5.6],
            [-3, 4.4],
            [-16, 3]
          ],
          8.6,
          11.6
        ],
        [
          [
            [-4, 4.2],
            [9.6, 5.2],
            [9.4, 13],
            [-4, 12]
          ],
          8.4,
          11
        ],
        [
          [
            [5.3, -2.6],
            [16, -2.6],
            [16, 7],
            [4.9, 5.3]
          ],
          7.4,
          9.8
        ],
        [
          [
            [-1.8, -11.6],
            [8.4, -10.6],
            [7.6, -2.6],
            [-2.6, -3]
          ],
          6.6,
          8.8
        ],
        [
          [
            [7.6, -8],
            [13, -8],
            [13, -2.6],
            [7.4, -2.6]
          ],
          4.6,
          5.6
        ]
      ];
      return [
        ...porZonas(p, zonas, [2.6, 0]),
        ...vanos([-7.4, 3.5], [-14.5, 2.2], 2, 0.6, 4.4, 6.6, { arco: true }),
        ...vanos([-3.2, 9.4], [-2.4, 5], 1, 0.6, 4.4, 6.6, { arco: true }),
        ...vanos([14.3, 3], [14.4, 0.6], 1, 0.6, 3.6, 5.8, { arco: true }),
        ...portada([-14.5, 2.2], [-13.6, -6.4], 0.5, 3.4, 5, {})
      ];
    }
  },
  barbalos: {
    n: 'Iglesia de San Juan de Barbalos',
    osm: 'way/49590962',
    centro: [-5.666217, 40.967842],
    piezas([p]) {
      const nave = [
          [-11.5, -6],
          [10.4, -7],
          [10.8, 5],
          [-11, 7]
        ],
        pies = [
          [-18, -5],
          [-11.5, -5],
          [-11, 7],
          [-18, 7]
        ];
      return [
        ...porZonas(
          p,
          [
            [nave, 8.6, 11.4],
            [pies, 7.4, 9]
          ],
          [7.2, 9.4]
        ),
        ...espadana([-11.2, 0.8], 5.6, 88, 7, 13.8),
        ...vanos([-11.4, -3.9], [11.8, -5.5], 4, 0.55, 4.6, 6.8, { arco: true }),
        ...vanos([12.9, 3.8], [-11, 5.2], 4, 0.55, 4.6, 6.8, { arco: true }),
        ...portada([-16.3, -3.5], [11.8, -5.5], 0.3, 3.8, 5.4),
        ...vanos([16.1, -2.5], [15.6, 1.4], 1, 0.6, 3.4, 5.6, { arco: true })
      ];
    }
  },
  santiago: {
    n: 'Iglesia de Santiago del Arrabal',
    osm: 'way/48871724',
    centro: [-5.668291, 40.958811],
    piezas([p]) {
      const { zona, p: q } = ejes(-20);
      return [
        ...porZonas(
          p,
          [
            [zona(-7, 3.4, -3.7, 3.5), 14, 17],
            [zona(3.4, 14, -3.7, 3.4), 9, 11.8],
            [zona(-7, 14, 3.4, 11), 7.8, 10.2],
            [zona(-7, 14, -13, -3.7), 7.4, 10.4]
          ],
          [7.6, 9.6]
        ),
        // Las arquerías ciegas de ladrillo de los ábsides y las ventanas del cuerpo alto
        ...ventanas(
          p[0],
          [
            [1.6, 3.6],
            [4.4, 6.4]
          ],
          { cada: 1.9, ancho: 1, min: 1, arco: true }
        ),
        ...vanos(q(-7, -3.7), q(3.4, -3.7), 3, 0.8, 11.2, 13, { arco: true }),
        ...vanos(q(3.4, 3.5), q(-7, 3.5), 3, 0.8, 11.2, 13, { arco: true })
      ];
    }
  },
  cantuariense: {
    n: 'Iglesia de Santo Tomás Cantuariense',
    osm: 'way/59108128',
    centro: [-5.660229, 40.960177],
    piezas([p]) {
      const { zona, p: q } = ejes(-27),
        campanario = zona(-14.3, -9, -4.1, 5);
      return [
        ...porZonas(
          p,
          [
            [campanario, 14.8, 16.8],
            [zona(-9, -1.6, -6, 7), 8.8, 11.4],
            [zona(-1.6, 6.4, -12, 12), 8.8, 11.4]
          ],
          [7.2, 9.6]
        ),
        ...ventanas(campanario, [[11.2, 13.6]], { cada: 3, ancho: 1, min: 4, arco: true }),
        ...cornisas(campanario, 10.2, 10.5),
        ...lados(p[0])
          .filter(([A, B]) => A[0] > 11 && B[0] > 11 && largo(A, B) > 1.3)
          .flatMap(l => vanos(...l, 1, 0.55, 3, 5.2, { arco: true })),
        ...vanos(q(-9, -4.2), q(-1.6, -4.2), 2, 0.6, 4.6, 6.8, { arco: true, sale: 0.4 }),
        ...portada([-0.5, 5.8], [-10.6, 11], 0.4, 3.4, 5.4)
      ];
    }
  },
  'san-julian': {
    n: 'Iglesia de San Julián',
    osm: 'way/48545323',
    centro: [-5.662052, 40.964842],
    piezas([p]) {
      const campanario = [
        [-25.4, -2],
        [-17.4, -3.2],
        [-16.3, 7.4],
        [-24, 8.2]
      ];
      return [
        ...porZonas(p, [[campanario, 21, 23.4]], [14, 18.4]),
        ...ventanas(campanario, [[17, 19.8]], { cada: 3.6, ancho: 1.3, arco: true }),
        ...cornisas(campanario, 15.6, 16),
        ...vanos([12.5, 4], [-16, 7.6], 5, 1, 9.4, 12.4, { arco: true, sale: 0.6 }),
        ...vanos([-19.1, -5.6], [10.6, -9.4], 5, 1, 9.4, 12.4, { arco: true, sale: 0.4 }),
        ...portada([3.1, 7.1], [-4, 8.1], 0.5, 4, 6.4)
      ];
    }
  },
  'san-sebastian': {
    n: 'Iglesia de San Sebastián',
    osm: 'way/48871734',
    centro: [-5.665732, 40.961732],
    piezas([p]) {
      const alto = [
          [-1.8, 8.8],
          [8.5, -0.5],
          [9.6, -1.4],
          [21, 9],
          [8, 20.6]
        ],
        c = [-6.6, -5.6],
        A = [-20.4, -12.2],
        B = [-11.4, -20.1],
        tambor = F.poligonoRegular(c, 6.2, 8, 22.5);
      return [
        ...porZonas(p, [[alto, 23.8, 28]], [14.6, 17]),
        ...ventanas(
          alto,
          [
            [15.6, 17.8],
            [19.6, 21.8]
          ],
          { cada: 4, min: 8 }
        ),
        // El cimborrio de ocho lados, con su tejado de pizarra y la linterna
        muro(tambor, 21, 14),
        ...ventanas(tambor, [[16.8, 19.8]], { cada: 9, ancho: 1.3, min: 3 }),
        ...cornisas(tambor, 20.6, 21.2),
        ...piramide(F.poligonoRegular(c, 6.5, 8, 22.5), 21.2, 27.4, 'pizarra', 8),
        muro(F.poligonoRegular(c, 1.1, 8, 22.5), 28.4, 26.4),
        ...piramide(F.poligonoRegular(c, 1.3, 8, 22.5), 28.4, 30, 'pizarra', 3),
        ...portada(A, B, 0.5, 5.4, 13, { puerta: 2.6, clave: 4.8 }),
        cornisa(A, B, 14, 14.8, 0.6)
      ];
    }
  },
  'san-pablo': {
    n: 'Iglesia de San Pablo',
    osm: 'relation/911154',
    centro: [-5.663438, 40.961899],
    piezas([p]) {
      const { zona, p: q } = ejes(-24.8),
        crucero = zona(0, 13, -6, 6);
      return [
        ...porZonas(
          p,
          [
            [crucero, 21, 27],
            [zona(-18.5, 0, -5.4, 5.4), 16, 20],
            [zona(0, 18.5, -12, -6), 12.4, 17.6],
            [zona(-18.5, 0, -12, -5.4), 9.4, 12.6]
          ],
          [11, 13.6]
        ),
        ...ventanas(crucero, [[17.6, 19.8]], { cada: 6, ancho: 1.4 }),
        ...espadana(q(-12.6, 5.6), 3.4, -24.8, 12, 21.4, 2),
        cornisa(q(-17.8, 5.4), q(-17.8, -5.4), 15.4, 17, 0.5),
        ...portada(q(-17.8, 11.3), q(-17.8, -11.3), 0.5, 6, 9, { puerta: 2.6, clave: 4.8 }),
        ...vanos(q(-17.8, 5.4), q(-17.8, -5.4), 1, 1.8, 10.6, 13.6),
        ...vanos(q(-17.8, -11.3), q(17.8, -11.3), 6, 1, 5.6, 7.8)
      ];
    }
  },
  arrabal: {
    n: 'Iglesia Nueva del Arrabal',
    osm: 'relation/1157342',
    centro: [-5.668883, 40.955047],
    piezas([p]) {
      const { zona, p: q } = ejes(-24),
        piezas = porZonas(
          p,
          [
            [zona(-20, 26, -5.6, 4.8), 15.8, 18.8],
            [zona(-20, 26, -13, -5.6), 9.6, 14]
          ],
          [9.6, 11.8]
        );
      // Las dos torres redondas de la fachada
      for (const c of [
        [-15.6, 12],
        [-21.6, -2.4]
      ]) {
        piezas.push(muro(F.poligonoRegular(c, 3.6, 24), 25.6, 0));
        piezas.push(
          muro(F.corona(c, 3.8, 3.1, 24), 26.8, 25.6),
          muro(F.poligonoRegular(c, 3.8, 24), 20.4, 20)
        );
        for (const [i, r] of lados(F.poligonoRegular(c, 3.6, 24)).entries())
          if (i % 3 == 0) piezas.push(...vanos(...r, 1, 0.8, 21.4, 24.4, { arco: true, sale: 0.2 }));
      }
      piezas.push(
        ...contrafuertes(q(-14, 4.8), q(16, 4.8), 4, 15.4),
        ...contrafuertes(q(-12, -5.6), q(16, -5.6), 3, 15.4)
      );
      piezas.push(...vanos(q(16, 4.8), q(-14, 4.8), 4, 1.3, 12.4, 15, { arco: true }));
      piezas.push(...portada([-15.3, 11.6], [-20.3, 3.3], 0.6, 5, 8, { puerta: 2.6, clave: 5 }));
      return piezas;
    }
  },
  'escuelas-menores': {
    n: 'Escuelas Menores',
    osm: 'relation/394490',
    centro: [-5.668203, 40.961404],
    piezas([p]) {
      const patio = p[1];
      return [
        ...cuerpo(p, 6.8, 10.2, { vuelo: 0.3 }),
        // El claustro: arcos mixtilíneos y la balaustrada barroca
        ...ventanas(patio, [[0.6, 4.8]], { patio: true, arco: true, cada: 3.9, ancho: 2.9 }),
        ...cornisas(patio, 6.4, 7.9, 0.35, true),
        ...lados(patio, true).flatMap(([A, B]) =>
          largo(A, B) < 5
            ? []
            : postes(A, B, Math.round(largo(A, B) / 3.9)).flatMap(c =>
                pinaculo(c, 0.45, giroDe(A, B), 6.6, 8.2, 9.4)
              )
        ),
        ...portada([20.6, 10.3], [28.8, 23.5], 0.5, 7, 9.4, { puerta: 2.4, clave: 4.4, n: 2 }),
        ...ventanas(p[0], [[3.4, 5]], { cada: 5.5, min: 10 })
      ];
    }
  },
  'hospital-estudio': {
    n: 'Hospital del Estudio',
    osm: 'relation/911043',
    centro: [-5.667688, 40.961435],
    piezas([p]) {
      const A = [22.7, -2.4],
        B = [-14.5, 20.1];
      return [
        ...cuerpo(p, 10, 14, { vuelo: 0.2 }),
        ...vanos(A, B, 9, 1.2, 6.2, 8.4),
        ...vanos(A, B, 9, 0.9, 2, 3.6),
        // La crestería y la portada en alfiz
        cornisa(A, B, 9.4, 11, 0.4),
        ...postes(A, B, 10).flatMap(c => pinaculo(c, 0.5, giroDe(A, B), 10, 11.4, 12.8)),
        ...portada(A, B, 0.55, 4.6, 9.4, { puerta: 2.4, clave: 4.2 }),
        ...vanos([17.8, -13.5], A, 3, 1.1, 6.2, 8.2)
      ];
    }
  },
  orellana: {
    n: 'Palacio de Orellana',
    osm: 'way/49590961',
    centro: [-5.664448, 40.962183],
    piezas([p]) {
      const esquina = [
          [1.6, -19],
          [11.4, -19],
          [12, -11],
          [1.2, -10.4]
        ],
        A = [11.6, -11],
        B = [13.7, 15.1];
      return [
        ...porZonas(
          p,
          [
            [esquina, 19, 22],
            [
              [
                [-0.4, -10.4],
                [15, -11],
                [15, 17],
                [3.4, 17],
                [2.6, 8],
                [-0.4, 6]
              ],
              13,
              15.6
            ]
          ],
          [9, 12.4]
        ),
        ...ventanas(
          esquina,
          [
            [8, 10.2],
            [15.4, 18]
          ],
          { cada: 3, ancho: 1.4, arco: true }
        ),
        ...vanos(A, B, 6, 1.4, 7.6, 10.2),
        ...vanos(A, B, 6, 1, 2.4, 4.2),
        ...vanos(A, B, 12, 1, 11, 12.4, { arco: true }),
        cornisa(A, B, 6.2, 6.6, 0.35),
        ...portada(A, B, 0.42, 4.4, 6.4),
        // La galería que da al patio
        ...vanos([0, 5.2], [-0.7, -6.2], 3, 2.6, 0, 4.6, { arco: true }),
        ...vanos([0, 5.2], [-0.7, -6.2], 3, 2.6, 5.4, 8.2),
        ...vanos([-13.7, 6.7], [0, 5.2], 4, 2.4, 0, 4.4, { arco: true })
      ];
    }
  },
  abrantes: {
    n: 'Casa de Abrantes',
    osm: 'relation/412813',
    centro: [-5.664561, 40.961959],
    piezas([p]) {
      const alta = [
          [10, 8.4],
          [23, 5],
          [22.4, -5.2],
          [10, -4.6]
        ],
        sur = [
          [-7, -7.4],
          [9.4, -17],
          [9.8, -21],
          [2, -22]
        ],
        A = [19.4, -19.7],
        B = [21.4, 3.4];
      return [
        ...porZonas(
          p,
          [
            [alta, 16, 18.6],
            [sur, 5.6, 0]
          ],
          [8.8, 11.6]
        ),
        ...ventanas(alta, [[12.4, 15]], { cada: 3.4, ancho: 1.2, arco: true }),
        ...vanos([21, -5.2], B, 2, 1.3, 6.6, 9),
        ...portada([21, -5.2], B, 0.5, 3.6, 5.6),
        ...vanos(A, [19.1, -5.5], 4, 1.1, 5.4, 7.6),
        ...vanos(A, [19.1, -5.5], 4, 0.9, 1.8, 3.6)
      ];
    }
  },
  episcopal: {
    n: 'Palacio Episcopal',
    osm: 'way/666407266',
    centro: [-5.667364, 40.96064],
    piezas([p]) {
      const A = [3.7, -13.1],
        B = [12.4, 5.6];
      return [
        ...cuerpo(p, 12, 15.6, { vuelo: 0.4 }),
        ...ventanas(
          p[0],
          [
            [1.8, 3.8],
            [6.4, 9]
          ],
          { cada: 4 }
        ),
        ...cornisas(p[0], 5.2, 5.5, 0.25),
        ...cornisas(p[0], 11.4, 12, 0.4),
        ...portada(A, B, 0.5, 5, 10, { puerta: 2.4, clave: 4.2 })
      ];
    }
  },
  'arias-corvelle': {
    n: 'Palacio de Arias Corvelle',
    osm: 'relation/395500',
    centro: [-5.662896, 40.967601],
    piezas([p]) {
      const oeste = [
          [-25, -7],
          [-9.6, -16.4],
          [-7.4, -9.6],
          [-9.6, -8.2],
          [-2.5, 4.7],
          [6, 21],
          [-10, 27],
          [-14, 20]
        ],
        este = [
          [-9, -16.4],
          [8, -27],
          [25, 3.4],
          [12.8, 10],
          [6.6, -0.4],
          [1.8, -14.5],
          [-7.4, -9.6]
        ],
        A = [-10.3, 17.6],
        B = [-24.2, -7.1];
      return [
        ...porZonas(
          p,
          [
            [oeste, 11, 14],
            [este, 15.4, 18.2]
          ],
          [13.6, 15.4, { c: 'pizarra' }]
        ),
        ...vanos(A, B, 7, 1.2, 6.2, 8.8),
        ...vanos(A, B, 7, 1, 2, 4),
        cornisa(A, B, 5, 5.3, 0.3),
        cornisa(A, B, 10.4, 11, 0.4),
        ...portada(A, B, 0.5, 4, 5.4),
        ...ventanas(
          p[1],
          [
            [0, 4.2],
            [5.6, 8]
          ],
          { patio: true, cada: 3.6, ancho: 1.8, arco: true }
        )
      ];
    }
  },
  figueroa: {
    n: 'Palacio de Figueroa (Casino)',
    osm: 'relation/1192404',
    centro: [-5.664203, 40.965982],
    piezas([p]) {
      const [fuera, patio] = p;
      return [
        ...cuerpo(p, 14.2, 17.2, { vuelo: 0.4 }),
        ...cuerpo([patio], 10.6, 12, { c: 'cristal' }),
        ...ventanas(
          fuera,
          [
            [1.4, 4],
            [6, 8.8],
            [10.6, 12.8]
          ],
          { cada: 4, ancho: 1.3 }
        ),
        ...cornisas(fuera, 5, 5.3, 0.3),
        ...cornisas(fuera, 13.6, 14.2, 0.4),
        ...portada([-10.3, 4.5], [-13.6, -21.1], 0.4, 4.4, 9.4, { puerta: 2.4, clave: 4.6 })
      ];
    }
  },
  'maria-la-brava': {
    n: 'Casa de Doña María la Brava',
    osm: 'way/117346212',
    centro: [-5.665081, 40.966766],
    piezas([p]) {
      const A = [9.5, 11.6],
        B = [-17.5, -0.6];
      return [
        ...cuerpo(p, 10, 12.8, { vuelo: 0.4 }),
        // El gran arco de dovelas con su alfiz y los escudos
        ...portada(A, B, 0.55, 5.6, 7.4, { puerta: 2.8, clave: 4 }),
        ...vanos(A, B, 7, 1.1, 7.6, 9.2),
        ...vanos(en(A, B, 0.02), en(A, B, 0.4), 3, 0.8, 2.4, 3.8),
        ...vanos(en(A, B, 0.7), B, 2, 0.8, 2.4, 3.8),
        cornisa(A, B, 9.5, 10, 0.4)
      ];
    }
  },
  'banco-espana': {
    n: 'Banco de España',
    osm: 'way/182891250',
    centro: [-5.66376, 40.966946],
    piezas([p]) {
      const torres = [
          [
            [-15.4, 13.4],
            [-7.4, 11.6],
            [-5.6, 19.6],
            [-13.4, 21.4]
          ],
          [
            [-19.8, -16.6],
            [-9.6, -18.2],
            [-8.2, -8.4],
            [-18.2, -6.8]
          ]
        ],
        cubierta = [
          [-6.4, 6.6],
          [7.6, 4],
          [5.6, -9.4],
          [-8.4, -6.6]
        ];
      return [
        ...F.quitar(p, [cubierta]).flatMap(q =>
          porZonas(
            q,
            torres.map(t => [t, 22.4, 25.4]),
            [16.4, 19.6]
          )
        ),
        ...cuerpo([cubierta], 9.6, 12, { c: 'cristal' }),
        ...torres.flatMap(t => [
          ...ventanas(t, [[18.4, 21.2]], { cada: 2.8, ancho: 1.2, arco: true }),
          ...cornisas(t, 21.8, 22.6, 0.5)
        ]),
        ...ventanas(
          p[0],
          [
            [1.4, 4.2],
            [6.4, 9.6],
            [12, 14.4]
          ],
          { cada: 3.8, ancho: 1.4 }
        ),
        ...cornisas(p[0], 5.2, 5.7, 0.35),
        ...cornisas(p[0], 15.7, 16.4, 0.5),
        ...portada(p[0][2], p[0][1], 0.5, 6, 11, { puerta: 2.8, clave: 5 })
      ];
    }
  },
  congresos: {
    n: 'Palacio de Congresos',
    osm: 'relation/909228',
    centro: [-5.66965, 40.962662],
    piezas(plantas) {
      const [mayor, menor] = [...plantas].sort((a, b) => F.area(b) - F.area(a)),
        c = [8, -1],
        hueco = F.rectangulo(c, 27, 27, 47),
        A = [-26.8, -4.2],
        B = [5, -37.5];
      return [
        // Un cubo de piedra con la cubierta hundida y, en ella, la cúpula rebajada
        ...F.quitar(mayor, [hueco]).map(q => muro(q, 22)),
        muro(hueco, 20.4),
        ...cupula(c, 12.6, 40, 20.4, 22.6, 'claro', 0, 5),
        muro(F.poligonoRegular(c, 3, 24), 23, 22, 'cristal'),
        ...cornisas(mayor[0], 21, 22, 0.25),
        ...vanos(A, B, 1, 20, 0, 6.4, { c: 'cristal' }),
        ...vanos(B, [49.5, 3.1], 5, 2, 9, 11, {}),
        ...techo(menor, 13, 0),
        ...ventanas(
          menor[0],
          [
            [3, 5],
            [8, 10]
          ],
          { cada: 6, ancho: 2 }
        )
      ];
    }
  },
  liceo: {
    n: 'Teatro Liceo',
    osm: 'way/79570602',
    centro: [-5.662316, 40.96609],
    piezas([p]) {
      const escena = [
          [-0.6, -5.6],
          [16.2, 8.4],
          [26, 0.6],
          [16, -11],
          [9.6, -15]
        ],
        sur = [
          [4, -21],
          [17, -34],
          [26, -24],
          [18, -13]
        ],
        A = [-2.4, 32.9],
        B = [-24.8, 14.6];
      return [
        ...porZonas(
          p,
          [
            [escena, 19.4, 21.8],
            [sur, 16.8, 20.2]
          ],
          [14.4, 16.6]
        ),
        ...vanos(A, B, 7, 1.4, 6.4, 9.2),
        ...vanos(A, B, 7, 1.7, 0, 4, { arco: true }),
        ...vanos(A, B, 7, 1.1, 11, 12.8),
        cornisa(A, B, 5, 5.4, 0.35),
        cornisa(A, B, 13.8, 14.6, 0.5)
      ];
    }
  }
};

module.exports = { DE_LA_APP, EMBLEMATICOS };
