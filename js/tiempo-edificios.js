// Los edificios de «Salamanca en el tiempo»: al cambiar de etapa, los monumentos de esa época (RELACIONES_ETAPA) y
// lo que la ciudad perdió (desaparecida.js) se levantan del suelo, se derrumban o vuelven, y la muralla se dibuja al
// construirse. Con «menos movimiento» cambian de golpe.

const ENTRE_EDIFICIOS = 110, // ms entre un edificio y el siguiente
  ESPERA_MAXIMA_EDIFICIO = 1100;

// --- Capa de monumentos -----------------------------------------------------------
// Cada monumento sale en la primera etapa a la que lo asigna su ficha y ahí se queda. Son los que siguen en pie: los
// que ya no están son de la capa #desap
const etapaDeMonumento = id => RELACIONES_ETAPA.findIndex(r => r.monumentos.includes(id));
const capaEdificios = crearSvg('g', { id: 'edif', style: 'display:none' });
mapaSvg.insertBefore(capaEdificios, $('#me')); // encima de los fantasmas
const EDIFICIOS = MONUMENTOS.map(m => ({ m, etapa: etapaDeMonumento(m.id) }))
  .filter(e => e.etapa >= 0)
  .map(e => {
    const g = crearSvg('g', { class: 'edif', role: 'button', 'aria-label': e.m.n }, capaEdificios),
      cuerpo = crearSvg('g', { class: 'edif-cuerpo' }, g);
    crearSvg('title', {}, g).textContent = e.m.n;
    crearSvg('rect', { x: -11, y: -11, width: 22, height: 22, rx: 5 }, cuerpo);
    dibujarPictograma(e.m.tipo, cuerpo, 0.72);
    g.onclick = () => {
      if (gestosMapa.arrastre <= UMBRAL_TOQUE) abrirMonumento(e.m.id);
    };
    return { ...e, g, cuerpo };
  });

// Llamada desde recolocarSegunZoom, después de colocarDesaparecidos: a tamaño fijo y sin pisarse. Primero los que
// nacen en la etapa a la vista (los imprescindibles, siempre); los demás, si les queda sitio entre lo que sigue en
// pie. Los fantasmas no quitan el sitio: quedan por debajo
function colocarEdificios(u) {
  if (etapaTiempo < 0) return;
  const puestos = DESAPARECIDOS.filter(d => d.g.dataset.estado == 'viva').map(d => [d.x / u, d.y / u]);
  [...EDIFICIOS]
    .sort(
      (a, b) =>
        (b.etapa == etapaTiempo) - (a.etapa == etapaTiempo) || !!b.m.top - !!a.m.top || b.etapa - a.etapa
    )
    .forEach(e => {
      const p = [e.m.x / u, e.m.y / u],
        libre = !puestos.some(
          q => Math.abs(q[0] - p[0]) < SEPARACION_PX && Math.abs(q[1] - p[1]) < SEPARACION_PX
        ),
        ver = e.etapa <= etapaTiempo && (libre || (e.m.top && e.etapa == etapaTiempo));
      e.g.style.display = ver ? '' : 'none';
      if (!ver) return;
      puestos.push(p);
      e.g.setAttribute('transform', escalaFija(e.m.x, e.m.y, u));
    });
}

// --- Qué cambia entre dos etapas ------------------------------------------------------
// De un estado a otro ('no', 'viva' o 'fantasma'): lo que hace el edificio, o '' si sigue igual
function cambioDeEdificio(antes, ahora) {
  if (antes == ahora) return '';
  if (ahora == 'viva') return 'levantar'; // también al volver atrás, cuando aún no se había perdido
  if (ahora == 'fantasma') return antes == 'viva' ? 'derrumbar' : 'aparecer';
  return antes == 'viva' ? 'hundir' : '';
}
const estadoEdificio = (e, etapa) => (etapa >= e.etapa ? 'viva' : 'no');

// --- Animaciones ----------------------------------------------------------------------
const animacionesEtapa = []; // las que hay en marcha, para cortarlas si se cambia de etapa deprisa
let restosEtapa = []; // copias y polvo que se quitan al acabar
function cortarAnimacionesEtapa() {
  animacionesEtapa.splice(0).forEach(a => a.cancel());
  restosEtapa.forEach(r => r.remove());
  restosEtapa = [];
}
const animarPieza = (el, pasos, opciones) => {
  const a = el.animate(pasos, { fill: 'backwards', ...opciones });
  animacionesEtapa.push(a);
  return a;
};
const DE_PIE = { transform: 'scale(1, 1)' },
  EN_EL_SUELO = { transform: 'scale(1.15, 0)' };

