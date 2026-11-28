// Enlaces directos: cada ficha, pueblo y pestaña tiene su propia dirección
//   #tejares                  ficha de un barrio o pueblo del mapa (id de la zona)
//   #via/a-62                 ficha de una carretera o avenida
//   #tiempo  #tiempo/3        Salamanca en el tiempo: la primera etapa o una concreta (su clave + 1)
//   #monumento/catedrales     mini infografía de un monumento
//   #rutas                    rutas a pie: la lista
//   #ruta  #ruta/3            ruta monumental: resumen y cada parada
//   #ruta-murales/3           las demás rutas (#ruta-<id>), igual
//   #pueblo/la-alberca        ficha de un pueblo de la provincia
//   #agenda                   agenda de fiestas y tradiciones
//   #detalles  #detalle/rana  detalles escondidos: la lista y cada uno
//   #hora-dorada              la hora dorada: a qué fachadas les da el sol bajo hoy
//   #desaparecida  #desaparecida/san-adrian  Salamanca desaparecida: la lista y cada sitio
//   #noche  #noche/cueva      Salamanca de noche: las leyendas y cada una
//   #lista  #provincia        pestañas
//   #provincia/alba-de-tormes pueblo seleccionado en la pestaña Provincia
// Abrir una ficha añade una entrada al historial, así el botón «atrás» del móvil la cierra.

const WEB = 'https://alvarorzhz.github.io/mapa-charro/';
const TITULO = 'Mapa charro de Salamanca';
const HASH_PESTANA = { map: '', list: 'lista', prov: 'provincia' };
let aplicandoEnlace = false; // true mientras se aplica la dirección, para no reescribirla

// Lo que va tras «#», decodificado; un enlace mal formado (%E0%A4%A…) cuenta como vacío y no rompe el arranque
const hashActual = () => {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch (e) {
    return '';
  }
};
const esHashDeFicha = h =>
  h.startsWith('via/') ||
  h.startsWith('monumento/') ||
  /^rutas?($|\/|-)/.test(h) ||
  h == 'tiempo' ||
  h.startsWith('tiempo/') ||
  h.startsWith('pueblo/') ||
  h == 'perfil' ||
  h == 'monumentos' ||
  h == 'hoy' ||
  h == 'mi-salamanca' ||
  h == 'tu-salamanca' ||
  h.startsWith('tu-salamanca/') ||
  h == 'cultura' ||
  h.startsWith('cultura/') ||
  h == 'comer' ||
  h == 'agenda' ||
  h == 'detalles' ||
  h == 'hora-dorada' ||
  h == 'desaparecida' ||
  h.startsWith('desaparecida/') ||
  h == 'noche' ||
  h.startsWith('noche/') ||
  h.startsWith('detalle/') ||
  todasLasZonas.some(z => z.id == h);

function hashDeVista() {
  if (estadoApp.pestana == 'prov' && puebloSeleccionado) return 'provincia/' + slug(puebloSeleccionado.n);
  return HASH_PESTANA[estadoApp.pestana] || '';
}

function escribirHash(h, nuevaEntrada) {
  if (aplicandoEnlace || h == hashActual()) return;
  const url = h ? '#' + h : location.pathname + location.search;
  try {
    if (nuevaEntrada) history.pushState({ charro: 1 }, '', url);
    else history.replaceState(history.state, '', url);
  } catch (e) {} // dentro de algunos visores el historial no se puede tocar
}

function ponerTitulo() {
  document.title = estadoApp.nombreFicha ? estadoApp.nombreFicha + ' · ' + TITULO : TITULO;
}

// Llamada al abrir una ficha (pick y pickRoad)
function enlaceFicha(h, nombre) {
  estadoApp.nombreFicha = nombre;
  apuntarFicha(h); // medicion.js: qué tipo de ficha (nunca cuál)
  ponerTitulo();
  escribirHash(h, !esHashDeFicha(hashActual()));
}

// Llamada al cambiar de pestaña o de pueblo seleccionado
function enlaceVista() {
  if ($('#sh').classList.contains('o')) return; // con una ficha abierta, manda la ficha
  escribirHash(hashDeVista(), false);
}

// Llamada al cerrar la ficha con la ×
function volverEnlace() {
  estadoApp.nombreFicha = '';
  ponerTitulo();
  if (history.state && history.state.charro && esHashDeFicha(hashActual())) history.back();
  else escribirHash(hashDeVista(), false);
}

