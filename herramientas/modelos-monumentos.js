// Modelos en 3D de los monumentos principales, hechos a mano sobre medidas (los usa edificios-monumentos.js; las
// formas, en formas-3d.js). Cada modelo recibe la planta del edificio en OpenStreetMap, en metros desde su
// «centro» ([lon, lat]; x al este, y al norte), y devuelve sus piezas.
// De dónde sale cada medida:
//  - plantas: OpenStreetMap; por dónde van las naves, los patios y las cumbreras: la ortofoto PNOA del IGN;
//  - alturas de aleros, cumbreras y torres: el modelo de alturas de edificios del IGN, hecho con LiDAR (cobertura
//    mdsn_e025 de https://wcs-mds.idee.es/mds, cada 2,5 m);
//  - lo que el LiDAR no recoge (la cúpula de la Purísima, los remates, el tamaño y el sitio exacto de ventanas y
//    arcos) es aproximado: está para reconocer el monumento, no para medirlo.
const F = require('./formas-3d');
const { cuerpo, muro, caja, vanos, cornisa, arqueria, pinaculo, piramide, cupula, postes, giroDe } = F;

// Los polígonos que quedan de la planta al quitarle unas zonas, cada uno con su tejado
// (las tiras de metro y medio o menos que sobran no son un cuerpo: se quedan sin dibujar)
const ancho = p => F.area(p) > 6 && F.meter(p, 0.8).length > 0;
const resto = (planta, zonas, alero, cumbre, op) =>
  F.quitar(planta, ...zonas.map(z => [z]))
    .filter(ancho)
    .flatMap(p => cuerpo(p, alero, cumbre, op));
const mover = ([x, y], [u, v], d) => [x + u * d, y + v * d];
const unidad = (A, B) => {
  const l = Math.hypot(B[0] - A[0], B[1] - A[1]);
  return [(B[0] - A[0]) / l, (B[1] - A[1]) / l];
};
// Vanos por dentro de un patio: sus lados, con el patio a la derecha
const ladosDePatio = p => {
  const s = p.reduce((a, [x, y], i) => a + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0),
    r = s > 0 ? [...p].reverse() : p;
  // El muro mira al patio: se anda con el patio a la derecha
  return r.map((a, i) => [a, r[(i + 1) % r.length]]);
};

