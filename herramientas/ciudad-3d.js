// La ciudad entera para el mapa en 3D (js/mapa-3d.js): cada edificio de Salamanca y su alfoz cercano con su
// planta, su altura medida y su tejado. Lo guarda en teselas vectoriales, datos-3d/ciudad/14/{x}/{y}.pbf, que el
// 3D pide según se mira, y sus límites en js/datos/ciudad-3d.js.
//  - plantas: el Catastro (plantas-catastro.js), con sus patios, y OpenStreetMap para lo que no está en él;
//  - alturas: el modelo de alturas de edificios del IGN, hecho con LiDAR (cobertura mdsn_e025, cada 2,5 m). Si ahí
//    no hay edificio (es más nuevo que el vuelo), las plantas que digan ellos;
//  - tejados: son inclinados si las alturas del LiDAR suben del borde hacia dentro; el alero, la pendiente y la
//    cumbrera salen de ahí. Son de teja si así se ven en la ortofoto PNOA del IGN.
// Uso (tarda unos minutos; lo descargado se queda en la carpeta para la próxima vez):
//   PRUEBAS_NAVEGADOR=/ruta/a/chromium node herramientas/ciudad-3d.js <carpeta para las descargas>
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createHash } = require('crypto');
const { sinExport } = require('./datos');
const { descargar, dentroDe, centro, simplificar, altura, edificiosYPartes } = require('./edificios-osm');
const { meter, area } = require('./formas-3d');
const { poligonoCasco } = require('./casco');
const { escribirTesela } = require('./mvt');
const { plantasCatastro } = require('./plantas-catastro');
const {
  Z,
  EXTENSION,
  XS,
  YS,
  LIMITES,
  ESQUINAS,
  LADO,
  ALTURAS,
  xDe,
  yDe,
  utm,
  lonLat,
  bajarCuadros
} = require('./cuadros-ign');

const RAIZ = path.join(__dirname, '..');
const CARPETA = process.argv[2];
if (!CARPETA) throw new Error('Falta la carpeta para las descargas');
fs.mkdirSync(CARPETA, { recursive: true });

const PLANTA = 3.1; // metros por planta, si no hay altura medida
const SIMPLIFICAR = 0.3; // metros: puntos que no cambian la forma
const PENDIENTE_TEJA = 0.35; // la de un tejado de teja en el que no caben medidas para calcularla

