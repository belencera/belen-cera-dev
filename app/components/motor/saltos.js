// El salto de enfoque: la lógica que usan los bloques (Enfoque).
import { gsap, ScrollTrigger } from "./gsap";

// Desenfoque de cada nivel: 0 = recién entra, 3 = enfocado del todo
const BLUR_POR_NIVEL = [6, 3, 1, 0];
export const NIVEL_MAX = BLUR_POR_NIVEL.length - 1;

// Altura de la pantalla a la que el elemento ya está nítido (0 % arriba, 100 % abajo).
// Tiene que ir por delante de la lectura: cuanto más alto el número, antes se enfoca.
const ALTURA_NITIDO = "75%";

// Duración de cada salto (segundos)
const DURACION_SALTO = 0.2;

// Progreso del tramo (0 → 1) a nivel: salta al pasar el 33 %, el 66 % y el 100 %
function nivelDesdeProgreso(progreso) {
  return Math.min(NIVEL_MAX, Math.floor(progreso * NIVEL_MAX));
}

/**
 * Enfoca un elemento en 3 saltos según el scroll. Devuelve la función de limpieza.
 * - reducido: con movimiento reducido no hay blur, solo se avisa del nivel.
 * - alCambiar(nivel, animar): se llama en cada cambio de nivel.
 * - tramo: opcional, { trigger, start, end } de ScrollTrigger para cambiar el tramo de
 *   enfoque (p. ej., cuando el elemento no se mueve con el scroll sino con una cámara).
 */
export function crearSaltos(el, { reducido, alCambiar, tramo }) {
  let nivelActual = -1;

  const aplicar = (nivel, animar) => {
    if (nivel === nivelActual) return;
    nivelActual = nivel;
    alCambiar(nivel, animar);

    if (reducido) return;

    const px = BLUR_POR_NIVEL[nivel];
    // Rendimiento: mientras hay blur, el elemento va en su propia capa de GPU
    // (will-change). Al quedar nítido se quita el filtro del todo.
    const estadoFinal =
      px === 0
        ? { filter: "none", willChange: "auto" }
        : { filter: `blur(${px}px)`, willChange: "filter" };

    if (animar) {
      // El salto seco: un cristal que cambia, no un desenfoque continuo
      gsap.to(el, {
        filter: `blur(${px}px)`,
        willChange: "filter",
        duration: DURACION_SALTO,
        ease: "power2.out",
        overwrite: true,
        onComplete: () => gsap.set(el, estadoFinal),
      });
    } else {
      gsap.set(el, estadoFinal);
    }
  };

  // Tramo: desde que el elemento asoma por abajo hasta que su borde llega
  // a ALTURA_NITIDO. clamp() evita que el final quede más allá del
  // scroll posible (último bloque).
  const trigger = ScrollTrigger.create({
    trigger: el,
    start: "top bottom",
    end: `clamp(top ${ALTURA_NITIDO})`,
    ...tramo,
    onUpdate: (self) => aplicar(nivelDesdeProgreso(self.progress), true),
    // Al cargar (o recalcular) a mitad de página, colocar sin animación
    onRefresh: (self) => aplicar(nivelDesdeProgreso(self.progress), false),
  });

  return () => {
    trigger.kill();
    gsap.killTweensOf(el);
    gsap.set(el, { clearProps: "filter,willChange" });
  };
}
