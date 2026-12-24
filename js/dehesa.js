// Dehesa viva: en el mapa de la provincia pastan toros y cerdos ibéricos entre encinas, en sitios donde se crían
// (DEHESA, datos/dehesa.js). Se pintan en el lienzo del minimapa (animarMinimapa, mapa-vivo.js) y van con «Mapa vivo».

const SEPARACION_CORROS = 44; // px: si dos corros quedan más cerca, se dibuja solo el primero
const PASEO_DEHESA = 15000; // ms que tarda cada animal en ir a comer a otro lado y volver

// Dónde anda un animal en el momento «ahora» alrededor de su sitio: { x: de 0 a 1, mira: 1 derecha o -1 izquierda,
// anda, baja: de 0 (cabeza alta) a 1 (comiendo) }. Come, va, come y vuelve
function pasoDeAnimal(ahora, fase) {
  const t = (ahora / PASEO_DEHESA + fase) % 1,
    media = t % 0.5,
    ida = t < 0.5,
    k = Math.min(1, Math.max(0, (media - 0.32) / 0.18)),
    x = k * k * (3 - 2 * k),
    anda = k > 0 && k < 1;
  return {
    x: ida ? x : 1 - x,
    mira: ida ? 1 : -1,
    anda,
    baja: anda ? 0 : Math.min(1, media / 0.05, (0.32 - media) / 0.05)
  };
}

// Los corros que caben sin encimarse: sitios en px, los primeros mandan
const corrosQueCaben = sitios =>
  sitios.filter((a, i) => {
    a.cabe = !sitios.slice(0, i).some(b => b.cabe && Math.hypot(a.x - b.x, a.y - b.y) < SEPARACION_CORROS);
    return a.cabe;
  });

// Sitio de cada encina y cada animal en su corro, en px desde el centro
const ENCINAS_CORRO = [
    [-19, -5, 1],
    [15, -10, 0.85],
    [-3, -14, 0.7]
  ],
  ANIMALES_CORRO = [
    { x: -14, y: 6, va: 8, fase: 0 },
    { x: 15, y: 3, va: -8, fase: 0.37 }
  ];

function dibujarEncina(ctx, x, y, tam) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(tam, tam);
  ctx.fillStyle = 'rgba(30, 18, 4, 0.2)';
  ctx.beginPath();
  ctx.ellipse(2, 1, 8, 2.4, 0, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = '#5b4028';
  ctx.fillRect(-1, -5, 2, 6);
  const copa = (color, corros) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    corros.forEach(([cx, cy, r]) => {
      ctx.moveTo(cx + r, cy);
      ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    });
    ctx.fill();
  };
  copa('#3c4f27', [
    [-4, -7, 3.6],
    [4, -7, 3.6],
    [0, -9.6, 4.2]
  ]);
  copa('#5c7438', [
    [-3.4, -8.4, 2],
    [1, -11, 2.4],
    [4.4, -8.2, 1.6]
  ]);
  ctx.restore();
}