(async () => {
  const alturas = new Map(),
    fotos = new Map();
  await bajarCuadros(CARPETA, { alturas: ALTURAS }, (c, a, foto) => {
    alturas.set(c.join(), a.alturas);
    fotos.set(c.join(), foto);
  });
  const cuadroDe = ([x, y]) => [Math.floor(x / LADO) * LADO, Math.floor(y / LADO) * LADO];
  const enPlanta = (p, r) => dentroDe(p, r[0]) && !r.slice(1).some(q => dentroDe(p, q));
  const alturaEn = p => {
    const c = cuadroDe(p),
      g = alturas.get(c.join());
    if (!g) return 0;
    const i = Math.min(g.ncols - 1, Math.floor(((p[0] - c[0]) / LADO) * g.ncols)),
      j = Math.min(g.nrows - 1, Math.floor((1 - (p[1] - c[1]) / LADO) * g.nrows));
    return g.v[j * g.ncols + i];
  };
  const colorEn = p => {
    const c = cuadroDe(p),
      f = fotos.get(c.join());
    if (!f) return null;
    const i = Math.min(f.ancho - 1, Math.floor(((p[0] - c[0]) / LADO) * f.ancho)),
      j = Math.min(f.ancho - 1, Math.floor((1 - (p[1] - c[1]) / LADO) * f.ancho)),
      o = (j * f.ancho + i) * f.canales;
    return [f.px[o], f.px[o + 1], f.px[o + 2]];
  };

  // Edificios de OpenStreetMap, menos los de los monumentos (van en datos-3d/monumentos.json)
  const osm = path.join(CARPETA, 'osm.json'),
    caja = [LIMITES[1], LIMITES[0], LIMITES[3], LIMITES[2]].join();
  if (!fs.existsSync(osm))
    fs.writeFileSync(
      osm,
      JSON.stringify(
        descargar(
          `[out:json][timeout:180];(way["building"](${caja});relation["building"]["type"="multipolygon"](${caja}););out body geom;`
        )
      )
    );
  const contexto = {};
  vm.runInNewContext(
    sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/edificios-monumentos.js'), 'utf8')) +
      ';this.E = EDIFICIOS_MONUMENTOS;',
    contexto
  );
  const deMonumentos = new Set(contexto.E.flatMap(e => [e.osm, ...(e.mas || [])])),
    casco = await poligonoCasco();
  const deOsm = edificiosYPartes(JSON.parse(fs.readFileSync(osm, 'utf8')))
    .edificios.filter(e => e.t.building && e.t.building != 'no')
    .flatMap(e =>
      e.anillos.map(r => ({
        id: e.id,
        t: e.t,
        centro: centro(r),
        r: [r, ...e.patios.filter(q => dentroDe(centro(q), r))].map(a =>
          simplificar(a, SIMPLIFICAR)
            .slice(0, -1)
            .map(([lo, la]) => utm(lo, la))
        )
      }))
    );
  // La altura de un polígono en el LiDAR: la de en medio de unas cuantas muestras de dentro
  const alturaDe = r => {
    const xs = r[0].map(p => p[0]),
      ys = r[0].map(p => p[1]),
      paso = Math.max(1.5, Math.sqrt(area(r) / 60)),
      h = [];
    for (let x = Math.min(...xs) + paso / 2; x < Math.max(...xs); x += paso)
      for (let y = Math.min(...ys) + paso / 2; y < Math.max(...ys); y += paso)
        if (enPlanta([x, y], r) && alturaEn([x, y]) > 1.8) h.push(alturaEn([x, y]));
    return h.length > 3 ? h.sort((a, b) => a - b)[Math.floor(h.length / 2)] : null;
  };
  // Las plantas del Catastro y, de OpenStreetMap, los edificios que no están en él (casi todos, más nuevos)
  const delCatastro = (
    await plantasCatastro(
      CARPETA,
      [0, 1].map(k => Math.min(...ESQUINAS.map(e => e[k]))),
      [0, 1].map(k => Math.max(...ESQUINAS.map(e => e[k]))),
      deOsm.filter(e => deMonumentos.has(e.id)).map(e => e.r),
      alturaDe
    )
  )
    .map(({ plantas, r }) => {
      const grados = r.map(a => a.map(lonLat));
      return {
        t: { 'building:levels': String(plantas) },
        plantas,
        centro: centro(grados[0]),
        r: grados.map(a =>
          simplificar(a, SIMPLIFICAR)
            .slice(0, -1)
            .map(([lo, la]) => utm(lo, la))
        )
      };
    })
    .filter(
      ({ centro: [lo, la], r }) =>
        r[0].length > 2 && lo > LIMITES[0] && lo < LIMITES[2] && la > LIMITES[1] && la < LIMITES[3]
    );

  // Rejilla para saber qué edificios hay junto a un punto
  const CELDA = 25,
    rejilla = new Map();
  const apuntar = e => {
    const xs = e.r[0].map(p => p[0]),
      ys = e.r[0].map(p => p[1]);
    e.caja = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    for (let i = Math.floor(e.caja[0] / CELDA); i <= Math.floor(e.caja[2] / CELDA); i++)
      for (let j = Math.floor(e.caja[1] / CELDA); j <= Math.floor(e.caja[3] / CELDA); j++) {
        const k = i + ',' + j;
        if (!rejilla.has(k)) rejilla.set(k, []);
        rejilla.get(k).push(e);
      }
  };
  const ocupado = (p, menos) =>
    (rejilla.get(Math.floor(p[0] / CELDA) + ',' + Math.floor(p[1] / CELDA)) || []).some(
      e => e != menos && enPlanta(p, e.r)
    );
  const aLado = (p, a, b) => {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]);
  };

  delCatastro.forEach(apuntar);
  const enCatastro = e => {
    const paso = Math.max(1, Math.sqrt(area(e.r) / 60)),
      xs = e.r[0].map(p => p[0]),
      ys = e.r[0].map(p => p[1]);
    let dentro = 0,
      hay = 0;
    for (let x = Math.min(...xs) + paso / 2; x < Math.max(...xs); x += paso)
      for (let y = Math.min(...ys) + paso / 2; y < Math.max(...ys); y += paso)
        if (enPlanta([x, y], e.r)) {
          dentro++;
          if (ocupado([x, y])) hay++;
        }
    return dentro ? hay / dentro : 1;
  };
  const soloOsm = deOsm.filter(e => !deMonumentos.has(e.id) && e.r[0].length > 2 && enCatastro(e) < 0.25);
  soloOsm.forEach(apuntar);
  // Y los que no están en ninguno de los dos pero se ven en el LiDAR y en la ortofoto (naves, cubiertas, casas
  // nuevas): sus contornos, en metros UTM, sacados del LiDAR y mirados uno a uno
  const soloLidar = JSON.parse(fs.readFileSync(path.join(__dirname, 'plantas-lidar.json'), 'utf8')).map(
    r => ({
      t: {},
      centro: lonLat(centro([...r[0], r[0][0]])),
      r
    })
  );
  soloLidar.forEach(apuntar);
  const edificios = [...delCatastro, ...soloOsm, ...soloLidar];

  const teselas = new Map(),
    cuenta = {
      edificios: 0,
      deOsm: soloOsm.length,
      deLidar: soloLidar.length,
      sinMedir: 0,
      inclinados: 0,
      teja: 0
    };
  for (const e of edificios) {
    const sup = area(e.r);
    if (sup < 6) continue;
    // Los lados que dan a otra casa (medianeras) no tienen faldón: el tejado sigue en la de al lado
    const lados = e.r.flatMap(r => r.map((a, i) => [a, r[(i + 1) % r.length]])),
      medianera = ([a, b]) => {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
          n = [((b[1] - a[1]) / l) * 0.6, (-(b[0] - a[0]) / l) * 0.6];
        return (
          [0.25, 0.5, 0.75].filter(t => {
            const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
            return [1, -1].some(s => {
              const q = [p[0] + n[0] * s, p[1] + n[1] * s];
              return !enPlanta(q, e.r) && ocupado(q, e);
            });
          }).length >= 2
        );
      };
    e.libres = lados.filter(l => !medianera(l));
    e.pegados = lados.filter(medianera);
    if (!e.libres.length) e.libres = lados;
    // Muestras dentro de la planta: altura, color y distancia al borde
    const paso = Math.max(1.25, Math.sqrt(sup / 500)),
      muestras = [];
    for (let x = e.caja[0] + paso / 2; x < e.caja[2]; x += paso)
      for (let y = e.caja[1] + paso / 2; y < e.caja[3]; y += paso) {
        const p = [x, y];
        if (!enPlanta(p, e.r)) continue;
        muestras.push({
          h: alturaEn(p),
          d: Math.min(...e.libres.map(([a, b]) => aLado(p, a, b))),
          borde: Math.min(...lados.map(([a, b]) => aLado(p, a, b))),
          c: colorEn(p)
        });
      }
    if (!muestras.length) muestras.push({ h: alturaEn(e.r[0][0]), d: 1, borde: 1, c: colorEn(e.r[0][0]) });
    const medio = lista => [...lista].sort((a, b) => a - b)[Math.floor(lista.length / 2)],
      dentro = muestras.filter(m => m.borde > 1),
      buenas = dentro.length > 2 ? dentro : muestras,
      medidas = buenas.filter(m => m.h > 1.8);
    cuenta.edificios++;
    const color = [0, 1, 2].map(k => medio(buenas.filter(m => m.c).map(m => m.c[k])) ?? 128),
      teja = color[0] - color[2] > 22 && color[0] > color[1] * 1.1,
      dmax = Math.max(...muestras.map(m => m.d));
    let h,
      sube = 0;
    if (e.t.building == 'roof') h = altura({ ...e.t, 'building:levels': undefined });
    else if (medidas.length < buenas.length * 0.4) {
      cuenta.sinMedir++;
      const plantas = parseFloat(e.t['building:levels']);
      h = e.t.height ? altura(e.t) : (plantas || 1) * PLANTA + 0.4;
      if (teja && sup < 600) sube = Math.min(2.5, dmax * PENDIENTE_TEJA);
    } else {
      h = medio(medidas.map(m => m.h));
      // En los trozos pequeños, entre casas más altas o más bajas, el LiDAR (cada 2,5 m) da la altura de los
      // vecinos: si no cuadra con sus plantas, mandan las plantas
      if (e.plantas && sup < 150 && (h > e.plantas * 3.6 + 3 || h < e.plantas * 1.4))
        medidas.forEach(m => (m.h = e.plantas * PLANTA + 0.4));
      // Recta altura = alero + pendiente · distancia al borde
      const n = medidas.length,
        md = medidas.reduce((s, m) => s + m.d, 0) / n,
        mh = medidas.reduce((s, m) => s + m.h, 0) / n,
        sdd = medidas.reduce((s, m) => s + (m.d - md) ** 2, 0),
        shh = medidas.reduce((s, m) => s + (m.h - mh) ** 2, 0),
        sdh = medidas.reduce((s, m) => s + (m.d - md) * (m.h - mh), 0),
        pendiente = sdd ? sdh / sdd : 0,
        r = sdd && shh ? sdh / Math.sqrt(sdd * shh) : 0;
      if (n > 8 && r > 0.45 && pendiente > 0.12 && pendiente < 0.95) sube = pendiente * dmax;
      else if (teja && sup < 400) sube = Math.min(2.5, dmax * PENDIENTE_TEJA);
      if (sube) h = mh - (sube / dmax) * md;
      if (h < 2.2) [h, sube] = [Math.max(2.2, h), Math.max(0, sube - 2.2 + h)];
    }
    if (sube < 0.7 || (!teja && sup < 60)) {
      h += sube / 2;
      sube = 0;
    }
    sube = Math.min(sube, 7);
    if (sube) cuenta.inclinados++;
    if (teja) cuenta.teja++;
    // Las piezas: el muro y, encima, el tejado en rodajas (n: cuáles son detalle, que de lejos no se pinta)
    const c = casco.some(p => dentroDe(e.centro, p)) ? { c: 1 } : {},
      t = teja ? { t: 1 } : {},
      piezas = [],
      redondo = v => Math.round(v * 5) / 5,
      alero = redondo(h),
      toca = (p, [a, b]) => aLado(p, a, b) < 0.05,
      libre = (p, q) => e.pegados.some(l => toca(p, l) && toca(q, l));
    piezas.push({
      p: { h: alero, ...(e.t.building == 'roof' ? { b: Math.max(0, redondo(h - 0.6)) } : {}), ...c },
      r: e.r
    });
    if (teja || sube) piezas.push({ p: { h: redondo(h + 0.4), b: alero, ...c, ...t }, r: e.r });
    if (sube) {
      const n = Math.max(1, Math.min(3, Math.round(sube / 1.1)));
      for (let i = 1; i <= n; i++)
        for (const r of meter(e.r, (dmax * (i - 0.4)) / n, libre).filter(r => area(r) > 1.5))
          piezas.push({
            p: { h: redondo(h + 0.4 + (sube * i) / n), b: alero, n: i, ...c, ...t },
            r: r.map(a => (a[0][0] == a.at(-1)[0] && a[0][1] == a.at(-1)[1] ? a.slice(0, -1) : a))
          });
    }
    const clave = [xDe, yDe].map((f, i) => {
      const [a, b] = i ? YS : XS;
      return Math.max(a, Math.min(b, Math.floor(f(e.centro[i]))));
    });
    // De metros UTM a unidades de la tesela, con la afinidad local del propio edificio
    const [lo0, la0] = e.centro,
      o = utm(lo0, la0),
      ex = utm(lo0 + 1e-3, la0).map((v, i) => (v - o[i]) / 1e-3),
      ey = utm(lo0, la0 + 1e-3).map((v, i) => (v - o[i]) / 1e-3),
      det = ex[0] * ey[1] - ex[1] * ey[0],
      aTesela = ([x, y]) => {
        const u = x - o[0],
          v = y - o[1],
          lo = lo0 + (u * ey[1] - v * ey[0]) / det,
          la = la0 + (v * ex[0] - u * ex[1]) / det;
        return [xDe(lo) - clave[0], yDe(la) - clave[1]].map(w => Math.round(w * EXTENSION));
      },
      limpio = r => {
        const a = r.map(aTesela);
        return a.filter((p, i) => {
          const q = a[(i + a.length - 1) % a.length];
          return p[0] != q[0] || p[1] != q[1];
        });
      };
    const k = clave.join('/');
    if (!teselas.has(k)) teselas.set(k, []);
    for (const { p, r } of piezas) {
      const [contorno, ...patios] = r.map(limpio);
      if (contorno.length > 2) teselas.get(k).push({ p, r: [contorno, ...patios.filter(a => a.length > 2)] });
    }
  }

  const destino = path.join(RAIZ, 'datos-3d/ciudad');
  fs.rmSync(destino, { recursive: true, force: true });
  const huella = createHash('sha256');
  let peso = 0,
    piezas = 0;
  for (const [k, lista] of [...teselas].sort()) {
    const archivo = path.join(destino, String(Z), k + '.pbf'),
      b = escribirTesela('ciudad', EXTENSION, lista);
    fs.mkdirSync(path.dirname(archivo), { recursive: true });
    fs.writeFileSync(archivo, b);
    huella.update(b);
    peso += b.length;
    piezas += lista.length;
  }
  fs.writeFileSync(
    path.join(RAIZ, 'js/datos/ciudad-3d.js'),
    '// La ciudad entera en 3D (datos-3d/ciudad/{z}/{x}/{y}.pbf): el zoom de sus teselas, sus límites [oeste, sur,\n' +
      '// este, norte], cuántos edificios lleva, las teselas que hay y la huella de su contenido.\n' +
      '// Generado por herramientas/ciudad-3d.js: no editar a mano.\n' +
      'export const CIUDAD_3D = ' +
      JSON.stringify({
        zoom: Z,
        limites: LIMITES,
        edificios: cuenta.edificios,
        teselas: [...teselas.keys()].sort(),
        huella: huella.digest('hex').slice(0, 10)
      }) +
      ';\n'
  );
  console.log(cuenta, `${teselas.size} teselas, ${piezas} piezas, ${(peso / 1e6).toFixed(2)} MB`);
})();
