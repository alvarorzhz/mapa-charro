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
| 1 | `util.js` | — | — | 60 |
| 2 | `medicion.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `imagen.js`, `paseo.js`, `cuenta.js`, `avisar.js` | 10 |
| 3 | `datos-globales.js` | — | — | 43 |
| 4 | `estado.js` | `util.js`, `datos-globales.js` | `guardado.js` | 46 |
| 5 | `guardado.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `mapa.js`, `vistas.js`, `perfil.js`, `mi-salamanca.js`, `cuenta.js` | 12 |
| 6 | `mapa.js` | `util.js`, `datos-globales.js`, `estado.js` | `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `juego.js` | 9 |
| 7 | `mapa-fondo.js` | `util.js`, `datos-globales.js`, `estado.js`, `mapa.js` | `mapa-vista.js`, `juego.js` | 7 |
| 8 | `mapa-vias.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-vista.js`, `ficha.js` | 7 |
| 9 | `mapa-vista.js` | `util.js` | `estado.js`, `mapa.js`, `mapa-fondo.js`, `mapa-vias.js`, `tinta.js`, `monumentos.js`, `ubicacion.js`, `mapa-real.js`, `tiempo.js`, `desaparecida.js`, `tiempo-edificios.js`, `noche.js`, `mapa-vivo.js`, `luz-dia.js` | 20 |
| 10 | `tinta.js` | — | `util.js` | 3 |
| 11 | `ficha.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha-entrada.js`, `cenefa.js`, `rana.js`, `monumentos.js`, `ruta.js`, `logros.js`, `palabras.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `juego.js`, `tiempo.js`, `desaparecida.js`, `enlaces.js`, `tamboril.js` | 30 |
| 12 | `ficha-entrada.js` | — | `util.js` | 4 |
| 13 | `cenefa.js` | — | `util.js` | 3 |
| 14 | `cielo.js` | — | `util.js`, `datos-globales.js` | 2 |
| 15 | `rana.js` | `util.js` | — | 2 |
| 16 | `monumentos.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `ficha-entrada.js`, `cielo.js`, `ruta-contexto.js`, `ruta.js`, `logros.js`, `cultura.js`, `detalles.js`, `hora-dorada.js`, `tiempo.js`, `desaparecida.js`, `noche.js`, `enlaces.js` | 22 |
| 17 | `ruta-contexto.js` | — | `datos-globales.js` | 5 |
| 18 | `ruta.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `medicion.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `ruta-contexto.js`, `ruta-provincia.js`, `ruta-animada.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `cultura.js`, `enlaces.js`, `tamboril.js` | 21 |
| 19 | `ruta-provincia.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `ruta-contexto.js`, `ruta.js`, `ruta-animada.js`, `provincia.js`, `pueblos.js`, `enlaces.js` | 9 |
| 20 | `ruta-animada.js` | `util.js` | `estado.js`, `mapa-vista.js`, `ruta.js`, `ruta-provincia.js` | 3 |
| 21 | `cuentakilometros.js` | — | `util.js` | 4 |
| 22 | `logros.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `cuentakilometros.js`, `vistas.js`, `provincia.js`, `detalles.js`, `mi-salamanca.js`, `tamboril.js`, `boton-charro.js` | 21 |
| 23 | `palabras.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `logros.js`, `juego.js` | 2 |
| 24 | `vuelo-provincia.js` | — | `util.js`, `estado.js`, `vistas.js`, `provincia.js`, `juego.js`, `luz-dia.js` | 2 |
| 25 | `vistas.js` | `util.js`, `estado.js` | `datos-globales.js`, `mapa.js`, `mapa-vista.js`, `ficha.js`, `cuentakilometros.js`, `logros.js`, `vuelo-provincia.js`, `provincia.js`, `mi-salamanca.js`, `juego.js`, `enlaces.js`, `cuenta.js` | 20 |
| 26 | `ubicacion.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa.js`, `mapa-vista.js`, `ficha.js`, `vistas.js`, `provincia.js` | 11 |
| 27 | `mapa-real.js` | `util.js`, `estado.js`, `ubicacion.js` | — | 3 |
| 28 | `mapa-3d.js` | `util.js`, `ubicacion.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta-provincia.js`, `mapa-real.js`, `provincia.js`, `pueblos.js` | 2 |
| 29 | `provincia.js` | — | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-vista.js`, `tinta.js`, `ficha.js`, `cuentakilometros.js`, `logros.js`, `vuelo-provincia.js`, `vistas.js`, `ubicacion.js`, `mapa-3d.js`, `pueblos.js`, `vista-previa.js`, `cultura.js`, `enlaces.js`, `tamboril.js`, `mapa-vivo.js` | 15 |
| 30 | `pueblos.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `mapa-vias.js`, `ficha.js`, `ficha-entrada.js`, `cenefa.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `cultura.js`, `tiempo.js`, `enlaces.js` | 12 |
| 31 | `vista-previa.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `juego.js` | 1 |
| 32 | `perfil.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `monumentos.js`, `ruta.js`, `logros.js`, `detalles.js`, `cuenta.js` | 5 |
| 33 | `imagen.js` | — | `util.js`, `estado.js`, `logros.js`, `enlaces.js`, `boton-charro.js` | 10 |
| 34 | `explorar.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `logros.js`, `pueblos.js`, `cultura.js`, `detalles.js`, `hora-dorada.js`, `desaparecida.js`, `noche.js`, `enlaces.js` | 8 |
| 35 | `cultura.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `agenda.js`, `tiempo.js`, `enlaces.js` | 15 |
| 36 | `agenda.js` | — | `util.js`, `datos-globales.js`, `ficha.js`, `ruta.js`, `imagen.js`, `cultura.js`, `enlaces.js` | 7 |
| 37 | `detalles.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `enlaces.js` | 7 |
| 38 | `hora-dorada.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `explorar.js`, `agenda.js`, `enlaces.js` | 7 |
| 39 | `copia.js` | `util.js` | `estado.js`, `guardado.js`, `imagen.js` | 0 |
| 40 | `hoy.js` | `util.js` | `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `ubicacion.js`, `provincia.js`, `pueblos.js`, `perfil.js`, `cultura.js`, `agenda.js`, `hora-dorada.js`, `tiempo.js`, `noche.js`, `enlaces.js` | 5 |
| 41 | `mi-salamanca-calculos.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `monumentos.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `cultura.js`, `detalles.js` | 3 |
| 42 | `mi-salamanca-piezas.js` | — | `util.js`, `estado.js`, `ficha.js`, `logros.js`, `vistas.js`, `perfil.js`, `explorar.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca.js` | 2 |
| 43 | `mi-salamanca.js` | `util.js` | `medicion.js`, `estado.js`, `ficha.js`, `ruta.js`, `logros.js`, `vistas.js`, `provincia.js`, `perfil.js`, `imagen.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca-piezas.js`, `enlaces.js` | 6 |
| 44 | `juego.js` | `util.js` | `datos-globales.js`, `estado.js`, `guardado.js`, `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `logros.js`, `vistas.js`, `imagen.js`, `mapa-teclado.js`, `enlaces.js`, `boton-charro.js` | 10 |
| 45 | `mapa-teclado.js` | `util.js`, `estado.js` | `mapa-fondo.js`, `mapa-vista.js`, `ficha.js`, `juego.js` | 2 |
| 46 | `escritorio.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa-fondo.js`, `juego.js`, `mapa-teclado.js` | 0 |
| 47 | `bienvenida.js` | — | `util.js`, `imagen.js` | 2 |
| 48 | `paseo.js` | `util.js` | `medicion.js`, `ficha.js`, `imagen.js`, `hoy.js`, `bienvenida.js` | 2 |
| 49 | `tiempo.js` | `util.js`, `datos-globales.js` | `estado.js`, `mapa-fondo.js`, `mapa-vias.js`, `mapa-vista.js`, `ficha.js`, `monumentos.js`, `logros.js`, `vistas.js`, `pueblos.js`, `cultura.js`, `desaparecida.js`, `tiempo-edificios.js`, `enlaces.js` | 11 |
| 50 | `desaparecida.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `estado.js`, `mapa-vista.js`, `ficha.js`, `ruta-contexto.js`, `ruta.js`, `explorar.js`, `agenda.js`, `tiempo.js`, `enlaces.js` | 8 |
| 51 | `tiempo-edificios.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `mapa-vista.js`, `tiempo.js`, `desaparecida.js` | 2 |
| 52 | `noche.js` | `util.js`, `datos-globales.js`, `monumentos.js` | `estado.js`, `guardado.js`, `mapa-vista.js`, `ficha.js`, `ruta.js`, `logros.js`, `vistas.js`, `explorar.js`, `hora-dorada.js`, `enlaces.js` | 6 |
| 53 | `buscador.js` | `util.js` | `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `cultura.js`, `tiempo.js` | 0 |
| 54 | `enlaces.js` | — | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `ficha.js`, `monumentos.js`, `ruta.js`, `ruta-provincia.js`, `logros.js`, `vistas.js`, `provincia.js`, `pueblos.js`, `explorar.js`, `cultura.js`, `agenda.js`, `detalles.js`, `hora-dorada.js`, `hoy.js`, `mi-salamanca.js`, `tiempo.js`, `desaparecida.js`, `noche.js` | 21 |
| 55 | `cuenta.js` | `util.js` | `datos-globales.js`, `estado.js`, `guardado.js`, `ubicacion.js`, `imagen.js` | 5 |
| 56 | `fiestas.js` | — | `util.js`, `datos-globales.js`, `cultura.js`, `agenda.js` | 2 |
| 57 | `tamboril.js` | — | `util.js` | 5 |
| 58 | `boton-charro.js` | — | `util.js`, `datos-globales.js`, `estado.js`, `logros.js` | 4 |
| 59 | `dehesa.js` | — | `datos-globales.js` | 1 |
| 60 | `mapa-vivo.js` | `util.js`, `estado.js` | `datos-globales.js`, `mapa-vista.js`, `fiestas.js`, `dehesa.js`, `campanas.js`, `luz-dia.js`, `clima.js` | 5 |
| 61 | `campanas.js` | — | `monumentos.js`, `mapa-vivo.js` | 1 |
| 62 | `luz-dia.js` | `util.js` | `datos-globales.js`, `estado.js`, `mapa-vista.js`, `monumentos.js`, `hora-dorada.js`, `mapa-vivo.js` | 4 |
| 63 | `clima.js` | `util.js` | `mapa-vista.js`, `ruta.js`, `ubicacion.js`, `mapa-vivo.js`, `luz-dia.js`, `inicio.js` | 1 |
| 64 | `inicio.js` | `util.js`, `medicion.js`, `datos-globales.js`, `estado.js`, `guardado.js`, `mapa.js`, `mapa-fondo.js`, `mapa-vias.js`, `mapa-vista.js`, `tinta.js`, `ficha.js`, `ficha-entrada.js`, `cenefa.js`, `cielo.js`, `rana.js`, `monumentos.js`, `ruta-contexto.js`, `ruta.js`, `ruta-provincia.js`, `ruta-animada.js`, `cuentakilometros.js`, `logros.js`, `palabras.js`, `vistas.js`, `ubicacion.js`, `mapa-real.js`, `mapa-3d.js`, `provincia.js`, `pueblos.js`, `perfil.js`, `explorar.js`, `cultura.js`, `agenda.js`, `detalles.js`, `hora-dorada.js`, `hoy.js`, `mi-salamanca-calculos.js`, `mi-salamanca-piezas.js`, `mi-salamanca.js`, `juego.js`, `bienvenida.js`, `tiempo.js`, `desaparecida.js`, `noche.js`, `enlaces.js`, `cuenta.js`, `fiestas.js`, `tamboril.js`, `boton-charro.js` | `imagen.js`, `paseo.js` | 1 |
| 65 | `avisar.js` | `util.js` | `estado.js`, `imagen.js`, `enlaces.js` | 1 |

«Lo usan» es cuántos scripts usan algo suyo (al cargarse o después): cuanto más alto, más cuidado al cambiarle nombres. El análisis es solo leyendo el código: una función guardada para luego (un `addEventListener`, un `setTimeout`) cuenta como «después», y las que van a `forEach`, `map`, `filter`… o se llaman ahí mismo cuentan como «al cargarse».
