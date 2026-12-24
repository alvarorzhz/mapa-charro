# Orden de carga y dependencias entre scripts

<!-- Generado por herramientas/dependencias.js: no lo edites a mano. -->

La lógica son scripts clásicos que comparten el ámbito global y se ejecutan en el orden de `index.html`. Hay dos tipos de dependencia:

- **Al cargarse**: código suelto arriba del todo (o funciones que se llaman ahí mismo, aunque sean de otro archivo). Lo que use tiene que venir de un script **anterior**; si no, la app se rompe al abrirla con «X is not defined». `node herramientas/dependencias.js` lo comprueba y falla si no se cumple (va en `antes-del-commit` y en GitHub Actions).
- **Después**: lo que se usa dentro de funciones que se llaman más tarde (un clic, el arranque de `inicio.js`, que va casi al final y pone todo en marcha cuando ya está cargado). Eso puede estar en cualquier archivo, también en uno de detrás.

Reglas para ampliar la app:

- Un archivo nuevo va en `index.html` detrás de todo lo que use al cargarse y delante de quien lo use al cargarse; si solo tiene funciones, delante de `inicio.js` basta.
- No pongas código suelto que llame a funciones de otros archivos: mételo en una función y llámala desde el arranque (`inicio.js`).
- Los datos (`js/datos/`) llegan con `datos-globales.js`: `util.js` y `medicion.js` van antes y no pueden usarlos al cargarse.
- Lo que varios archivos cambian va en `estadoApp` (`estado.js`), no en un `let` suelto.
- Si mueves un script de sitio, ejecuta `node herramientas/dependencias.js`: dice qué se rompe y rehace esta tabla.

