// Cómo entra una ficha: las curiosidades y leyendas van entrando una a una según se ven. La foto sale en su sitio,
// con un fundido (pintarFotoDe, ficha.js). Con «menos movimiento», nada de esto: todo sale ya puesto.

const ENTRE_CURIOSIDADES = 130; // ms entre una curiosidad y la siguiente

// Las curiosidades y leyendas de la ficha abierta entran una a una, cada una cuando asoma. El texto está puesto
// desde el principio (para el lector de pantalla y por si no hay IntersectionObserver): solo se anima su llegada
let vigiaCuriosidades = null;
function entrarUnaAUna() {
  if (vigiaCuriosidades) vigiaCuriosidades.disconnect();
  vigiaCuriosidades = null;
  if (movimientoReducido() || typeof IntersectionObserver == 'undefined') return;
  const vigia = (vigiaCuriosidades = new IntersectionObserver(
    entradas =>
      entradas
        .filter(e => e.isIntersecting)
        .forEach((e, i) => {
          vigia.unobserve(e.target);
          e.target.animate(
            [
              { opacity: 0, transform: 'translateX(-14px)' },
              { opacity: 1, transform: 'none' }
            ],
            {
              duration: 460,
              delay: Math.min(i, 5) * ENTRE_CURIOSIDADES,
              easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
              fill: 'backwards'
            }
          );
        }),
    { root: document.querySelector('.sb') }
  ));
  document.querySelectorAll('#cu p, #ri p, #info p.curio').forEach(p => vigia.observe(p));
}
