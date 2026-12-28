// Teselas vectoriales (Mapbox Vector Tile 2.1) de polígonos, sin dependencias: las escribe
// herramientas/ciudad-3d.js y las lee herramientas/comprobar-datos.js. Una sola capa por tesela.
//   escribirTesela('ciudad', 8192, [{ p: { h: 9 }, r: [contorno, ...patios] }])  → Buffer
// Las coordenadas van ya en unidades de la tesela (enteros; y hacia abajo) y los anillos, abiertos.

function varint(n, sale) {
  while (n > 127) {
    sale.push((n % 128) | 128);
    n = Math.floor(n / 128);
  }
  sale.push(n);
}
const campo = (numero, bytes, sale) => {
  varint(numero * 8 + 2, sale);
  varint(bytes.length, sale);
  for (const b of bytes) sale.push(b);
};
const zigzag = n => (n < 0 ? -2 * n - 1 : 2 * n);
const empaquetar = lista => {
  const sale = [];
  for (const n of lista) varint(n, sale);
  return sale;
};
const superficie = r =>
  r.reduce((s, [x, y], i) => s + x * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * y, 0) / 2;

function geometria(anillos) {
  const ordenes = [];
  let cx = 0,
    cy = 0;
  anillos.forEach((r, k) => {
    // El contorno, con superficie positiva (y hacia abajo); los patios, al revés
    const a = superficie(r) > 0 == (k == 0) ? r : [...r].reverse(),
      mover = ([x, y]) => {
        ordenes.push(zigzag(x - cx), zigzag(y - cy));
        [cx, cy] = [x, y];
      };
    ordenes.push(9);
    mover(a[0]);
    ordenes.push((a.length - 1) * 8 + 2);
    a.slice(1).forEach(mover);
    ordenes.push(15);
  });
  return empaquetar(ordenes);
}

// Los valores van como enteros o, si llevan decimales, como double
function valor(v) {
  const sale = [];
  if (Number.isInteger(v) && v >= 0) {
    varint(5 * 8, sale);
    varint(v, sale);
  } else {
    const b = Buffer.alloc(4);
    b.writeFloatLE(v);
    varint(2 * 8 + 5, sale);
    sale.push(...b);
  }
  return sale;
}

function escribirTesela(nombre, extension, piezas) {
  const claves = new Map(),
    valores = new Map(),
    indice = (mapa, v) => {
      if (!mapa.has(v)) mapa.set(v, mapa.size);
      return mapa.get(v);
    },
    capa = [];
  varint(15 * 8, capa);
  varint(2, capa);
  campo(1, Buffer.from(nombre), capa);
  for (const { p, r } of piezas) {
    const f = [],
      etiquetas = Object.entries(p).flatMap(([k, v]) => [indice(claves, k), indice(valores, v)]);
    campo(2, empaquetar(etiquetas), f);
    varint(3 * 8, f);
    varint(3, f); // polígono
    campo(4, geometria(r), f);
    campo(2, f, capa);
  }
  for (const k of claves.keys()) campo(3, Buffer.from(k), capa);
  for (const v of valores.keys()) campo(4, valor(v), capa);
  varint(5 * 8, capa);
  varint(extension, capa);
  const sale = [];
  campo(3, capa, sale);
  return Buffer.from(sale);
}

// Lee una tesela de las de arriba: { nombre, extension, piezas: [{ p, r }] }
function leerTesela(buffer) {
  const campos = b => {
    const lista = [];
    let i = 0;
    const leer = () => {
      let n = 0,
        peso = 1,
        c;
      do {
        c = b[i++];
        n += (c & 127) * peso;
        peso *= 128;
      } while (c > 127);
      return n;
    };
    while (i < b.length) {
      const c = leer(),
        tipo = c % 8;
      let v;
      if (tipo == 0) v = leer();
      else {
        const largo = tipo == 2 ? leer() : tipo == 5 ? 4 : 8;
        v = b.subarray(i, i + largo);
        i += largo;
      }
      lista.push([(c - tipo) / 8, v]);
    }
    return lista;
  };
  const enteros = b => {
    const lista = [];
    let n = 0,
      peso = 1;
    for (const c of b) {
      n += (c & 127) * peso;
      peso *= 128;
      if (c < 128) {
        lista.push(n);
        n = 0;
        peso = 1;
      }
    }
    return lista;
  };
  const capa = campos(campos(buffer)[0][1]),
    de = n => capa.filter(([k]) => k == n).map(([, v]) => v),
    claves = de(3).map(String),
    valores = de(4)
      .map(b => campos(b)[0])
      .map(([k, v]) => (k == 2 ? +v.readFloatLE().toFixed(2) : v));
  return {
    nombre: String(de(1)[0]),
    extension: de(5)[0],
    piezas: de(2).map(b => {
      const f = campos(b),
        etiquetas = enteros(f.find(([k]) => k == 2)[1]),
        g = enteros(f.find(([k]) => k == 4)[1]),
        p = {},
        r = [];
      for (let i = 0; i < etiquetas.length; i += 2) p[claves[etiquetas[i]]] = valores[etiquetas[i + 1]];
      let x = 0,
        y = 0;
      for (let i = 0; i < g.length;) {
        const orden = g[i] % 8,
          veces = (g[i++] - orden) / 8;
        if (orden == 1) r.push([]);
        if (orden == 7) continue;
        for (let k = 0; k < veces; k++) {
          const d = [g[i++], g[i++]].map(n => (n % 2 ? -(n + 1) / 2 : n / 2));
          r[r.length - 1].push([(x += d[0]), (y += d[1])]);
        }
      }
      return { p, r };
    })
  };
}

module.exports = { escribirTesela, leerTesela };