const MODELOS = {
  // Cuatro pabellones de tres pisos sobre soportales: 88 arcos, balcones, la balaustrada con pináculos, el
  // Ayuntamiento al norte con su espadaña y el Pabellón Real al este
  plazamayor: {
    centro: [-5.664129, 40.964994],
    piezas(planta) {
      const S = [
          [30.9, -48],
          [-42.6, -28.6]
        ],
        O = [
          [-42.6, -28.6],
          [-24.4, 51.2]
        ],
        N1 = [
          [-24.4, 51.2],
          [1.4, 44]
        ],
        AY = [
          [1, 42.5],
          [29.5, 34.7]
        ],
        N2 = [
          [29.9, 36.1],
          [56, 29]
        ],
        E = [
          [56, 29],
          [30.9, -48]
        ],
        SOPORTAL = 4.6,
        ALERO = 15.6,
        piezas = [];
      // El contorno con las fachadas rectas, para que arcos y ventanas queden a ras del muro
      const recta = [...S, ...O.slice(1), ...N1.slice(1), ...AY, ...N2],
        fuera = F.sacar(recta, SOPORTAL),
        franja = F.sacar(recta, 13),
        ayto = [
          mover([1, 42.5], [0.26, 0.966], -1),
          mover([29.5, 34.7], [0.26, 0.966], -1),
          [33, 47],
          [4.2, 55]
        ],
        union = F.juntar(...planta),
        // Los pisos altos cierran la plaza entera, también por encima de las calles que entran por los arcos
        altos = F.quitar([fuera[0], recta], [ayto]);
      for (const q of altos) piezas.push(muro(q, ALERO, 5));
      for (const p of union) {
        for (const q of F.quitar(p, fuera)) piezas.push(muro(q, ALERO));
        for (const q of F.quitar(p, franja).filter(x => F.area(x) > 40))
          piezas.push(...cuerpo(q, ALERO, 18.3, { b: ALERO - 0.2 }));
      }
      for (const q of F.juntar(...altos, ...union.flatMap(p => F.cortar(p, franja))).flatMap(p =>
        F.quitar(p, [recta], [ayto])
      ))
        if (F.area(q) > 40) piezas.push(...cuerpo(q, ALERO, 19, { b: ALERO - 0.2 }));
      for (const [A, B] of [S, O, N1, N2, E]) {
        const l = Math.hypot(B[0] - A[0], B[1] - A[1]),
          n = Math.round(l / 3.7),
          u = unidad(A, B),
          dentro = [-u[1], u[0]], // hacia el edificio
          a = mover(A, dentro, 0.45),
          b = mover(B, dentro, 0.45);
        piezas.push(...arqueria(a, b, n, { grueso: 0.9, pilar: 0.95, h: 5, clave: 4.5, niveles: 3 }));
        for (const [b0, h0] of [
          [5.9, 8.2],
          [9.3, 11.5],
          [12.7, 14.6]
        ]) {
          piezas.push(...vanos(A, B, n, 1.25, b0, h0));
          piezas.push(cornisa(A, B, b0 - 0.3, b0 - 0.05, 0.6)); // el balcón corrido
        }
        piezas.push(cornisa(A, B, ALERO - 0.3, ALERO + 0.7, 0.3)); // la balaustrada
        for (const p of postes(A, B, n)) piezas.push(caja(p, 0.4, 0.4, giroDe(A, B), ALERO, ALERO + 2.1));
      }
      // Ayuntamiento: cinco arcos más altos, un piso noble y la espadaña con sus campanas
      {
        const [A, B] = AY,
          u = unidad(A, B),
          d = [-u[1], u[0]],
          giro = giroDe(A, B),
          medio = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2],
          fondo = 11,
          cuadro = [A, B, mover(B, d, fondo), mover(A, d, fondo)];
        piezas.push(
          muro([mover(A, d, SOPORTAL), mover(B, d, SOPORTAL), mover(B, d, fondo), mover(A, d, fondo)], 18)
        );
        piezas.push(...cuerpo(cuadro, 18, 21, { b: 7 }));
        piezas.push(
          ...arqueria(mover(A, d, 0.5), mover(B, d, 0.5), 5, { grueso: 1, pilar: 1.5, h: 7, clave: 6.3 })
        );
        piezas.push(...vanos(A, B, 5, 2, 8.2, 12), ...vanos(A, B, 5, 1.6, 13.4, 16));
        piezas.push(
          cornisa(A, B, 7.5, 7.9, 0.8),
          cornisa(A, B, 12.8, 13.1, 0.4),
          cornisa(A, B, 17.6, 19, 0.5)
        );
        for (const p of postes(A, B, 10)) piezas.push(...pinaculo(p, 0.5, giro, 18.8, 19.8, 21));
        const e = mover(medio, d, 0.8);
        piezas.push(caja(e, 9.5, 1.4, giro, 18, 21.4), caja(e, 7.5, 1.4, giro, 21.4, 23.6));
        piezas.push(caja(e, 5, 1.4, giro, 23.6, 24.6), caja(e, 2.6, 1.4, giro, 24.6, 25.6));
        const izq = mover(medio, u, -3),
          der = mover(medio, u, 3);
        for (const q of [0.05, 1.55]) {
          const f = p => mover(p, d, q);
          const [x, y] = q < 1 ? [izq, der] : [der, izq];
          piezas.push(...vanos(f(x), f(y), 3, 1.1, 21.7, 23.4, { arco: true }));
        }
        for (const s of [-4.4, 4.4]) piezas.push(...pinaculo(mover(e, u, s), 0.7, giro, 21.4, 22.6, 24));
      }
      // Pabellón Real: su ático asoma por encima de la balaustrada
      {
        const [A, B] = E,
          u = unidad(A, B),
          d = [-u[1], u[0]],
          giro = giroDe(A, B),
          c = mover([43.1, -10.8], d, 1);
        piezas.push(
          caja(c, 11.5, 2, giro, ALERO, 18.6),
          caja(c, 8, 2, giro, 18.6, 19.6),
          caja(c, 4, 2, giro, 19.6, 20.6)
        );
        const p = mover([43.1, -10.8], u, -4),
          q = mover([43.1, -10.8], u, 4);
        piezas.push(...vanos(p, q, 3, 1.2, 16.6, 18, {}));
      }
      return piezas;
    }
  },

  // Iglesia de nave única con capillas entre contrafuertes, cimborrio, cabecera ochavada y la gran fachada
  // bajo un arco de triunfo; al sur, el pórtico, el claustro de los Reyes y el resto del convento
  sanesteban: {
    centro: [-5.662568, 40.960297],
    piezas(planta) {
      const nave = [
          [-46.2, 26.4],
          [-5, 25.4],
          [-5, 42.6],
          [-46.2, 43.6]
        ],
        crucero = [
          [-5, 25],
          [12.5, 25],
          [12.5, 43.4],
          [-5, 43.4]
        ],
        brazoN = [
          [-3, 43.4],
          [12, 43.4],
          [12, 51.8],
          [-3, 51.8]
        ],
        brazoS = [
          [-3, 18.8],
          [12.3, 18.8],
          [12.3, 25],
          [-3, 25]
        ],
        cabecera = [
          [12.5, 27.6],
          [31, 27.6],
          [37.4, 32],
          [37.4, 40],
          [32.6, 44.6],
          [12.5, 44.6]
        ],
        capillas = [
          [-46.2, 43.4],
          [-3, 43.4],
          [-3, 50.6],
          [-46.8, 47.6]
        ],
        capillasCab = [
          [12, 44.6],
          [21.8, 44.6],
          [21.3, 52],
          [12, 51.8]
        ],
        abside = [
          [-1, 51.8],
          [12, 51.8],
          [10, 55.4],
          [7, 56.8],
          [3, 56.8],
          [0, 54.6]
        ],
        capillasS = [
          [-45.4, 21.4],
          [-3, 20.4],
          [-3, 25.4],
          [-46, 26.4]
        ],
        portico = [
          [-76.4, 16.6],
          [-49.2, 18.4],
          [-49.2, 22.3],
          [-76.4, 20.2]
        ],
        poniente = [
          [-76.6, 8],
          [-45.4, 8.6],
          [-45.6, 18.6],
          [-76.6, 16.6]
        ],
        sacristia = [
          [15, -5.5],
          [48.9, -5],
          [47.2, 23.6],
          [15, 22]
        ],
        claustro = [
          [-41.6, -20.5],
          [15, -17.5],
          [15, 19.6],
          [-3, 20.4],
          [-45.4, 21.4],
          [-45.2, 8.6]
        ],
        sur = [
          [-39.4, -36],
          [36.4, -30],
          [36.4, -14],
          [15, -17.5],
          [-41.6, -20.5]
        ],
        este = [
          [43.8, -16.5],
          [49.6, -6],
          [61.2, -6.4],
          [66, -72],
          [47.9, -73]
        ],
        noreste = [
          [51, -7],
          [51, 1],
          [87, 9],
          [87, -2]
        ],
        moderno = [
          [-2, -60],
          [8, -50],
          [40, -48],
          [41, -66],
          [1, -74]
        ],
        zonas = [
          nave,
          crucero,
          brazoN,
          brazoS,
          cabecera,
          capillas,
          capillasCab,
          abside,
          capillasS,
          portico,
          poniente,
          sacristia,
          claustro,
          sur,
          este,
          noreste,
          moderno
        ],
        piezas = [];
      const trozo = (z, alero, cumbre, op) =>
        F.cortar(planta, [z])
          .filter(ancho)
          .flatMap(p => cuerpo(p, alero, cumbre, op));
      piezas.push(...cuerpo(nave, 28.8, 33.2, { hastiales: [[nave[0], nave[3]]] }));
      piezas.push(...cuerpo(cabecera, 28, 32));
      piezas.push(...cuerpo(brazoN, 26, 29.5), ...cuerpo(brazoS, 28, 31));
      piezas.push(...cuerpo(crucero, 42, 48.2));
      piezas.push(...trozo(capillas, 14, 18, { hastiales: [[capillas[0], capillas[1]]] }));
      piezas.push(...trozo(capillasCab, 17, 19), ...trozo(abside, 15, 18));
      piezas.push(...trozo(capillasS, 23, 25));
      // Cimborrio: dos ventanas por cara y pináculos en las esquinas
      crucero.forEach((p, i) => {
        const q = crucero[(i + 1) % 4];
        piezas.push(...vanos(p, q, 3, 2.1, 34, 40, { arco: true }), cornisa(p, q, 41.2, 42.2, 0.4));
        piezas.push(...pinaculo(p, 1.6, 0, 26, 44, 47.5));
      });
      // Nave: ventanales altos, contrafuertes con pináculos y crestería
      const cN = [-5, 43],
        cO = [-46.2, 43.6];
      piezas.push(
        ...vanos(cN, cO, 6, 2.2, 20.5, 26.5, { arco: true, margen: 1 }),
        cornisa(cN, cO, 28.4, 29.8, 0.4)
      );
      piezas.push(cornisa(nave[0], nave[1], 28.4, 29.8, 0.4));
      for (const p of postes([-45, 46], [-5, 47.4], 6)) piezas.push(caja(p, 1.5, 6.6, 0, 0, 22.5));
      for (const p of postes([-45, 43.9], [-5, 43.3], 6)) piezas.push(...pinaculo(p, 1.4, 0, 14, 31, 35));
      for (const p of postes([-45, 26], [-5, 25], 6)) piezas.push(...pinaculo(p, 1.4, 0, 20, 31, 35));
      piezas.push(...vanos([31, 44.6], [22.5, 44.6], 1, 2.2, 18, 26, { arco: true }));
      for (const [p, q] of [
        [cabecera[1], cabecera[2]],
        [cabecera[2], cabecera[3]],
        [cabecera[3], cabecera[4]]
      ])
        piezas.push(...vanos(p, q, 1, 2, 14, 25, { arco: true }), cornisa(p, q, 27.4, 28.8, 0.4));
      for (const p of cabecera.slice(1)) piezas.push(...pinaculo(p, 1.8, 20, 0, 29.5, 34));
      // Fachada: dos contrafuertes y, entre ellos, el arco que cobija la portada-retablo
      const N = [-48.6, 41.4],
        Z = [-48, 24.6];
      piezas.push(...arqueria(Z, N, 1, { grueso: 4.4, pilar: 3.4, h: 30.4, clave: 27.4, niveles: 7 }));
      piezas.push(...[N, Z].flatMap(p => pinaculo(p, 3, 0, 30.4, 32.6, 36)));
      piezas.push(
        ...postes(Z, N, 6)
          .slice(1, -1)
          .flatMap(p => pinaculo(p, 0.8, 0, 30.4, 31.4, 33))
      );
      const f0 = [-46.2, 39.6],
        f1 = [-46.2, 26.4];
      piezas.push(...vanos(f0, f1, 1, 3.4, 0, 6.6, { arco: true, sale: 0.5 }));
      piezas.push(...[8.4, 15.4, 21.6].map(b => cornisa(f0, f1, b, b + 0.5, 0.8)));
      piezas.push(
        ...vanos(f0, f1, 5, 1, 1.5, 7, { arco: true }),
        ...vanos(f0, f1, 5, 1, 9.6, 14, { arco: true })
      );
      piezas.push(...vanos(f0, f1, 1, 3, 17, 20.4, { arco: true, sale: 0.4 }));
      // Pórtico de la portería: diez arcos abiertos
      piezas.push(
        ...arqueria([-76, 19.8], [-49.8, 21.8], 10, { grueso: 0.8, pilar: 0.7, h: 8.4, clave: 7.4 })
      );
      piezas.push(...trozo(portico, 8.4, 9.8, { b: 8.2 }));
      piezas.push(...trozo(poniente, 17.5, 21.5), ...vanos([-49.5, 18.4], [-76.4, 16.6], 7, 1.3, 11.5, 14.5));
      // Claustro de los Reyes: dos pisos de arcos hacia el patio
      piezas.push(...F.quitar(...F.cortar(planta, [claustro])).flatMap(p => cuerpo(p, 13.6, 18)));
      if (planta[1])
        for (const [a, b] of ladosDePatio(planta[1].slice(0, -1)))
          piezas.push(
            ...vanos(a, b, 5, 3.3, 0.8, 7, { arco: true, margen: 0.8 }),
            ...vanos(a, b, 10, 1.3, 8.6, 11.8, { arco: true, margen: 0.8 }),
            cornisa(a, b, 7.6, 8, 0.3)
          );
      piezas.push(...trozo(sacristia, 16.5, 24), ...trozo(sur, 14, 18), ...trozo(este, 12.8, 17));
      piezas.push(
        ...vanos([48, -5], [47.2, 18], 6, 1.4, 9, 12.4),
        ...vanos([64.6, -68], [61.3, -25.5], 14, 1.2, 8, 10.4)
      );
      piezas.push(...vanos([64.6, -68], [61.3, -25.5], 14, 1.2, 3, 5.6));
      piezas.push(...trozo(noreste, 11, 14.5), ...trozo(moderno, 4, 4.6, { c: 'pizarra' }));
      piezas.push(...resto(planta, zonas, 9.5, 12.5));
      return piezas;
    }
  },

  // El cuerpo alto de la fachada rica y la biblioteca, el patio de Escuelas y la capilla de San Jerónimo
  universidad: {
    centro: [-5.667158, 40.96129],
    piezas(planta) {
      const alto = [
          [-21.9, -2.6],
          [-2.1, -12.2],
          [18.6, 32],
          [0.5, 41.5]
        ],
        capilla = [
          [-9, -28],
          [0, -37],
          [7, -34],
          [17.5, -18],
          [6, -8],
          [-1.2, -10.4]
        ],
        rica = [
          [-17.2, 13.7],
          [-13.4, 12],
          [-7.6, 23.6],
          [-11.4, 25.4]
        ],
        piezas = [];
      const alta = F.cortar(planta, [alto]).flatMap(p => F.quitar(p, [rica]));
      for (const p of alta.filter(ancho)) piezas.push(...cuerpo(p, 23.4, 28.8));
      for (const p of F.cortar(planta, [capilla])
        .flatMap(p => F.quitar(p, [alto]))
        .filter(ancho))
        piezas.push(...cuerpo(p, 17, 20.4));
      // La fachada rica: un tapiz de piedra sobre dos puertas gemelas, en tres cuerpos, con crestería
      const A = [-11.4, 25.4],
        B = [-17.2, 13.7],
        giro = giroDe(A, B);
      piezas.push(muro(rica, 21));
      piezas.push(...vanos(A, B, 2, 2.3, 0, 5.2, { arco: true, sale: 0.35, margen: 2.6 }));
      piezas.push(...[7, 11.4, 15.8, 20].map(b => cornisa(A, B, b, b + 0.45, 0.6)));
      for (const [b, h] of [
        [7.9, 10.8],
        [12.2, 15.2],
        [16.6, 19.4]
      ])
        piezas.push(...vanos(A, B, 5, 1.15, b, h, { arco: true, sale: 0.25, margen: 0.6 }));
      for (const p of postes(A, B, 6)) piezas.push(...pinaculo(p, 0.55, giro, 20.4, 22, 23.8));
      // A los lados, ventanas y crestería
      for (const [p, q, n] of [
        [[2, 39.4], [-7, 22.8], 3],
        [[-12, 12.2], [-18.2, -1], 2]
      ])
        piezas.push(
          ...vanos(p, q, n, 1.5, 14.6, 18.4, { margen: 1 }),
          ...vanos(p, q, n, 1.3, 7.2, 9.6, { margen: 1 }),
          cornisa(p, q, 23, 24.2, 0.35),
          ...postes(p, q, n * 3).map(x => caja(x, 0.45, 0.45, giroDe(p, q), 23.4, 25.4))
        );
      // La espadaña, sobre el arranque de la capilla
      const e = [9, -10.8];
      piezas.push(
        caja(e, 8.5, 1.8, -27, 15, 22.2),
        caja(e, 5, 1.8, -27, 22.2, 23.6),
        caja(e, 2, 1.8, -27, 23.6, 24.8)
      );
      const u = [Math.cos((-27 * Math.PI) / 180), Math.sin((-27 * Math.PI) / 180)],
        d = [-u[1], u[0]];
      for (const s of [1, -1])
        piezas.push(
          ...vanos(
            mover(mover(e, d, -0.9 * s), u, -3.6 * s),
            mover(mover(e, d, -0.9 * s), u, 3.6 * s),
            2,
            1.5,
            18.6,
            21.6,
            { arco: true }
          )
        );
      // Alrededor del patio, dos pisos
      for (const p of F.quitar(planta, [alto], [capilla]).filter(ancho))
        piezas.push(...cuerpo(p, 13.2, 18.2));
      if (planta[1])
        for (const [a, b] of ladosDePatio(planta[1].slice(0, -1)))
          piezas.push(
            ...vanos(a, b, 5, 2.6, 0.5, 5.6, { arco: true, margen: 0.5 }),
            ...vanos(a, b, 8, 1.2, 7.6, 10.6, { margen: 0.5 }),
            cornisa(a, b, 6.4, 6.8, 0.3)
          );
      // Hacia la catedral, la fachada larga con su puerta
      const o = [39, -13.9],
        z = [58.4, 22.9];
      piezas.push(
        ...vanos([30.4, -29.8], z, 13, 1.2, 9, 11.6, { margen: 2 }),
        ...vanos(o, z, 1, 3, 0, 5.4, { arco: true, sale: 0.4 })
      );
      return piezas;
    }
  },

  // Fachadas de la calle Compañía y la Rúa con sus conchas al tresbolillo, el torreón y el patio
  conchas: {
    centro: [-5.66576, 40.962977],
    piezas(planta) {
      const torre = [
          [-13.7, -30.8],
          [-6, -27.6],
          [-8.6, -20.6],
          [-16.6, -23.8]
        ],
        oeste = [
          [-16.6, -23.8],
          [-10.4, -21.3],
          [-17.2, -4.5],
          [-23.7, -7.3]
        ],
        sur = [
          [-6, -27.6],
          [14.8, -15.7],
          [9.6, -9],
          [-8.6, -20.6]
        ],
        este = [
          [3.4, -13],
          [9.6, -9],
          [20, -14],
          [20, 3],
          [14.4, 4.7],
          [10.5, 1.1],
          [7.5, 7.8],
          [-1, 4.4]
        ],
        aulas = [
          [-7.3, 10.1],
          [-4, 3.6],
          [7.5, 7.8],
          [13.2, 10.4],
          [9.3, 17.7],
          [-5.1, 12.3]
        ],
        vidrio = [
          [-5.1, 12.2],
          [6.6, 16.7],
          [2.5, 26.7],
          [-7.4, 22.8]
        ],
        zonas = [torre, oeste, sur, este, aulas, vidrio],
        piezas = [];
      piezas.push(...cuerpo(torre, 18.2, 20.4), ...cuerpo(oeste, 16.4, 19));
      piezas.push(...F.cortar(planta, [sur]).flatMap(p => cuerpo(p, 14, 16)));
      piezas.push(
        ...F.cortar(planta, [este])
          .flatMap(p => F.quitar(p, [sur]))
          .filter(ancho)
          .flatMap(p => cuerpo(p, 16, 18.6))
      );
      piezas.push(
        ...F.cortar(planta, [aulas])
          .filter(ancho)
          .flatMap(p => cuerpo(p, 13.6, 16.4))
      );
      piezas.push(...cuerpo(vidrio, 6.6, 7.6, { c: 'cristal' }));
      piezas.push(...resto(planta, zonas, 12, 14.4));
      // Las conchas, al tresbolillo; donde hay ventana o puerta, no
      const conchas = (A, B, filas, n, b, paso, huecos) => {
        const u = unidad(A, B),
          l = Math.hypot(B[0] - A[0], B[1] - A[1]),
          giro = giroDe(A, B);
        for (let i = 0; i < filas; i++)
          for (let j = 0; j < n; j++) {
            const s = ((j + (i % 2 ? 0.75 : 0.25)) * l) / n,
              z = b + i * paso;
            if (
              huecos.some(([s0, s1, z0, z1]) => s > s0 - 0.5 && s < s1 + 0.5 && z > z0 - 0.6 && z < z1 + 0.2)
            )
              continue;
            const p = mover(mover(A, u, s), [u[1], -u[0]], 0.12);
            piezas.push(caja(p, 0.55, 0.3, giro, z, z + 0.55, 'claro'));
          }
      };
      const O = [
          [-23.7, -7.3],
          [-13.7, -30.8]
        ],
        T = [
          [-13.7, -30.8],
          [-6, -27.6]
        ],
        S = [
          [-6, -27.6],
          [14.8, -15.7]
        ];
      const largoO = 25.5,
        puerta = [largoO / 2 - 1.5, largoO / 2 + 1.5, 0, 5.6],
        ventanasO = [3.4, 9, 16.5, 22].map(s => [s - 0.9, s + 0.9, 8.4, 11.4]);
      const enLado = ([A, B], [s0, s1, z0, z1], op) => {
        const u = unidad(A, B);
        piezas.push(...vanos(mover(A, u, s0), mover(A, u, s1), 1, s1 - s0, z0, z1, op));
      };
      [puerta, ...ventanasO].forEach(v => enLado(O, v));
      conchas(...O, 10, 14, 2.2, 1.35, [puerta, ...ventanasO]);
      piezas.push(cornisa(O[0], [-16.6, -23.8], 15.8, 17.2, 0.4));
      const ventanasS = [3.5, 10, 16.5, 21].map(s => [s - 0.8, s + 0.8, 7.4, 10]);
      ventanasS.forEach(v => enLado(S, v));
      conchas(...S, 8, 12, 2.2, 1.35, ventanasS);
      const ventanaT = [3.3, 5, 9, 11.8];
      enLado(T, ventanaT);
      conchas(...T, 11, 4, 2.2, 1.35, [ventanaT]);
      for (const p of [torre[0], torre[1], torre[3]]) piezas.push(...pinaculo(p, 0.8, 24, 17.8, 19.6, 21.4));
      if (planta[1])
        for (const [a, b] of ladosDePatio(planta[1].slice(0, -1)))
          piezas.push(
            ...vanos(a, b, 3, 2.4, 0.4, 5.4, { arco: true, margen: 0.6 }),
            ...vanos(a, b, 3, 2.2, 6.8, 9.8, { arco: true, margen: 0.6 }),
            cornisa(a, b, 5.9, 6.3, 0.3)
          );
      return piezas;
    }
  },

  // El ala que se llegó a hacer: galería corrida arriba, crestería, chimeneas y dos torres
  monterrey: {
    centro: [-5.666855, 40.965175],
    piezas(planta) {
      const A = [-43.7, -7.2],
        B = [23.5, -11.7],
        u = unidad(A, B),
        d = [-u[1], u[0]],
        s = (x, f) => mover(mover(A, u, x), d, f),
        franja = (x0, x1, f0, f1) => [s(x0, f0), s(x1, f0), s(x1, f1), s(x0, f1)],
        FONDO = 7.4,
        LARGO = 67.3,
        torres = [
          [19.6, 28.6],
          [57.6, LARGO]
        ],
        alas = [
          [2.6, 19.6],
          [28.6, 57.6]
        ],
        piezas = [];
      for (const [x0, x1] of alas) {
        const n = Math.round((x1 - x0) / 2.05);
        piezas.push(muro(franja(x0, x1, 0, FONDO), 10.8));
        // La galería: el muro se mete y delante van los arcos
        piezas.push(muro(franja(x0, x1, 1.6, FONDO), 15.2, 10.8));
        piezas.push(
          ...arqueria(s(x0, 0.3), s(x1, 0.3), n, {
            grueso: 0.6,
            pilar: 0.45,
            b: 10.8,
            h: 15.2,
            clave: 14.2,
            niveles: 3
          })
        );
        piezas.push(...cuerpo(franja(x0, x1, 0, FONDO), 15.2, 17.6, { b: 14.9 }));
        piezas.push(
          cornisa(s(x0, 0), s(x1, 0), 10.3, 10.8, 0.45),
          cornisa(s(x0, 0), s(x1, 0), 14.8, 15.3, 0.45)
        );
        piezas.push(
          ...vanos(s(x0, 0), s(x1, 0), Math.round(n / 3), 1.5, 5.8, 8.8),
          ...vanos(s(x0, 0), s(x1, 0), Math.round(n / 3), 1.2, 1.8, 3.4)
        );
        for (const p of postes(s(x0, 0.2), s(x1, 0.2), n))
          piezas.push(...pinaculo(p, 0.45, giroDe(A, B), 15.2, 16.4, 17.6));
      }
      piezas.push(muro([A, s(2.6, 0), s(2.6, FONDO), [-39, 0]], 15.2));
      for (const [x0, x1] of torres) {
        const t = franja(x0, x1, -0.5, FONDO + 0.8),
          caras = t.map((p, i) => [p, t[(i + 1) % 4]]);
        piezas.push(...cuerpo(t, 20.4, 23));
        caras.forEach(([p, q]) => {
          piezas.push(
            ...vanos(p, q, 3, 1.5, 16.6, 19.4, { arco: true, margen: 0.6 }),
            cornisa(p, q, 15.4, 15.9, 0.45),
            cornisa(p, q, 20, 20.9, 0.45)
          );
          piezas.push(...postes(p, q, 5).flatMap(x => pinaculo(x, 0.5, giroDe(A, B), 20.4, 21.8, 23)));
        });
        piezas.push(
          ...vanos(t[0], t[1], 2, 1.5, 11, 14, { margen: 0.6 }),
          ...vanos(t[0], t[1], 2, 1.5, 5.8, 8.8, { margen: 0.6 })
        );
      }
      // Chimeneas labradas
      for (const x of [9.5, 38, 48]) piezas.push(...pinaculo(s(x, 5), 1.5, giroDe(A, B), 15, 20, 21.4));
      piezas.push(...resto(planta, [franja(-3, LARGO + 2, -2, FONDO)], 9, 10.4));
      return piezas;
    }
  },

  // Cruz latina con capillas, el pórtico de tres arcos y la gran cúpula de pizarra con su linterna
  purisima: {
    centro: [-5.667355, 40.964748],
    piezas(planta) {
      const nave = [
          [-3, 2],
          [14, 0.6],
          [16.2, 29.6],
          [-1.4, 31.1]
        ],
        crucero = [
          [-10.6, -16],
          [16.6, -18],
          [18, -0.4],
          [-9.8, 2]
        ],
        presbiterio = [
          [-6, -28.4],
          [9.6, -28.6],
          [10, -17.4],
          [-5.4, -16.4]
        ],
        este = [
          [14, 0.6],
          [23, 0],
          [25.1, 28.9],
          [16.2, 29.6]
        ],
        oeste = [
          [-20, 5],
          [-3, 4],
          [-1.4, 31.1],
          [-9.7, 31.9],
          [-20, 20]
        ],
        zonas = [nave, crucero, presbiterio, este, oeste],
        piezas = [];
      piezas.push(...cuerpo(nave, 22.6, 27.4, { hastiales: [[nave[2], nave[3]]] }));
      piezas.push(...cuerpo(crucero, 22, 26), ...cuerpo(presbiterio, 22, 25));
      piezas.push(...F.cortar(planta, [este]).flatMap(p => cuerpo(p, 13.6, 17)));
      piezas.push(
        ...F.cortar(planta, [oeste])
          .filter(ancho)
          .flatMap(p => cuerpo(p, 13, 16.6))
      );
      piezas.push(...resto(planta, zonas, 11, 12.6));
      // Cúpula: tambor ochavado con ventanas, media naranja de pizarra y linterna (altura aproximada)
      const c = [3.2, -7.6],
        ocho = F.poligonoRegular(c, 9.2, 8, 22.5);
      piezas.push(muro(ocho, 33.4, 22));
      ocho.forEach((p, i) => {
        const q = ocho[(i + 1) % 8];
        piezas.push(...vanos(p, q, 1, 2.3, 27, 31.8, { arco: true }), cornisa(p, q, 32.6, 33.6, 0.5));
        piezas.push(caja(p, 1.1, 1.1, 45 * i + 22.5, 25, 33.4));
      });
      piezas.push(...cupula(c, 8.9, 8, 33.4, 42, 'pizarra', 22.5, 9));
      const lin = F.poligonoRegular(c, 1.8, 8, 22.5);
      piezas.push(muro(lin, 45.4, 41));
      lin.forEach((p, i) => piezas.push(...vanos(p, lin[(i + 1) % 8], 1, 0.7, 42.4, 44.6, { sale: 0.1 })));
      piezas.push(...cupula(c, 1.9, 8, 45.4, 47.2, 'pizarra', 22.5, 4), caja(c, 0.3, 0.3, 0, 47, 49.6));
      // Fachada: tres arcos, el cuerpo alto con la gran ventana y el frontón
      const A = [25.1, 28.9],
        B = [-9.7, 31.9],
        a = [16.2, 29.6],
        b = [-1.4, 31.1];
      piezas.push(...vanos(a, b, 3, 3.6, 0, 8, { arco: true, sale: 0.5, margen: 0.8 }));
      piezas.push(
        ...vanos(a, b, 1, 4, 13, 19.4, { arco: true, sale: 0.4 }),
        ...vanos(a, b, 3, 1.8, 12.6, 17, { margen: 0.6 })
      );
      piezas.push(cornisa(A, B, 10.2, 11, 0.7), cornisa(a, b, 21.8, 22.8, 0.7));
      piezas.push(...vanos(A, a, 2, 1.5, 4, 7.6), ...vanos(b, B, 2, 1.5, 4, 7.6));
      const g = giroDe(a, b),
        m = mover([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [0.09, -1], 0.7);
      for (const [f, b0] of [
        [14.5, 22.8],
        [10.6, 24],
        [6.6, 25.2],
        [2.6, 26.4]
      ])
        piezas.push(caja(m, f, 1.4, g, b0, b0 + 1.2));
      for (const p of [A, B]) piezas.push(...pinaculo(mover(p, [0, -1], 1), 1.4, g, 12, 16.6, 19.6));
      for (const p of [a, b]) piezas.push(...pinaculo(mover(p, [0, -1], 1), 1.2, g, 20, 24.4, 27));
      return piezas;
    }
  },

  // La iglesia, larga y alta, y el claustro de cinco lados con sus dos galerías
  duenas: {
    centro: [-5.663808, 40.961195],
    piezas(planta) {
      const iglesia = [
          [16.6, -40.6],
          [29.4, -44.1],
          [53.1, -11.5],
          [55, -5.4],
          [48.4, -1.4],
          [22.6, -34.8]
        ],
        locutorio = [
          [-34, -10],
          [-8, -10],
          [-8.4, 13.4],
          [-9.7, 25],
          [-34, 25]
        ],
        huerto = [
          [28.2, 18],
          [31.1, 13],
          [49.2, -0.8],
          [55, -5.4],
          [60, 4],
          [40.5, 27]
        ],
        piezas = [];
      const trozo = (z, ...m) =>
        F.cortar(planta, [z])
          .filter(ancho)
          .flatMap(p => cuerpo(p, ...m));
      piezas.push(...trozo(iglesia, 15.4, 19.2), ...trozo(locutorio, 9, 11.4), ...trozo(huerto, 7, 9.6));
      piezas.push(...resto(planta, [iglesia, locutorio, huerto], 9, 11.6));
      const A = [29.4, -44.1],
        B = [53.1, -11.5];
      piezas.push(...vanos(A, B, 5, 1.5, 9.4, 13.4, { arco: true, margen: 2 }), cornisa(A, B, 15, 15.8, 0.4));
      for (const p of postes(A, B, 5)) piezas.push(caja(p, 1.6, 1.8, giroDe(A, B), 0, 13.6));
      // Portada plateresca, a los pies de la iglesia, y la espadaña
      const P = [17.4, -41.1];
      piezas.push(
        ...vanos(P, A, 1, 2.4, 0, 5, { arco: true, sale: 0.5 }),
        ...vanos(P, A, 1, 1.8, 7, 9.6, { arco: true, sale: 0.4 })
      );
      piezas.push(cornisa(P, A, 5.8, 6.3, 0.6), cornisa(P, A, 10.6, 11, 0.5));
      const g = giroDe(A, B),
        e = [31.6, -23.6];
      piezas.push(caja(e, 4.6, 1.2, g, 14, 19.6), caja(e, 2.6, 1.2, g, 19.6, 20.8));
      const u = unidad(A, B),
        d = [-u[1], u[0]];
      for (const s of [1, -1])
        piezas.push(
          ...vanos(
            mover(mover(e, d, -0.6 * s), u, -2 * s),
            mover(mover(e, d, -0.6 * s), u, 2 * s),
            2,
            1,
            17,
            19,
            { arco: true }
          )
        );
      const claustro = planta.slice(1).find(p => p.length > 5 && p.some(([x]) => x < 12));
      if (claustro)
        for (const [a, b] of ladosDePatio(claustro.slice(0, -1))) {
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (l < 6) continue;
          const n = Math.round(l / 3.6);
          piezas.push(
            ...vanos(a, b, n, 2.7, 0.7, 4.4, { arco: true, margen: 0.4 }),
            ...vanos(a, b, n * 2, 1.2, 5.6, 8, { margen: 0.4 }),
            cornisa(a, b, 4.8, 5.2, 0.35)
          );
        }
      return piezas;
    }
  },

  // Neoclásico: el cuerpo principal, el pórtico de cuatro columnas gigantes con frontón y el patio
  'palacio-anaya': {
    centro: [-5.665475, 40.961671],
    piezas(planta) {
      const A = [-24.3, -6.3],
        B = [6.9, -32.9],
        u = unidad(A, B),
        d = [-u[1], u[0]],
        s = (x, f) => mover(mover(A, u, x), d, f),
        LARGO = 41,
        cuerpoA = [A, B, s(LARGO + 0.2, 10.6), s(0, 10.6)],
        sala = [
          [8.6, -21.4],
          [15.6, -24],
          [20.6, -17.6],
          [14, -11.8]
        ],
        giro = giroDe(A, B),
        piezas = [];
      piezas.push(...cuerpo(cuerpoA, 23.2, 26.2));
      piezas.push(
        ...F.cortar(planta, [sala])
          .flatMap(p => F.quitar(p, [cuerpoA]))
          .filter(ancho)
          .flatMap(p => cuerpo(p, 20.6, 23))
      );
      piezas.push(...resto(planta, [cuerpoA, sala], 16.6, 20));
      // Ventanas: tres pisos a cada lado del pórtico
      for (const [x0, x1] of [
        [1, 12.4],
        [28.6, 40]
      ])
        for (const [b, h] of [
          [2, 5],
          [8.6, 12.6],
          [16, 18.6]
        ])
          piezas.push(...vanos(s(x0, 0), s(x1, 0), 4, 1.4, b, h));
      piezas.push(cornisa(A, B, 6.8, 7.3, 0.4), cornisa(A, B, 22.4, 23.6, 0.7));
      piezas.push(
        ...vanos(s(13.5, 0), s(27.5, 0), 3, 2, 4, 9.4),
        ...vanos(s(13.5, 0), s(27.5, 0), 3, 1.6, 12, 15)
      );
      // Pórtico: escalinata, columnas, entablamento y frontón
      const m = 20.5;
      for (const [f, h] of [
        [9.6, 0.8],
        [8, 1.6],
        [6.4, 2.4],
        [5, 3.2]
      ])
        piezas.push(caja(s(m, -f / 2), 15.6 + f * 0.3, f, giro, 0, h));
      for (const x of [-6, -2, 2, 6]) {
        piezas.push(muro(F.poligonoRegular(s(m + x, -3.6), 0.85, 10), 15.4, 3.2));
        piezas.push(caja(s(m + x, -3.6), 2, 2, giro, 15.2, 16.2));
      }
      piezas.push(caja(s(m, -2.2), 15.4, 4.8, giro, 16.2, 18.2));
      for (let i = 0; i < 6; i++)
        piezas.push(caja(s(m, -2.2), 16 * (1 - (i + 0.3) / 6), 4.8, giro, 18.2 + i * 0.6, 18.8 + i * 0.6));
      if (planta[1])
        for (const [a, b] of ladosDePatio(planta[1].slice(0, -1)))
          piezas.push(
            ...vanos(a, b, 5, 2, 0.5, 6.4, { margen: 0.6 }),
            ...vanos(a, b, 5, 1.7, 8.4, 13, { margen: 0.6 }),
            cornisa(a, b, 7, 7.5, 0.4)
          );
      return piezas;
    }
  },

  // El patio de 128 medallones entre cuatro alas, la fachada al paseo y la capilla con su cimborrio
  fonseca: {
    centro: [-5.669996, 40.965455],
    piezas(planta) {
      const A = [-40.5, -46.2],
        B = [3, -10.5],
        u = unidad(A, B),
        d = [-u[1], u[0]],
        s = (x, f) => mover(mover(A, u, x), d, f),
        LARGO = 56,
        delante = [A, s(LARGO, 0), s(LARGO, 13.4), s(0, 13.4)],
        cimborrio = [s(LARGO + 1, 0.2), s(LARGO + 13.4, 0.2), s(LARGO + 13.4, 12.6), s(LARGO + 1, 12.6)],
        nave = [s(LARGO + 1, 12.6), s(LARGO + 12.6, 12.6), s(LARGO + 12.6, 30), s(LARGO + 1, 30)],
        brazos = [s(LARGO - 4, 2), s(LARGO + 18, 2), s(LARGO + 18, 10.8), s(LARGO - 4, 10.8)],
        giro = giroDe(A, B),
        piezas = [];
      const trozo = (z, ...m) =>
        F.cortar(planta, [z])
          .filter(ancho)
          .flatMap(p => cuerpo(p, ...m));
      piezas.push(...trozo(delante, 14, 19), ...trozo(brazos, 17.4, 20), ...trozo(nave, 16.6, 20));
      piezas.push(...cuerpo(cimborrio, 24.6, 28.6));
      cimborrio.forEach((p, i) => {
        const q = cimborrio[(i + 1) % 4];
        piezas.push(
          ...vanos(p, q, 2, 1.7, 20, 23.6, { arco: true, margen: 1 }),
          cornisa(p, q, 24, 25, 0.4),
          ...pinaculo(p, 1.5, giro, 0, 26, 29.4)
        );
      });
      piezas.push(...resto(planta, [delante, cimborrio, nave, brazos], 11.4, 15.4));
      // Fachada: la portada de dos cuerpos, en el centro, y dos filas de ventanas
      const P = [s(21, 0), s(29, 0)];
      piezas.push(caja(s(25, -0.4), 8, 0.9, giro, 0, 16.4), caja(s(25, -0.4), 4, 0.9, giro, 16.4, 18));
      const p0 = mover(P[0], d, -0.85),
        p1 = mover(P[1], d, -0.85);
      piezas.push(
        ...vanos(p0, p1, 1, 2.8, 0, 5.6, { arco: true }),
        ...vanos(p0, p1, 1, 1.9, 9, 12.4, { arco: true })
      );
      piezas.push(cornisa(p0, p1, 7, 7.5, 0.4), cornisa(p0, p1, 13.8, 14.3, 0.4));
      for (const [x0, x1] of [
        [1, 20],
        [30, 52]
      ])
        piezas.push(
          ...vanos(s(x0, 0), s(x1, 0), 5, 1.5, 8.6, 11.4),
          ...vanos(s(x0, 0), s(x1, 0), 5, 1.2, 3, 5)
        );
      piezas.push(cornisa(A, s(LARGO, 0), 13.5, 14.5, 0.45));
      if (planta[1]) {
        const patio = ladosDePatio(planta[1].slice(0, -1)).filter(
          ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]) > 3
        );
        for (const [a, b] of patio) {
          const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.6));
          piezas.push(
            ...vanos(a, b, n, 2.7, 0.4, 5.4, { arco: true, margen: 0.3 }),
            ...vanos(a, b, n, 2.6, 6.8, 10.2, { arco: true, margen: 0.3 }),
            cornisa(a, b, 5.8, 6.2, 0.35),
            ...postes(a, b, n).map(p => caja(p, 0.45, 0.45, giro, 11.4, 13))
          );
        }
      }
      return piezas;
    }
  },

  // El ruedo, el graderío escalonado, las galerías cubiertas y la fachada de ladrillo con sus arcos
  glorieta: {
    centro: [-5.66124, 40.977292],
    piezas(planta) {
      const c = [-1.4, 1.3],
        LADOS = 60,
        piezas = [];
      const anillo = (fuera, dentro, h, b, m) => ({ ...muro(F.corona(c, fuera, dentro, LADOS), h, b, m) });
      piezas.push({ ...anillo(28, 27.4, 1.5, 0, 'teja'), tapa: true }); // la barrera
      for (let i = 0; i < 7; i++) piezas.push(anillo(30.6 + i, 29.6 + i, 1.4 + i * 0.62, 0, 'claro'));
      piezas.push(anillo(38, 36.6, 6, 0, 'claro'));
      // Dos pisos de palcos cubiertos: por dentro, columnas; por fuera, el muro
      piezas.push(anillo(44, 41, 12.4), anillo(41, 37.4, 6, 0), anillo(41, 37.4, 9.4, 9));
      for (const p of F.poligonoRegular(c, 37.7, LADOS))
        piezas.push(muro(F.poligonoRegular(p, 0.28, 6), 12.6, 6));
      for (let i = 0; i < 5; i++)
        piezas.push(anillo(44.4 - i * 0.7, 37.2 + i * 0.75, 12.6 + i * 0.45, 12.4, 'teja'));
      const r = F.poligonoRegular(c, 44, LADOS);
      r.forEach((p, i) => {
        const q = r[(i + 1) % LADOS];
        piezas.push(
          ...vanos(p, q, 1, 2.3, 0.6, 5, { arco: true }),
          ...vanos(p, q, 1, 2, 6.8, 10.6, { arco: true })
        );
        piezas.push(cornisa(p, q, 5.6, 6, 0.35), cornisa(p, q, 11.6, 12.4, 0.35));
      });
      // Los cuerpos que asoman del círculo (las puertas y el patio de caballos)
      for (const p of F.quitar(planta, [F.poligonoRegular(c, 44.6, LADOS)]).filter(p => F.area(p) > 12))
        piezas.push(...cuerpo(p, F.area(p) > 100 ? 4.4 : 12.4, F.area(p) > 100 ? 5.2 : 13.6));
      // Puerta grande, al sur
      const g = [
        [-0.8, -46],
        [8.8, -45]
      ];
      piezas.push(
        ...vanos(...g, 1, 4, 0, 6.6, { arco: true, sale: 0.5 }),
        ...vanos(...g, 3, 1.5, 8, 10.8, { arco: true, margen: 0.6 })
      );
      return piezas;
    }
  },

  // Las galerías de hierro y vidrio que miran al río y el patio cubierto por la vidriera
  casalis: {
    centro: [-5.666861, 40.959505],
    piezas(planta) {
      const vidriera = [
          [-2.6, -4.6],
          [4, -5.4],
          [6.6, 8.6],
          [0, 9.6]
        ],
        A = [-21.4, -12.8],
        B = [-6.7, -17],
        C = [-0.4, -18.5],
        D = [14.6, -21.9],
        piezas = [];
      const patio = [planta[0], vidriera];
      piezas.push(...cuerpo(patio, 11.6, 13.2, { vuelo: 0.3 }));
      piezas.push(muro(vidriera, 10.2), ...piramide(vidriera, 10.2, 13.4, 'cristal', 6));
      // Hacia el río el suelo baja: las galerías cuelgan hasta la muralla
      for (const [p, q] of [
        [A, B],
        [C, D]
      ]) {
        const u = unidad(p, q),
          f = [u[1], -u[0]],
          a = mover(p, f, 1.1),
          b = mover(q, f, 1.1);
        for (const [b0, h0] of [
          [0.6, 4.4],
          [5.6, 9.4]
        ]) {
          piezas.push(muro([p, a, b, q], h0 + 0.5, b0 - 0.5));
          piezas.push(...vanos(a, b, 8, 1.55, b0, h0, { c: 'cristal', sale: 0.2, arco: true }));
          piezas.push(cornisa(a, b, b0 - 0.5, b0 - 0.2, 0.4), cornisa(a, b, h0 + 0.3, h0 + 0.6, 0.4));
        }
        piezas.push(...vanos(p, q, 5, 1.4, -4, -1.2, { arco: true }));
      }
      piezas.push(...vanos(B, C, 3, 1.5, 0.6, 9, { c: 'cristal', sale: 0.6 }));
      // Fachada modernista del norte: portada, ventanas y cancela
      piezas.push(
        ...vanos([8.8, 19.8], [8.1, 15.4], 1, 1.4, 1, 4),
        ...vanos([8.1, 15.4], [-0.6, 17.2], 3, 1.5, 1, 4.6, { arco: true })
      );
      piezas.push(...vanos([8.1, 15.4], [-0.6, 17.2], 3, 1.5, 6.4, 9.4, { arco: true, c: 'cristal' }));
      return piezas;
    }
  },

  // Románica: tres naves, la central más alta hacia la cabecera, tres ábsides y la espadaña al sur
  sanmartin: {
    centro: [-5.66446, 40.964408],
    piezas(planta) {
      const g = (x, y) => {
          const a = (7 * Math.PI) / 180;
          return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
        },
        R = (x0, x1, y0, y1) => [g(x0, y0), g(x1, y0), g(x1, y1), g(x0, y1)],
        central = R(-5, 24, -4.4, 5.2),
        pies = R(-20, -5, -4.4, 5.2),
        norte = R(-20, 19, 5.2, 13),
        sur = R(-21, 19, -12.4, -4.4),
        porche = R(-14, 3, -22.6, -12.4),
        capilla = R(-8, 14, 13, 22),
        portada = R(-28, -20, -7, 6),
        zonas = [central, pies, norte, sur, porche, capilla, portada],
        piezas = [];
      const trozo = (z, ...m) =>
        F.cortar(planta, [z])
          .filter(ancho)
          .flatMap(p => cuerpo(p, ...m));
      piezas.push(
        ...trozo(central, 17.6, 21),
        ...trozo(pies, 14.4, 16.8),
        ...trozo(norte, 10.8, 14),
        ...trozo(sur, 11.6, 14.4)
      );
      piezas.push(...trozo(porche, 12, 14.6), ...trozo(capilla, 10.6, 12.8), ...trozo(portada, 9.6, 11.4));
      piezas.push(...resto(planta, zonas, 11, 13));
      piezas.push(...vanos(central[2], central[3], 5, 0.9, 14.6, 16.8, { arco: true, margen: 1 }));
      // Espadaña
      const A = g(-9.4, -12.4),
        B = g(-1.8, -12.4),
        giro = giroDe(A, B),
        m = mover(A, unidad(A, B), 3.8);
      piezas.push(
        caja(m, 7.8, 1.5, giro, 0, 21),
        caja(m, 5, 1.5, giro, 21, 22.8),
        caja(m, 2.4, 1.5, giro, 22.8, 24.4)
      );
      const u = unidad(A, B),
        d = [-u[1], u[0]];
      for (const s of [1, -1])
        piezas.push(
          ...vanos(
            mover(mover(m, d, -0.75 * s), u, -3.3 * s),
            mover(mover(m, d, -0.75 * s), u, 3.3 * s),
            2,
            1.5,
            17,
            20.4,
            { arco: true }
          )
        );
      // Portada del Obispo, a los pies
      piezas.push(...vanos([-25.6, 2.1], [-25.9, -5.5], 1, 2.8, 0, 5, { arco: true, sale: 0.4 }));
      return piezas;
    }
  },

  // Ladrillo, hierro y cristal: la cubierta en tres alturas con sus lucernarios
  mercado: {
    centro: [-5.663102, 40.964631],
    piezas(planta) {
      const k = f =>
          [
            [25.6, 14.7],
            [-12, 27],
            [-25.6, -14.6],
            [12, -26.9]
          ].map(([x, y]) => [x * f, y * f]),
        faldon = (f0, f1, b, h, n) =>
          Array.from({ length: n }, (_, i) =>
            muro(
              k(f0 + ((f1 - f0) * (i + 0.4)) / n),
              b + ((h - b) * (i + 1)) / n,
              b + ((h - b) * i) / n,
              'teja'
            )
          ),
        piezas = [muro(planta, 9.4), ...faldon(1.02, 0.52, 9.4, 13, 7)];
      const esquinas = [k(1), k(0.5), k(0.2)];
      piezas.push(muro(k(0.5), 14.4, 12.6), ...faldon(0.53, 0.22, 14.4, 17, 5));
      piezas.push(muro(k(0.2), 18.4, 16.6), ...faldon(0.23, 0.02, 18.4, 20.4, 4));
      esquinas[0].forEach((p, i) => {
        const q = esquinas[0][(i + 1) % 4];
        piezas.push(
          ...vanos(p, q, 9, 2.6, 1.4, 7.4, { arco: true, margen: 1.4 }),
          cornisa(p, q, 8.4, 9, 0.4)
        );
        piezas.push(...vanos(p, q, 1, 4.4, 0, 8, { arco: true, sale: 0.4 }));
      });
      for (const [r, b, h, n] of [
        [esquinas[1], 13, 14.1, 8],
        [esquinas[2], 17, 18.1, 4]
      ])
        r.forEach((p, i) =>
          piezas.push(
            ...vanos(p, r[(i + 1) % 4], n, (0.86 * 40 * (r == esquinas[1] ? 0.5 : 0.2)) / n, b, h, {
              c: 'cristal'
            })
          )
        );
      return piezas;
    }
  },

  // Veintiséis arcos con sus tajamares: los quince de la orilla de la ciudad, los romanos. El tablero va a 8 m sobre
  // el agua y baja un poco hacia los dos extremos
  puenteromano: {
    centro: [-5.670628, 40.957145],
    nivel: 769, // el agua, en el relieve de la app
    piezas() {
      const A = [-48.6, -88.7], // el eje de la primera pila
        u = [0.4758, 0.8796],
        d = [-u[1], u[0]],
        PASO = 12.9,
        ARCOS = 26,
        ANCHO = 6.4,
        giro = giroDe([0, 0], u),
        s = (x, f = 0) => mover(mover(A, u, x), d, f),
        piezas = [];
      for (let i = 0; i <= ARCOS; i++) {
        const x = i * PASO,
          romano = i >= ARCOS - 15,
          pilar = romano ? 3.1 : 2.7,
          radio = (PASO - pilar) / 2,
          clave = 7,
          arranque = clave - radio,
          NIVELES = 7;
        piezas.push(caja(s(x), pilar, ANCHO, giro, 0, arranque));
        for (let j = 0; j < NIVELES; j++) {
          const y = (j + 0.6) / NIVELES;
          piezas.push(
            caja(
              s(x),
              PASO - 2 * radio * Math.sqrt(1 - y * y),
              ANCHO,
              giro,
              arranque + (radio * j) / NIVELES,
              arranque + (radio * (j + 1)) / NIVELES
            )
          );
        }
        // Tajamares: en punta aguas arriba (al este), más cortos aguas abajo
        piezas.push(
          muro([s(x - pilar / 2, -ANCHO / 2), s(x, -ANCHO / 2 - 3.2), s(x + pilar / 2, -ANCHO / 2)], 5.4)
        );
        piezas.push(caja(s(x, ANCHO / 2 + 0.7), pilar * 0.8, 1.4, giro, 0, 4.4));
        if (i == ARCOS) continue;
        const m = x + PASO / 2;
        piezas.push(caja(s(m), PASO, ANCHO, giro, clave, 8));
        for (const lado of [1, -1])
          piezas.push(caja(s(m, (lado * (ANCHO - 0.5)) / 2), PASO, 0.5, giro, 8, 8.9));
      }
      return piezas;
    }
  }
};