// Una nubecilla de polvo a los pies del edificio (g: su grupo, para copiarle el sitio)
function levantarPolvo(g, delay) {
  const nube = crearSvg(
    'g',
    { class: 'edif-polvo', transform: g.getAttribute('transform') || '' },
    capaEdificios
  );
  restosEtapa.push(nube);
  [-13, -7, 0, 7, 13].forEach((x, i) => {
    const mota = crearSvg('circle', { cx: x, cy: 10, r: 3 + (i % 2) }, nube);
    animarPieza(
      mota,
      [
        { opacity: 0, transform: 'translate(0, 2px) scale(0.4)' },
        { opacity: 0.75, offset: 0.25 },
        { opacity: 0, transform: `translate(${x * 0.7}px, -7px) scale(1.7)` }
      ],
      { duration: 850, delay, easing: 'ease-out', fill: 'both' }
    );
  });
}
function levantarEdificio({ g, cuerpo }, delay) {
  levantarPolvo(g, delay);
  animarPieza(cuerpo, [EN_EL_SUELO, { transform: 'scale(0.94, 1.18)', offset: 0.65 }, DE_PIE], {
    duration: 700,
    delay,
    easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)'
  });
}
// El edificio ya ha cambiado de estado (está en fantasma o escondido): cae una copia de cómo era
function caerEdificio({ g, cuerpo }, delay, conPolvo) {
  const copia = crearSvg(
      'g',
      { class: g.getAttribute('class'), 'data-estado': 'viva', transform: g.getAttribute('transform') || '' },
      g.parentNode
    ),
    caido = cuerpo.cloneNode(true);
  copia.style.pointerEvents = 'none';
  copia.appendChild(caido);
  restosEtapa.push(copia);
  if (conPolvo) levantarPolvo(g, delay + 350);
  animarPieza(
    caido,
    conPolvo
      ? [
          DE_PIE,
          { transform: 'translateX(-1.5px) rotate(-3deg)', offset: 0.12 },
          { transform: 'translateX(1.5px) rotate(3deg)', offset: 0.24 },
          { transform: 'translateX(-1.5px) rotate(-4deg)', offset: 0.36 },
          { transform: 'rotate(9deg) scale(1.05, 0.6)', opacity: 1, offset: 0.7 },
          { transform: 'rotate(4deg) scale(1.25, 0)', opacity: 0.4 }
        ]
      : [DE_PIE, EN_EL_SUELO],
    { duration: conPolvo ? 900 : 420, delay, easing: 'ease-in', fill: 'both' }
  );
}
function aparecerFantasma({ cuerpo }, delay) {
  animarPieza(
    cuerpo,
    [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'none' }
    ],
    { duration: 700, delay, easing: 'ease-out' }
  );
}

// La muralla: al levantarse, el trazo da la vuelta a la ciudad y detrás van las almenas y las puertas
function animarMuralla(antes, ahora) {
  if (antes >= MURALLA.levantada || ahora < MURALLA.levantada || ahora >= MURALLA.derribada) return;
  const base = capaMuralla.querySelector('.mur-base'),
    largo = Math.ceil(base.getTotalLength() / (ultimaEscala || 1)); // en píxeles: el trazo no escala
  animarPieza(base, [{ strokeDasharray: `0px ${largo}px` }, { strokeDasharray: `${largo}px 0px` }], {
    duration: 1500,
    easing: 'ease-in-out'
  });
  [capaMuralla.querySelector('.mur-almenas'), ...puertasMuralla.map(p => p.g)].forEach((e, i) =>
    animarPieza(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 1300 + i * 40 })
  );
}

// Desde pintarEtapa (tiempo.js), con todo ya en su sitio. antes: la etapa que había a la vista, o -1 al entrar, y
// entonces se anima lo que cambia respecto a la etapa anterior
function animarCambioDeEtapa(antes, ahora) {
  cortarAnimacionesEtapa();
  capaEdificios.style.display = '';
  if (antes == ahora || movimientoReducido()) return;
  const desde = antes < 0 ? ahora - 1 : antes,
    cambios = [
      ...DESAPARECIDOS.map(d => ({
        e: d,
        x: d.x,
        que: cambioDeEdificio(desde < 0 ? 'no' : estadoDesaparecido(d, desde), estadoDesaparecido(d, ahora))
      })),
      ...EDIFICIOS.map(e => ({
        e,
        x: e.m.x,
        que: cambioDeEdificio(estadoEdificio(e, desde), estadoEdificio(e, ahora))
      })).filter(({ e, que }) => que == 'hundir' || e.g.style.display != 'none')
    ]
      .filter(c => c.que)
      .sort((a, b) => a.x - b.x); // de oeste a este
  cambios.forEach(({ e, que }, i) => {
    const delay = Math.min(i * ENTRE_EDIFICIOS, ESPERA_MAXIMA_EDIFICIO);
    if (que == 'levantar') levantarEdificio(e, delay);
    else if (que == 'hundir') caerEdificio(e, 0, false);
    else {
      if (que == 'derrumbar') caerEdificio(e, delay, true);
      aparecerFantasma(e, que == 'derrumbar' ? delay + 800 : delay);
    }
  });
  animarMuralla(desde, ahora);
  Promise.allSettled(animacionesEtapa.map(a => a.finished)).then(resultados => {
    if (resultados.every(r => r.status == 'fulfilled')) cortarAnimacionesEtapa();
  });
}

// Al salir de «Salamanca en el tiempo»
function olvidarEdificios() {
  cortarAnimacionesEtapa();
  capaEdificios.style.display = 'none';
}
