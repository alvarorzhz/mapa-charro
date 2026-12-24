// Salamanca en el tiempo: con el botón de la leyenda, el mapa va de etapa en etapa
// (datos en js/datos/tiempo.js). Cada zona se pinta según cuándo aparece: ya existía (sepia),
// nace en esta etapa (dorado), aún no existe (apagada) o sin fecha documentada todavía (rayada).
// La cerca nueva se dibuja desde que se levanta y, tras su derribo, queda como un rastro discontinuo.
// Mientras dura, las marcas de «He estado» y «Quiero ir» no se ven (estilos.css, body.tiempo): al
// salir vuelven tal cual, porque no se tocan.

let etapaTiempo = -1; // etapa a la vista, o -1 si el modo está apagado
let hitoTiempo = -1; // hito de la etapa marcado (año a año), o -1
let temporizadorTiempo = 0;
// La clave fija de cada etapa (CLAVES_ETAPA) es la que se guarda, va en el enlace y nombra su logro
const claveEtapa = i => CLAVES_ETAPA[i];
const etapaDeClave = c => CLAVES_ETAPA.indexOf(c);

// Trama de las zonas sin fecha todavía
{
  const t = crearSvg(
    'pattern',
    { id: 'tnd', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
    mapaSvg.querySelector('defs')
  );
  crearSvg('rect', { width: 6, height: 6, style: 'fill:var(--fondo-mapa)' }, t);
  crearSvg('rect', { width: 1.6, height: 6, style: 'fill:var(--tinta);opacity:.28' }, t);
}

// --- Capa de la muralla -------------------------------------------------------
const capaMuralla = crearSvg('g', {
  id: 'mur',
  'aria-hidden': 'true',
  style: 'pointer-events:none;display:none'
});
mapaSvg.insertBefore(capaMuralla, $('#rl'));
const trazoMuralla = 'M' + MURALLA.anillo.map(q => puntoTexto(proyectar(q[0], q[1]))).join('L') + 'Z';
crearSvg('path', { d: trazoMuralla, class: 'mur-base', 'vector-effect': 'non-scaling-stroke' }, capaMuralla);
crearSvg(
  'path',
  { d: trazoMuralla, class: 'mur-almenas', 'vector-effect': 'non-scaling-stroke' },
  capaMuralla
);
const puertasMuralla = MURALLA.puertas.map(([nombre, la, lo, aproximada]) => {
  const [x, y] = proyectar(la, lo),
    g = crearSvg('g', { class: 'mur-puerta' }, capaMuralla);
  crearSvg('rect', { x: -5, y: -5, width: 10, height: 10, rx: 2 }, g);
  const t = crearSvg('text', { y: -9, 'text-anchor': 'middle' }, g);
  t.textContent =
    nombre.replace(/^Puerta (de |del )?/, '').replace(/^\w/, l => l.toUpperCase()) + (aproximada ? ' ≈' : '');
  crearSvg('title', {}, g).textContent = nombre + (aproximada ? ' (posición aproximada)' : '');
  return { g, t, x, y };
});

// Señal del hito marcado (año a año): un círculo que late en el sitio donde pasó
const senalHito = crearSvg('g', {
  id: 'thito',
  'aria-hidden': 'true',
  style: 'pointer-events:none;display:none'
});
mapaSvg.insertBefore(senalHito, $('#me'));
crearSvg('circle', { r: 22, class: 'thito-onda' }, senalHito);
crearSvg('circle', { r: 7, class: 'thito-punto' }, senalHito);
let lugarHito = null; // { x, y } del hito marcado

// Llamada desde recolocarSegunZoom: puertas y señal del hito a tamaño fijo en pantalla
function colocarTiempo(u) {
  if (etapaTiempo < 0) return;
  if (lugarHito) senalHito.setAttribute('transform', escalaFija(lugarHito.x, lugarHito.y, u));
  // Los nombres, solo de cerca: alejado, once nombres sobre el casco se amontonan
  const nombres = vistaMapa.w <= 70;
  puertasMuralla.forEach(p => {
    p.g.setAttribute('transform', escalaFija(p.x, p.y, u));
    p.t.style.display = nombres ? '' : 'none';
  });
}

// --- Pintar una etapa ----------------------------------------------------------
function pintarEtapa(i) {
  const antes = etapaTiempo;
  etapaTiempo = i;
  hitoTiempo = -1;
  lugarHito = null;
  senalHito.style.display = 'none';
  apuntarUso('et', claveEtapa(i)); // logro «Viaje en el tiempo»
  zonaNaceVista = null;
  contornoNace(null);
  document.body.classList.add('tiempo');
  zonas.forEach(z => {
    const e = EPOCA_ZONA[z.id],
      estado = !e ? (i == ETAPAS.length - 1 ? 'ya' : 'nd') : e[0] < i ? 'ya' : e[0] == i ? 'nueva' : 'no';
    z.e.dataset.ep = estado; // atributo y no clase: pintarZona reescribe las clases
    [z.tx, z.tx2].forEach(t => t && t.classList.toggle('ep-no', estado == 'no'));
  });
  const levantada = i >= MURALLA.levantada;
  capaMuralla.style.display = levantada ? '' : 'none';
  capaMuralla.classList.toggle('derribada', i >= MURALLA.derribada);
  colocarTiempo(ultimaEscala || vistaMapa.w / (tamMapa.w || 380));
  if (typeof pintarDesaparecidos == 'function') pintarDesaparecidos(); // desaparecida.js: en pie o fantasmas
  if (typeof animarCambioDeEtapa == 'function') {
    // tiempo-edificios.js: los monumentos de cada época y cómo se levanta o cae todo
    colocarEdificios(ultimaEscala || vistaMapa.w / (tamMapa.w || 380));
    animarCambioDeEtapa(antes, i);
  }
  pintarPanelTiempo(i);
  // Cada etapa tiene su enlace (#tiempo/<clave + 1>); al cambiar de etapa se sustituye, sin llenar el historial
  if ($('#sh').classList.contains('o') && hashActual().split('/')[0] == 'tiempo') {
    estadoApp.nombreFicha = 'Salamanca en el tiempo: ' + ETAPAS[i][1];
    ponerTitulo();
    escribirHash(hashEtapa(i), false);
  }
}
const hashEtapa = i => 'tiempo/' + (claveEtapa(i) + 1);

function pintarPanelTiempo(i) {
  const [anio, nombre, texto, hitos, fuentes] = ETAPAS[i],
    nacen = zonas.filter(z => EPOCA_ZONA[z.id] && EPOCA_ZONA[z.id][0] == i);
  $('#k').textContent = 'Salamanca en el tiempo';
  $('#nm').textContent = nombre;
  const caja = $('#info');
  caja.textContent = '';
  caja.hidden = false;
  const barra = crear('input');
  barra.type = 'range';
  barra.min = 0;
  barra.max = ETAPAS.length - 1;
  barra.value = i;
  barra.className = 'tbarra';
  barra.setAttribute('aria-label', 'Etapa');
  barra.setAttribute('aria-valuetext', anio + ': ' + nombre);
  barra.oninput = () => {
    pararReproduccion();
    pintarEtapa(+barra.value);
    $('#info .tbarra').focus();
  };
  const reproducir = crear('button', 'tplay', temporizadorTiempo ? '⏸' : '▶');
  reproducir.setAttribute('aria-label', temporizadorTiempo ? 'Pausar' : 'Reproducir las etapas');
  reproducir.onclick = () => (temporizadorTiempo ? pararReproduccion() : reproducirEtapas());
  caja.append(
    crear('p', 'tanio', anio),
    crear('div', 'tfila', reproducir, barra),
    crear(
      'div',
      'tmarcas',
      ...ETAPAS.map((e, k) => {
        const b = crear('button', k == i ? 'on' : '', e[0]);
        b.setAttribute('aria-pressed', k == i);
        b.onclick = () => {
          pararReproduccion();
          pintarEtapa(k);
        };
        return b;
      })
    ),
    crear('p', 'curio', texto),
    ...hitos.map(h => crear('p', 'curio mas', h))
  );
  if (hitosDeEtapa(i).length) caja.appendChild(lineaAnioAnio(i));
  if (nacen.length) caja.appendChild(listaNacen(nacen));
  caja.appendChild(enEstaEtapa(i));
  if (typeof apartadoDesaparecidosEtapa == 'function') caja.appendChild(apartadoDesaparecidosEtapa(i));
  caja.appendChild(
    crear(
      'div',
      'tleyenda',
      crear('span', 'ya', 'Ya existía'),
      crear('span', 'nueva', 'Nace ahora'),
      crear('span', 'no', 'Aún no'),
      crear('span', 'nd', 'Sin fecha todavía')
    )
  );
  caja.appendChild(
    crear(
      'p',
      'mu',
      'Las zonas rayadas aún no tienen una fecha documentada. La muralla sigue los paseos que ocuparon su sitio, así que su trazado es aproximado; las puertas van donde las sitúan las fuentes (≈: aproximada). Acerca el mapa para ver sus nombres.'
    )
  );
  // Fuentes de la etapa y de las zonas que aparecen en ella (las demás, en la ficha de cada zona)
  const todas = [...fuentes];
  nacen.forEach(z => {
    const f = EPOCA_ZONA[z.id][2];
    if (f && !todas.some(o => o[1] == f[1])) todas.push(f);
  });
  const ap = $('#ap');
  ap.textContent = todas.length ? 'Fuentes: ' : 'Datos de las fichas de cada zona.';
  todas.forEach(([n, url], k) => {
    const a = crear('a', '', n);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    ap.append(k ? ' · ' : '', a);
  });
}

// --- Año a año ------------------------------------------------------------------
// Los hitos de HITOS_TIEMPO caen en su etapa por el año (RANGOS_ETAPA). Con lugar, se pueden pulsar para
// ver en el mapa dónde pasó; al reproducir las etapas se recorren uno a uno.
const hitosDeEtapa = i => HITOS_TIEMPO.filter(h => etapaDeAnio(h[1]) == i);
function puntoDeLugar(lugar) {
  if (!lugar) return null;
  const [tipo, id] = lugar.split(':');
  if (tipo == 'z') {
    const z = zonas.find(o => o.id == id);
    return z ? { x: z.x, y: z.y } : null;
  }
  const sitio = tipo == 'm' ? buscarMonumento(id) : buscarDesaparecido(id);
  if (!sitio) return null;
  const [x, y] = proyectar(sitio.la, sitio.lo);
  return { x, y };
}
function lineaAnioAnio(i) {
  const lista = crear('ol', 'thitos');
  hitosDeEtapa(i).forEach(([cuando, , texto, , lugar], k) => {
    const contenido = [crear('b', 'thito-anio', cuando), crear('span', '', texto)],
      li = crear('li', k == hitoTiempo ? 'on' : '');
    if (puntoDeLugar(lugar)) {
      const b = crear('button', 'thito-ver', ...contenido, crear('small', '', 'Ver dónde'));
      b.onclick = () => {
        if (temporizadorTiempo) pararReproduccion();
        marcarHito(k, true);
      };
      li.appendChild(b);
    } else li.append(...contenido);
    lista.appendChild(li);
  });
  return crear('div', 'tanios', crear('h4', '', 'Año a año'), lista);
}
// Marca el hito k de la etapa a la vista: su año arriba, su fila resaltada y la señal en el mapa
function marcarHito(k, centrar) {
  const h = hitosDeEtapa(etapaTiempo)[k];
  if (!h) return;
  hitoTiempo = k;
  $('#info .tanio').textContent = h[0];
  const filas = [...document.querySelectorAll('#info .thitos li')];
  filas.forEach((li, n) => li.classList.toggle('on', n == k));
  if (filas[k])
    filas[k].scrollIntoView({ block: 'nearest', behavior: movimientoReducido() ? 'auto' : 'smooth' });
  lugarHito = puntoDeLugar(h[4]);
  senalHito.style.display = lugarHito ? '' : 'none';
  if (!lugarHito) return;
  colocarTiempo(ultimaEscala || vistaMapa.w / (tamMapa.w || 380));
  if (centrar) {
    const antes = { ...vistaMapa };
    centrarMapaEn(lugarHito.x, lugarHito.y, Math.min(vistaMapa.w, 90));
    const destino = { x: vistaMapa.x, y: vistaMapa.y, w: vistaMapa.w };
    Object.assign(vistaMapa, antes);
    animarVista(destino, 400);
  }
}

// «Aparecen ahora»: un botón por zona. Al pasar por encima se marca su contorno en el mapa; al pulsarlo,
// el mapa va a ella y debajo se lee por qué se sabe que ya existía (el detalle de EPOCA_ZONA)
let zonaNaceVista = null;
const contornoNace = z => limiteFoco.setAttribute('d', z ? trazoAnillo(z.P) : '');
function listaNacen(nacen) {
  const motivo = crear('p', 'tmotivo'),
    botones = nacen.map(z => {
      const b = crear('button', 'tzona', z.n);
      b.setAttribute('aria-pressed', 'false');
      b.onmouseenter = () => contornoNace(z);
      b.onmouseleave = () => contornoNace(zonaNaceVista);
      b.onclick = () => {
        zonaNaceVista = z;
        botones.forEach(o => o.setAttribute('aria-pressed', o == b));
        contornoNace(z);
        motivo.textContent = '';
        motivo.append(crear('b', '', z.n + ': '), EPOCA_ZONA[z.id][1]);
        const antes = { ...vistaMapa };
        centrarMapaEn(z.x, z.y, Math.min(vistaMapa.w, 120));
        const destino = { x: vistaMapa.x, y: vistaMapa.y, w: vistaMapa.w };
        Object.assign(vistaMapa, antes);
        animarVista(destino, 400);
      };
      return b;
    });
  zonaNaceVista = null;
  contornoNace(null);
  motivo.setAttribute('aria-live', 'polite');
  motivo.textContent = 'Pulsa una para verla en el mapa y saber de dónde sale su fecha.';
  return crear(
    'div',
    'tnacen',
    crear('h4', '', 'Aparecen ahora (' + nacen.length + ')'),
    crear('div', 'tzonas', ...botones),
    motivo
  );
}

// --- Lo de cada etapa con ficha propia: monumentos, personajes y tradiciones, pueblos ---------------
const etapaDeAnio = a => RANGOS_ETAPA.findIndex(([desde, hasta]) => a >= desde && a <= hasta);
// Años que citan las curiosidades de un pueblo con ficha (todos son fechas: «en 1812», «desde 1417»…)
const aniosDePueblo = n =>
  ((PUEBLOS[n] || {}).cur || []).flatMap(t => (t.match(/\b1\d{3}\b/g) || []).map(Number));
function pueblosDeEtapa(i) {
  return Object.keys(PUEBLOS)
    .map(n => ({
      m: municipioPorNombre(n),
      anio: aniosDePueblo(n)
        .filter(a => etapaDeAnio(a) == i)
        .sort()[0]
    }))
    .filter(x => x.m && x.anio)
    .sort((a, b) => a.anio - b.anio);
}
const etapasDe = (campo, id) =>
  RELACIONES_ETAPA.map((r, i) => (r[campo].includes(id) ? i : -1)).filter(i => i >= 0);
const etapasDePueblo = m => [...new Set(aniosDePueblo(m.n).map(etapaDeAnio))].filter(i => i >= 0).sort();
// Botón que abre una etapa («1812–1899 · Guerra, muralla abajo y tren»)
function botonEtapa(i) {
  const b = crear('button', '', '📜 ' + ETAPAS[i][0] + ' · ' + ETAPAS[i][1]);
  b.onclick = () => abrirTiempo(i);
  return b;
}

function enEstaEtapa(i) {
  const rel = RELACIONES_ETAPA[i],
    pueblosEtapa = pueblosDeEtapa(i),
    caja = crear('div', 'tetapa-rel');
  if (!rel.monumentos.length && !rel.cultura.length && !pueblosEtapa.length) return caja;
  caja.appendChild(crear('h4', '', 'De esta época, con su ficha'));
  if (rel.monumentos.length) {
    const nb = crear('div', 'nb', 'Monumentos: ');
    rel.monumentos.forEach(id => {
      const m = buscarMonumento(id),
        b = crear('button', 'conico', iconoMonumento(m.tipo, 18), m.n);
      b.onclick = () => abrirMonumento(id);
      nb.appendChild(b);
    });
    caja.appendChild(nb);
  }
  if (rel.cultura.length) {
    const nb = crear('div', 'nb', 'Personajes y tradiciones: ');
    rel.cultura.forEach(id => {
      const c = elementoCultura(id),
        b = crear('button', '', categoriaCultura(c.cat)[2] + ' ' + c.n);
      b.onclick = () => abrirElementoCultura(id);
      nb.appendChild(b);
    });
    caja.appendChild(nb);
  }
  if (pueblosEtapa.length) {
    const nb = crear('div', 'nb'),
      boton = ({ m, anio }) => {
        const b = crear('button', '', m.n, crear('small', '', ' · ' + anio));
        b.onclick = () => abrirPueblo(m);
        return b;
      };
    pueblosEtapa.forEach(x => nb.appendChild(boton(x)));
    caja.appendChild(
      pueblosEtapa.length > 6
        ? crear(
            'details',
            'cul-muchos',
            crear(
              'summary',
              '',
              'Pueblos de la provincia con un hecho de esta época (' + pueblosEtapa.length + ')'
            ),
            nb
          )
        : (nb.prepend('Pueblos de la provincia: '), nb)
    );
  }
  return caja;
}

// Reproducir: etapa a etapa y, dentro de cada una, hito a hito (año a año)
const PAUSA_ETAPA = 2200,
  PAUSA_HITO = 2000;
function reproducirEtapas() {
  if (etapaTiempo >= ETAPAS.length - 1 && hitoTiempo >= hitosDeEtapa(etapaTiempo).length - 1) pintarEtapa(0);
  const avanzar = () => {
    if (hitoTiempo < hitosDeEtapa(etapaTiempo).length - 1) {
      marcarHito(hitoTiempo + 1, false);
      temporizadorTiempo = setTimeout(avanzar, PAUSA_HITO);
      return;
    }
    if (etapaTiempo >= ETAPAS.length - 1) return pararReproduccion();
    pintarEtapa(etapaTiempo + 1);
    temporizadorTiempo = setTimeout(avanzar, PAUSA_ETAPA);
  };
  temporizadorTiempo = setTimeout(avanzar, 1200);
  pintarPanelTiempo(etapaTiempo);
}
function pararReproduccion() {
  clearTimeout(temporizadorTiempo);
  temporizadorTiempo = 0;
  if (etapaTiempo < 0) return;
  const k = hitoTiempo;
  pintarPanelTiempo(etapaTiempo);
  if (k >= 0) marcarHito(k, false); // se queda en el año al que había llegado
}

// --- «Nació en…» en la ficha de cada zona -----------------------------------------
function pintarNacimiento(z) {
  const caja = $('#nac'),
    e = EPOCA_ZONA[z.id];
  caja.textContent = '';
  caja.hidden = z.id == 'resto';
  if (caja.hidden) return;
  const ver = crear(
    'button',
    'enlace',
    e ? 'Verlo en «Salamanca en el tiempo»' : 'Ver «Salamanca en el tiempo»'
  );
  ver.onclick = () => abrirTiempo(e ? e[0] : 0);
  if (!e) {
    caja.append(crear('b', '', 'Nació: '), 'su fecha aún no está documentada. ', ver);
    return;
  }
  const [etapa, motivo, fuente] = e,
    [anio, nombre] = ETAPAS[etapa];
  caja.append(crear('b', '', 'Nació: '), anio + ', en la etapa «' + nombre + '». ' + motivo + '. ');
  if (fuente) {
    const a = crear('a', '', 'Fuente: ' + fuente[0]);
    a.href = fuente[1];
    a.target = '_blank';
    a.rel = 'noopener';
    caja.append(a, ' ');
  }
  caja.append(ver);
}

// --- Abrir y salir -------------------------------------------------------------
function abrirTiempo(i = 0) {
  estadoApp.zonaAbierta = null;
  olvidarMonumento();
  resaltarVia(null);
  $('#here').hidden = true;
  $('#hc').hidden = $('#hl').hidden = $('#mz').hidden = true;
  $('#cu').textContent = $('#ri').textContent = $('#eat').textContent = $('#nb').textContent = '';
  pintarFoto(null);
  modoBotonesFicha('monumento');
  // La ciudad entera a la vista
  centrarMapaEn(209, 292, esEscritorio() ? 150 : 120);
  pintarEtapa(i);
  $('#tm').classList.add('on');
  $('#tm').setAttribute('aria-pressed', 'true');
  mostrarFicha();
  enlaceFicha(hashEtapa(i), 'Salamanca en el tiempo: ' + ETAPAS[i][1]);
}

// Al abrir otra ficha o cerrar (olvidarMonumento lo llama): el mapa vuelve a ser el de hoy
function salirTiempo() {
  if (etapaTiempo < 0) return;
  clearTimeout(temporizadorTiempo);
  temporizadorTiempo = 0;
  etapaTiempo = -1;
  hitoTiempo = -1;
  lugarHito = null;
  senalHito.style.display = 'none';
  zonaNaceVista = null;
  contornoNace(null);
  document.body.classList.remove('tiempo');
  capaMuralla.style.display = 'none';
  zonas.forEach(z => {
    delete z.e.dataset.ep;
    [z.tx, z.tx2].forEach(t => t && t.classList.remove('ep-no'));
  });
  if (typeof olvidarEdificios == 'function') olvidarEdificios(); // tiempo-edificios.js
  $('#tm').classList.remove('on');
  $('#tm').setAttribute('aria-pressed', 'false');
  if (typeof pintarDesaparecidos == 'function') pintarDesaparecidos();
}

$('#tm').onclick = () => {
  if (estadoApp.pestana != 'map' && !esEscritorio()) cambiarPestana('map'); // en el móvil, las etapas se ven en el mapa
  etapaTiempo >= 0 ? $('#x').click() : abrirTiempo();
};