// Catedrales y Clerecía ya vienen de OSM pieza a pieza (torres, cúpulas, arbotantes): aquí se les añaden los
// huecos de las torres y los tambores, los ventanales y las portadas, sobre esos mismos muros
const ANADIDOS = {
  catedrales: {
    centro: [-5.66609, 40.96048],
    piezas() {
      const piezas = [],
        S = 0.95, // las piezas de OSM van ensanchadas unos 0,7 m: lo que se añade tiene que asomar por encima
        rueda = (c, radio, lados, cada, ...v) => {
          const r = F.poligonoRegular(c, radio, lados);
          r.forEach((p, i) => i % cada == 0 && piezas.push(...vanos(p, r[(i + 1) % lados], 1, ...v)));
        };
      // Torre de las campanas
      const torre = F.sacar(
        [
          [-74.8, 15.9],
          [-61, 11.2],
          [-56.1, 25.9],
          [-69.9, 30.5]
        ],
        0.4
      )[0].slice(0, 4);
      torre.forEach((p, i) => {
        const q = torre[(i + 1) % 4];
        piezas.push(...vanos(p, q, 2, 3, 47, 54.4, { arco: true, margen: 1.5, sale: 0.4 }));
        piezas.push(cornisa(p, q, 44.8, 45.8, 0.8), cornisa(p, q, 56.4, 57.6, 0.8));
        piezas.push(...vanos(p, q, 1, 1.6, 33, 37, { arco: true, sale: S }));
      });
      rueda([-65.9, 20.6], 7.1, 16, 2, 1.7, 59, 67, { arco: true, sale: 0.5 });
      // Cimborrio de la Nueva y Torre del Gallo de la Vieja
      rueda([9.9, 22.4], 8.35, 16, 2, 1.8, 49.4, 57, { arco: true, sale: 0.4 });
      rueda([-24.4, -5.9], 5.8, 16, 1, 1.1, 21.4, 25.4, { arco: true, sale: 0.35 });
      rueda([-24.4, -5.9], 5.8, 16, 1, 1.1, 26.6, 30.8, { arco: true, sale: 0.35 });
      // Ventanales: nave mayor, colaterales, capillas y los dos brazos del crucero
      const op = { arco: true, sale: S };
      piezas.push(
        ...vanos([4, 33.3], [-43.5, 50], 5, 3.4, 30.5, 39, op),
        ...vanos([-48.2, 34.3], [-0.5, 17.5], 5, 3.4, 30.5, 39, op)
      );
      piezas.push(
        ...vanos([7.6, 40.6], [-40.5, 57.1], 5, 2.6, 18.5, 25.4, op),
        ...vanos([-51.4, 25], [-3.6, 8.6], 5, 2.6, 18.5, 25.4, op)
      );
      piezas.push(...vanos([10.8, 48.8], [-33.8, 64.5], 5, 2.2, 6.5, 13.4, op));
      piezas.push(
        ...vanos([25.5, 43.6], [10.5, 48.9], 1, 4.2, 20, 34, op),
        ...vanos([-6.9, -0.7], [8.4, -6], 1, 4.2, 20, 34, op)
      );
      piezas.push(...vanos([25.5, 43.6], [10.5, 48.9], 1, 5, 0, 10, { arco: true, sale: 1.2 })); // Puerta de Ramos
      // Fachada de poniente: la portada mayor, con dos puertas bajo un gran arco, y las dos laterales
      piezas.push(
        ...vanos([-45.4, 47.3], [-48.8, 37.5], 2, 2.6, 0, 6.6, op),
        ...vanos([-45.4, 47.3], [-48.8, 37.5], 3, 1.7, 9, 14, op)
      );
      piezas.push(...vanos([-45.4, 47.3], [-48.8, 37.5], 1, 3.4, 16, 21.6, op));
      piezas.push(
        ...vanos([-40.2, 65.2], [-41.8, 60.7], 1, 2.8, 0, 7, op),
        ...vanos([-51.2, 34.6], [-51.9, 28.4], 1, 2.8, 0, 7, op)
      );
      piezas.push(...vanos([-45, 48.6], [-48.6, 38.1], 1, 3.6, 28.5, 38.5, op));
      return piezas;
    }
  },
  clerecia: {
    centro: [-5.6667, 40.96278],
    piezas() {
      const piezas = [],
        rueda = (c, radio, lados, ...v) => {
          const r = F.poligonoRegular(c, radio, lados, 180 / lados + 11);
          r.forEach((p, i) => piezas.push(...vanos(p, r[(i + 1) % lados], 1, ...v)));
        };
      // Las dos torres y el tambor de la cúpula
      for (const c of [
        [44.4, -11.6],
        [40, 9.9]
      ])
        rueda(c, 4.35, 8, 1.5, 38.4, 44.8, { arco: true, sale: 0.6 });
      rueda([9.8, -7.8], 9.4, 12, 1.9, 26, 33, { arco: true, sale: 0.6 });
      // Fachada a la calle Compañía: tres puertas entre columnas y dos pisos de ventanas
      const A = [48.9, -6],
        B = [46.5, 6.3],
        sale = 0.95;
      piezas.push(
        ...vanos(A, B, 3, 2.3, 0, 7, { arco: true, sale }),
        ...vanos(A, B, 3, 1.9, 13, 18.6, { sale })
      );
      for (const p of postes(A, B, 3))
        piezas.push(caja(mover(p, [0.98, 0.2], 0.7), 1.1, 1.1, giroDe(A, B), 0, 22.6));
      for (const [p, q] of [
        [[50.7, -15.6], A],
        [B, [44.1, 16.2]]
      ])
        piezas.push(
          ...vanos(p, q, 1, 1.7, 3, 7.4, { sale }),
          ...vanos(p, q, 1, 1.7, 13, 17.6, { sale }),
          ...vanos(p, q, 1, 1.5, 30, 34.4, { arco: true, sale: 0.6 })
        );
      for (const b of [10, 22.6, 28]) piezas.push(cornisa([50.7, -15.6], [44.1, 16.2], b, b + 0.9, 1.5));
      return piezas;
    }
  }
};

// Los demás monumentos que en OSM no tienen partes: su planta con la altura del alero y de la cumbrera, medidas en el
// mismo modelo de alturas del IGN (el alero, la mediana junto al borde; la cumbrera, lo más alto del tejado)
const TEJADOS = {
  'casa-muertes': [11.4, 14.2],
  'palacio-salina': [13, 16.2],
  calatrava: [12.4, 18.4],
  'casa-unamuno': [11.4, 14.4],
  'museo-salamanca': [9, 13],
  'santa-clara': [9.6, 13.8],
  veracruz: [10, 14.2],
  automocion: [8.6, 12.4],
  'museo-taurino': [15.2, 17.6],
  da2: [7.4, 11.4],
  'museo-comercio': [6.8, 8.6],
  logia: [10.4, 14.6],
  filmoteca: [7.6, 10],
  monumenta: [9.4, 13],
  'cerro-sanvicente': [7.2, 10.4],
  'estacion-autobuses': [6, 7.8],
  'cines-van-dyck': [12, 13.4]
};
const conTejado = (planta, [alero, cumbre]) => cuerpo(planta, alero, cumbre, { vuelo: 0.3 });

module.exports = { MODELOS, ANADIDOS, TEJADOS, conTejado };