// Lee la dirección y deja la app en ese estado (al cargar y con atrás/adelante)
function aplicarEnlace() {
  const [a, b] = hashActual().split('/');
  const fichaAbierta = $('#sh').classList.contains('o');
  aplicandoEnlace = true;
  try {
    if (a == 'pueblo' && b) {
      const m = PROVINCIA.m.find(m => slug(m.n) == b);
      if (m && PUEBLOS[m.n] && (estadoApp.puebloAbierto != m || !fichaAbierta)) abrirPueblo(m);
    } else if (a == 'tu-salamanca' || a == 'perfil' || a == 'mi-salamanca') {
      // #perfil y #mi-salamanca, de antes de juntarlos, abren el resumen
      const pestana = (a == 'tu-salamanca' && b) || 'resumen';
      if (!fichaAbierta || estadoApp.nombreFicha != 'Tu Salamanca' || pestanaTuSalamanca != pestana)
        abrirTuSalamanca(pestana);
    } else if (a == 'rutas') {
      if (!fichaAbierta || rutaActiva) abrirRutas();
    } else if (a == 'cultura') {
      if (b && elementoCultura(b)) {
        if (!fichaAbierta || estadoApp.nombreFicha != elementoCultura(b).n) abrirElementoCultura(b);
      } else if (!fichaAbierta || estadoApp.nombreFicha != 'Cultura y tradiciones') abrirCultura();
    } else if (a == 'hoy') {
      if (!fichaAbierta || estadoApp.nombreFicha != '¿Qué puedo descubrir hoy?') abrirHoy();
    } else if (a == 'monumentos') {
      if (!fichaAbierta || estadoApp.nombreFicha != 'Monumentos') abrirMonumentos();
    } else if (a == 'comer') {
      if (!fichaAbierta || estadoApp.nombreFicha != 'Dónde comer') abrirDondeComer();
    } else if (a == 'agenda') {
      if (!fichaAbierta || estadoApp.nombreFicha != 'Agenda') abrirAgenda();
    } else if (a == 'desaparecida') {
      const d = buscarDesaparecido(b);
      if (!d) {
        if (!fichaAbierta || estadoApp.nombreFicha != 'Salamanca desaparecida') abrirSalamancaDesaparecida();
      } else if (!fichaAbierta || estadoApp.nombreFicha != d.n) abrirDesaparecido(d.id);
    } else if (a == 'noche') {
      const l = buscarLeyendaNoche(b);
      if (!l) {
        if (!fichaAbierta || estadoApp.nombreFicha != 'Salamanca de noche') abrirSalamancaDeNoche();
      } else if (!fichaAbierta || estadoApp.nombreFicha != l.n) abrirLeyendaNoche(l.id);
    } else if (a == 'hora-dorada') {
      if (!fichaAbierta || estadoApp.nombreFicha != 'La hora dorada') abrirHoraDorada();
    } else if (a == 'detalles') {
      if (!fichaAbierta || estadoApp.nombreFicha != 'Detalles escondidos') abrirDetalles();
    } else if (a == 'detalle') {
      const d = buscarDetalle(b);
      if (!d) abrirDetalles();
      else if (!fichaAbierta || estadoApp.nombreFicha != d.n) abrirDetalle(d.id);
    } else if (RUTAS_PROVINCIA.some(r => hashRutaProvincia(r) == a)) {
      // Ruta por la provincia: #ruta-arribes o #ruta-arribes/2
      const kp = RUTAS_PROVINCIA.findIndex(r => hashRutaProvincia(r) == a),
        ip = parseInt(b) - 1;
      if (ip >= 0 && ip < RUTAS_PROVINCIA[kp].paradas.length) abrirParadaProvincia(ip, kp);
      else abrirRutaProvincia(kp);
    } else if (a == 'ruta' || a.startsWith('ruta-')) {
      // Una ruta que no existe (enlace viejo o mal copiado) abre la lista de rutas
      const k = RUTAS.findIndex(r => hashRuta(r) == a),
        i = parseInt(b) - 1;
      if (k < 0) abrirRutas();
      else if (i >= 0 && i < RUTAS[k].paradas.length) {
        if (estadoApp.paradaActual != i || rutaElegida != k || !fichaAbierta) abrirParada(i, k);
      } else if (estadoApp.paradaActual >= 0 || rutaElegida != k || !fichaAbierta || !rutaActiva)
        abrirRuta(k);
    } else if (a == 'tiempo') {
      // El número del enlace es la clave fija de la etapa + 1 (los de antes de la 2.34.0 siguen valiendo)
      const i = Math.max(0, etapaDeClave(parseInt(b) - 1));
      if (etapaTiempo < 0 || !fichaAbierta) abrirTiempo(i);
      else if (etapaTiempo != i) pintarEtapa(i);
    } else if (a == 'monumento' && b) {
      if (buscarMonumento(b) && (monumentoAbierto != b || !fichaAbierta)) abrirMonumento(b);
    } else if (a == 'via' && b) {
      const t = Object.keys(INFO_VIAS).find(k => slug(k) == b);
      if (t) abrirFichaVia(t);
    } else if (a && todasLasZonas.some(z => z.id == a)) {
      if (estadoApp.zonaAbierta != a || !fichaAbierta) abrirFicha(a);
    } else {
      if (fichaAbierta) {
        cerrarFicha();
        estadoApp.nombreFicha = '';
      }
      const v = a == 'lista' ? 'list' : a == 'provincia' ? 'prov' : 'map';
      if (v != estadoApp.pestana) cambiarPestana(v);
      if (v == 'prov' && b) {
        const m = PROVINCIA.m.find(m => slug(m.n) == b);
        if (m && m != puebloSeleccionado) seleccionarPueblo(m, true);
      }
    }
  } catch (e) {
    console.error(e);
  } finally {
    aplicandoEnlace = false;
  }
  ponerTitulo();
}

addEventListener('popstate', aplicarEnlace);
addEventListener('hashchange', () => {
  if (!aplicandoEnlace) aplicarEnlace();
});

// Botón Compartir de la ficha: siempre comparte la dirección de la web pública. Una zona del mapa tiene
// su propia página (z/<id>.html, herramientas/tarjetas.js) para que al compartirla salga su tarjeta.
const urlParaCompartir = () => {
  const h = hashActual();
  return zonas.some(z => z.id == h) ? WEB + 'z/' + h + '.html' : WEB + location.hash;
};
async function compartir() {
  const url = urlParaCompartir();
  const datos = {
    title: document.title,
    text: estadoApp.nombreFicha ? estadoApp.nombreFicha + ', en el Mapa charro' : TITULO,
    url
  };
  try {
    if (navigator.share) {
      await navigator.share(datos);
      apuntarUso('cp'); // logro «Embajador»
      return;
    }
  } catch (e) {
    if (e && e.name == 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(url);
    aviso('Enlace copiado', { tipo: 'exito' });
    apuntarUso('cp');
  } catch (e) {
    aviso(url);
  }
}
