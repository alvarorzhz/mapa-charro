// Puente entre los datos y el resto de la app. Los archivos de js/datos/ son módulos (export const …), pero
// la lógica de js/*.js sigue siendo scripts clásicos que los usan como globales: este módulo los importa y
// los deja en globalThis. Los scripts clásicos llevan defer en index.html, así que los que van detrás de
// este módulo se ejecutan después de él y en su orden. Los imports van sin huella: se la pone
// herramientas/version.js al publicar (no la pongas a mano).
import * as zonas from './datos/zonas.js';
import * as monumentos from './datos/monumentos.js';
import * as visitas from './datos/visitas.js';
import * as rutasProvincia from './datos/rutas-provincia.js';
import * as tramosProvincia from './datos/tramos-provincia.js';
import * as rutas from './datos/rutas.js';
import * as tramos from './datos/tramos.js';
import * as perfilRutas from './datos/perfil-rutas.js';
import * as habitantes from './datos/habitantes.js';
import * as censos from './datos/censos.js';
import * as pueblos from './datos/pueblos.js';
import * as cultura from './datos/cultura.js';
import * as detalles from './datos/detalles.js';
import * as fachadas from './datos/fachadas.js';
import * as orientacionFachadas from './datos/orientacion-fachadas.js';
import * as desaparecida from './datos/desaparecida.js';
import * as noche from './datos/noche.js';
import * as contenido from './datos/contenido.js';
import * as geometria from './datos/geometria.js';
import * as alfoz from './datos/alfoz.js';
import * as tiempo from './datos/tiempo.js';
import * as carreteras from './datos/carreteras.js';
import * as parques from './datos/parques.js';
import * as carreterasProvincia from './datos/carreteras-provincia.js';
import * as ciudad3d from './datos/ciudad-3d.js';
import * as arboles3d from './datos/arboles-3d.js';
import * as provincia from './datos/provincia.js';
import * as datosFirebase from './datos/firebase.js';
import * as fiestas from './datos/fiestas.js';
import * as fiestasLocales from './datos/fiestas-locales.js';
import * as palabras from './datos/palabras.js';
import * as relieve from './datos/relieve.js';
import * as nieve from './datos/nieve.js';
import * as dehesa from './datos/dehesa.js';
import * as cielo from './datos/cielo.js';
import * as edificiosMonumentos from './datos/edificios-monumentos.js';
import * as vuelos3d from './datos/vuelos-3d.js';

Object.assign(
  globalThis,
  zonas,
  monumentos,
  visitas,
  rutasProvincia,
  tramosProvincia,
  rutas,
  tramos,
  perfilRutas,
  habitantes,
  censos,
  pueblos,
  cultura,
  detalles,
  fachadas,
  orientacionFachadas,
  desaparecida,
  noche,
  contenido,
  geometria,
  alfoz,
  tiempo,
  carreteras,
  parques,
  carreterasProvincia,
  ciudad3d,
  arboles3d,
  provincia,
  datosFirebase,
  palabras,
  fiestas,
  fiestasLocales,
  relieve,
  nieve,
  dehesa,
  cielo,
  vuelos3d,
  edificiosMonumentos
);