// Cada animal, de lado y mirando a la derecha, con los pies en 0
const ANIMALES = {
  toro: {
    color: '#1f1712',
    cuerpo: 'M-6.6 -7.4Q-3 -8.4 1 -8.2Q4 -10 6 -8Q7 -5.6 5 -3.6Q0 -2.4 -5.6 -3.2Q-7.8 -5 -6.6 -7.4Z',
    patas: [-5, -3.6, 3, 4.4],
    alto: 4,
    grosor: 1.2,
    cuello: [5.4, -6.8],
    cabeza: 'M-0.6 -1.8Q2.4 -2.2 4 0.2L3.4 1.6Q1 1.8 -0.8 1.4Z',
    cuernos: 'M1.6 -1.6Q2.2 -3.8 4.2 -3.6',
    rabo: 'M-6.8 -7Q-8.6 -5 -7.8 -2'
  },
  cerdo: {
    color: '#4a3a34',
    cuerpo: 'M-5.4 -4.6Q-4 -7 0 -6.8Q4 -6.8 5 -4.6Q5 -2 2 -1.8Q-2 -1.4 -4.4 -2Q-6 -3 -5.4 -4.6Z',
    patas: [-3.8, -2.6, 2.2, 3.4],
    alto: 2.4,
    grosor: 1,
    cuello: [4, -4.4],
    cabeza: 'M-0.6 -1.6L0.8 -2.6L1.4 -1.3L4 0.2L3.8 1.2Q1.4 1.6 -0.8 1.4Z',
    rabo: 'M-5.4 -4.8q-1.6 -1 -1.4 0.3t-1.2 0.1'
  }
};
const trazoAnimal = {}; // los Path2D, la primera vez
function dibujarAnimal(ctx, tipo, x, y, { mira, anda, baja }, ahora) {
  const a = ANIMALES[tipo],
    T = (trazoAnimal[tipo] ||= Object.fromEntries(
      ['cuerpo', 'cabeza', 'cuernos', 'rabo'].map(k => [k, a[k] && new Path2D(a[k])])
    ));
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(30, 18, 4, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 0.2, 7, 1.6, 0, 0, 2 * Math.PI);
  ctx.fill();
  ctx.scale(mira, 1);
  ctx.lineCap = 'round';
  ctx.strokeStyle = ctx.fillStyle = a.color;
  ctx.lineWidth = a.grosor;
  ctx.beginPath();
  a.patas.forEach((px, i) => {
    const paso = anda ? Math.sin(ahora / 130 + i * 2.2) * 1.2 : 0;
    ctx.moveTo(px, -a.alto);
    ctx.lineTo(px + paso, 0);
  });
  ctx.stroke();
  ctx.fill(T.cuerpo);
  ctx.lineWidth = 0.8;
  ctx.stroke(T.rabo);
  ctx.translate(...a.cuello);
  ctx.rotate(baja * (0.95 + 0.06 * Math.sin(ahora / 260)));
  ctx.fill(T.cabeza);
  if (T.cuernos) {
    ctx.strokeStyle = '#f3e8cf';
    ctx.lineWidth = 0.9;
    ctx.stroke(T.cuernos);
  }
  ctx.restore();
}

let corrosDehesa = null; // [{ x, y, animal }] en el lienzo de la provincia, la primera vez
function sitiosDehesa(aLienzo) {
  return DEHESA.map(({ p, animal }) => {
    const m = PROVINCIA.m.find(q => q.n == p),
      P = [...m.R].sort((a, b) => b.length - a.length)[0].map(aLienzo),
      medio = i => (Math.min(...P.map(q => q[i])) + Math.max(...P.map(q => q[i]))) / 2;
    return { x: medio(0), y: medio(1), animal };
  });
}
// Desde animarMinimapa (mapa-vivo.js), en cada fotograma
function pintarDehesa(l, ahora, vista, aLienzo) {
  corrosDehesa ||= sitiosDehesa(aLienzo);
  const s = l.ancho / vista.w,
    enteros = l.ancho / (vista.w * 2.6), // cuánto se ha acercado
    f = Math.min(1.9, Math.max(0.8, Math.sqrt(enteros))),
    { ctx } = l;
  corrosQueCaben(
    // i, el suyo de siempre: si dependiera de cuántos caben, los animales saltarían de sitio al acercar el mapa
    corrosDehesa.map((c, i) => ({ x: (c.x - vista.x) * s, y: (c.y - vista.y) * s, animal: c.animal, i }))
  ).forEach(({ x, y, animal, i }) => {
    if (x < -50 || y < -50 || x > l.ancho + 50 || y > l.alto + 50) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(f, f);
    const cosas = ENCINAS_CORRO.map(([ex, ey, tam]) => [ey, () => dibujarEncina(ctx, ex, ey, tam)]);
    if (animal)
      ANIMALES_CORRO.forEach(a => {
        const paso = pasoDeAnimal(ahora, a.fase + i * 0.19);
        if (a.va < 0) paso.mira *= -1;
        cosas.push([a.y, () => dibujarAnimal(ctx, animal, a.x + a.va * paso.x, a.y, paso, ahora)]);
      });
    // De atrás adelante
    cosas.sort((a, b) => a[0] - b[0]).forEach(([, dibujar]) => dibujar());
    ctx.restore();
  });
}
