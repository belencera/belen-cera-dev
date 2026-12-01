"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { registrarBloque, actualizarBloque, eliminarBloque } from "./graduacion";

// Desenfoque de cada nivel: 0 = recién entra, 3 = enfocado del todo
const BLUR_POR_NIVEL = [9, 5, 2, 0];
const NIVEL_MAX = BLUR_POR_NIVEL.length - 1;

// Duración de cada salto (segundos)
const DURACION_SALTO = 0.2;

// Progreso del tramo (0 → 1) a nivel: salta al pasar el 33 %, el 66 % y el 100 %
function nivelDesdeProgreso(progreso) {
  return Math.min(NIVEL_MAX, Math.floor(progreso * NIVEL_MAX));
}

/**
 * Envuelve un bloque para que se enfoque en 3 saltos según el scroll.
 * - desde / hasta: graduación al empezar y al terminar de enfocarse (p. ej. -2.5 → -2).
 * - as: etiqueta HTML del contenedor (div por defecto).
 */
export default function Enfoque({ desde, hasta, as: Etiqueta = "div", className, children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      const id = registrarBloque();
      let nivelActual = -1;

      // Informa al contador: a nivel 0 no aporta; en cada salto se acerca a «hasta»
      const informar = (nivel) => {
        const valor = nivel === 0 ? null : desde + ((hasta - desde) * nivel) / NIVEL_MAX;
        actualizarBloque(id, valor);
      };

      const mm = gsap.matchMedia();

      mm.add(
        {
          movimiento: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { reducido } = contexto.conditions;

          const aplicar = (nivel, animar) => {
            if (nivel === nivelActual) return;
            nivelActual = nivel;
            informar(nivel);

            // Con movimiento reducido todo queda nítido: solo se actualiza el contador
            if (reducido) return;

            const px = BLUR_POR_NIVEL[nivel];
            // Rendimiento: mientras hay blur, el bloque va en su propia capa de GPU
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

          // Tramo: desde que el bloque asoma por abajo hasta que su borde llega
          // a media pantalla. clamp() evita que el final quede más allá del
          // scroll posible (último bloque).
          ScrollTrigger.create({
            trigger: el,
            start: "top bottom",
            end: "clamp(top center)",
            onUpdate: (self) => aplicar(nivelDesdeProgreso(self.progress), true),
            // Al cargar (o recalcular) a mitad de página, colocar sin animación
            onRefresh: (self) => aplicar(nivelDesdeProgreso(self.progress), false),
          });

          // Al cambiar de modo (p. ej. se activa reduced motion) se recalcula desde cero
          return () => {
            nivelActual = -1;
          };
        },
      );

      return () => {
        mm.revert();
        eliminarBloque(id);
      };
    },
    { scope: ref, dependencies: [desde, hasta] },
  );

  return (
    <Etiqueta ref={ref} className={className}>
      {children}
    </Etiqueta>
  );
}