| # | Script | Necesita ya cargados (al cargarse) | Usa después (en funciones) | Lo usan |
| - | ------ | ---------------------------------- | -------------------------- | ------- |
| 1 | `util.js` | — | — | 56 |
| 2 | `medicion.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `imagen.js`, `paseo.js`, `cuenta.js`, `avisar.js` | 10 |
| 3 | `datos-globales.js` | — | — | 41 |
| 4 | `estado.js` | `util.js`, `datos-globales.js` | `guardado.js` | 45 |
| 5 | `guardado.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `mapa.js`, `vistas.js`, `perfil.js`, `mi-salamanca.js`, `cuenta.js` | 12 |
| 6 | `mapa.js` | `util.js`, `datos-globales.js`, `estado.js` | `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `juego.js` | 9 |
| 7 | `mapa-fondo.js` | `util.js`, `datos-globales.js`, `estado.js`, `mapa.js` | `mapa-vista.js`, `juego.js` | 7 |
| 8 | `mapa-vias.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-vista.js`, `ficha.js` | 7 |
| 9 | `mapa-vista.js` | `util.js` | `estado.js`, `mapa.js`, `mapa-fondo.js`, `mapa-vias.js`, `tinta.js`, `monumentos.js`, `ubicacion.js`, `mapa-real.js`, `tiempo.js`, `desaparecida.js`, `tiempo-edificios.js`, `noche.js`, `mapa-vivo.js`, `luz-dia.js` | 19 |
| 10 | `tinta.js` | — | `util.js` | 3 |
| 11 | `ficha.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha-entrada.js`, `rana.js`, `monumentos.js`, `ruta.js`, `logros.js`, `palabras.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `juego.js`, `tiempo.js`, `desaparecida.js`, `enlaces.js`, `tamboril.js` | 30 |
| 12 | `ficha-entrada.js` | — | `util.js`, `provincia.js` | 4 |
| 13 | `rana.js` | `util.js` | — | 2 |
| 14 | `monumentos.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `ficha-entrada.js`, `ruta-contexto.js`, `ruta.js`, `logros.js`, `cultura.js`, `detalles.js`, `hora-dorada.js`, `tiempo.js`, `desaparecida.js`, `noche.js`, `enlaces.js` | 21 |
| 15 | `ruta-contexto.js` | — | `datos-globales.js` | 5 |
| 16 | `ruta.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `medicion.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `ruta-contexto.js`, `ruta-provincia.js`, `ruta-animada.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `cultura.js`, `enlaces.js`, `tamboril.js` | 21 |
| 17 | `ruta-provincia.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `ruta-contexto.js`, `ruta.js`, `ruta-animada.js`, `provincia.js`, `pueblos.js`, `enlaces.js` | 9 |
| 18 | `ruta-animada.js` | `util.js` | `estado.js`, `mapa-vista.js`, `ruta.js`, `ruta-provincia.js` | 3 |
| 19 | `logros.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `vistas.js`, `provincia.js`, `detalles.js`, `mi-salamanca.js`, `tamboril.js`, `boton-charro.js` | 21 |
| 20 | `palabras.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `logros.js`, `juego.js` | 2 |
| 21 | `vistas.js` | `util.js`, `estado.js` | `datos-globales.js`, `mapa.js`, `mapa-vista.js`, `ficha.js`, `logros.js`, `provincia.js`, `mi-salamanca.js`, `juego.js`, `enlaces.js`, `cuenta.js` | 19 |
| 22 | `ubicacion.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa.js`, `mapa-vista.js`, `ficha.js`, `vistas.js`, `provincia.js` | 11 |
| 23 | `mapa-real.js` | `util.js`, `estado.js`, `ubicacion.js` | — | 3 |
| 24 | `mapa-3d.js` | `util.js`, `ubicacion.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta-provincia.js`, `mapa-real.js`, `provincia.js`, `pueblos.js` | 2 |
| 25 | `provincia.js` | — | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `tinta.js`, `ficha.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `mapa-3d.js`, `pueblos.js`, `vista-previa.js`, `cultura.js`, `enlaces.js`, `tamboril.js`, `mapa-vivo.js` | 15 |
| 26 | `pueblos.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `mapa-vias.js`, `ficha.js`, `ficha-entrada.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `cultura.js`, `tiempo.js`, `enlaces.js` | 12 |
| 27 | `vista-previa.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `juego.js` | 1 |
| 28 | `perfil.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `monumentos.js`, `ruta.js`, `logros.js`, `detalles.js`, `cuenta.js` | 5 |
| 29 | `imagen.js` | — | `util.js`, `estado.js`, `logros.js`, `enlaces.js`, `boton-charro.js` | 10 |
| 30 | `explorar.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `logros.js`, `pueblos.js`, `cultura.js`, `detalles.js`, `hora-dorada.js`, `desaparecida.js`, `noche.js`, `enlaces.js` | 8 |
| 31 | `cultura.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `agenda.js`, `tiempo.js`, `enlaces.js` | 15 |
| 32 | `agenda.js` | — | `util.js`, `datos-globales.js`, `ficha.js`, `ruta.js`, `imagen.js`, `cultura.js`, `enlaces.js` | 7 |
| 33 | `detalles.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `enlaces.js` | 7 |
| 34 | `hora-dorada.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `explorar.js`, `agenda.js`, `enlaces.js` | 7 |
| 35 | `copia.js` | `util.js` | `estado.js`, `guardado.js`, `imagen.js` | 0 |
| 36 | `hoy.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `pueblos.js`, `perfil.js`, `cultura.js`, `agenda.js`, `hora-dorada.js`, `tiempo.js`, `noche.js`, `enlaces.js` | 5 |
| 37 | `mi-salamanca-calculos.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `monumentos.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `cultura.js`, `detalles.js` | 3 |
| 38 | `mi-salamanca-piezas.js` | — | `util.js`, `estado.js`, `ficha.js`, `logros.js`, `vistas.js`, `perfil.js`, `explorar.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca.js` | 2 |
| 39 | `mi-salamanca.js` | `util.js` | `medicion.js`, `estado.js`, `ficha.js`, `ruta.js`, `logros.js`, `vistas.js`, `provincia.js`, `perfil.js`, `imagen.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca-piezas.js`, `enlaces.js` | 6 |
| 40 | `juego.js` | `util.js` | `datos-globales.js`, `estado.js`, `guardado.js`, `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `logros.js`, `vistas.js`, `imagen.js`, `mapa-teclado.js`, `enlaces.js`, `boton-charro.js` | 9 |
| 41 | `mapa-teclado.js` | `util.js`, `estado.js` | `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `juego.js` | 2 |
| 42 | `escritorio.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa-fondo.js`, `juego.js`, `mapa-teclado.js` | 0 |
| 43 | `bienvenida.js` | — | `util.js`, `imagen.js` | 2 |
| 44 | `paseo.js` | `util.js` | `medicion.js`, `ficha.js`, `imagen.js`, `hoy.js`, `bienvenida.js` | 2 |
| 45 | `tiempo.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-fondo.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `monumentos.js`, `logros.js`, `vistas.js`, `pueblos.js`, `cultura.js`, `desaparecida.js`, `tiempo-edificios.js`, `enlaces.js` | 11 |
| 46 | `desaparecida.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `estado.js`, `mapa-vista.js`, `ficha.js`, `ruta-contexto.js`, `ruta.js`, `explorar.js`, `agenda.js`, `tiempo.js`, `enlaces.js` | 8 |
| 47 | `tiempo-edificios.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `mapa-vista.js`, `tiempo.js`, `desaparecida.js` | 2 |
| 48 | `noche.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `estado.js`, `guardado.js`, `mapa-vista.js`, `ficha.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `hora-dorada.js`, `enlaces.js` | 6 |
| 49 | `buscador.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `tiempo.js` | 0 |
| 50 | `enlaces.js` | — | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `explorar.js`, `cultura.js`, `agenda.js`, `detalles.js`, `hora-dorada.js`, `hoy.js`, `mi-salamanca.js`, `tiempo.js`, `desaparecida.js`, `noche.js` | 21 |
| 51 | `cuenta.js` | `util.js` | `datos-globales.js`, `estado.js`, `guardado.js`, `ubicacion.js`, `imagen.js` | 5 |
| 52 | `fiestas.js` | — | `util.js`, `datos-globales.js`, `cultura.js`, `agenda.js` | 2 |
| 53 | `tamboril.js` | — | `util.js` | 5 |
| 54 | `boton-charro.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `logros.js` | 4 |
| 55 | `mapa-vivo.js` | `util.js`, `estado.js` | `datos-globales.js`, `mapa-vista.js`, `fiestas.js`, `luz-dia.js`, `clima.js` | 4 |
| 56 | `luz-dia.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa-vista.js`, `monumentos.js`, `hora-dorada.js`, `mapa-vivo.js` | 3 |
| 57 | `clima.js` | `util.js` | `mapa-vista.js`, `ruta.js`, `ubicacion.js`, `mapa-vivo.js`, `luz-dia.js`, `inicio.js` | 1 |
| 58 | `inicio.js` | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-fondo.js`, `mapa-vias.js`, `mapa-vista.js`, `tinta.js`, `ficha.js`, `ficha-entrada.js`, `rana.js`, `monumentos.js`, `ruta-contexto.js`, `ruta.js`, `ruta-provincia.js`, `ruta-animada.js`, `logros.js`, `palabras.js`, `vistas.js`, `ubicacion.js`, `mapa-real.js`, `mapa-3d.js`, `provincia.js`, `pueblos.js`, `perfil.js`, `explorar.js`, `cultura.js`, `agenda.js`, `detalles.js`, `hora-dorada.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca-piezas.js`, `mi-salamanca.js`, `juego.js`, `bienvenida.js`, `tiempo.js`, `desaparecida.js`, `noche.js`, `enlaces.js`, `cuenta.js`, `fiestas.js`, `tamboril.js`, `boton-charro.js` | `imagen.js`, `paseo.js` | 1 |
| 59 | `avisar.js` | `util.js` | `estado.js`, `imagen.js`, `enlaces.js` | 1 |

«Lo usan» es cuántos scripts usan algo suyo (al cargarse o después): cuanto más alto, más cuidado al cambiarle nombres. El análisis es solo leyendo el código: una función guardada para luego (un `addEventListener`, un `setTimeout`) cuenta como «después», y las que van a `forEach`, `map`, `filter`… o se llaman ahí mismo cuentan como «al cargarse».
