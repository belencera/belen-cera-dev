"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";
import { crearSaltos, NIVEL_MAX } from "./saltos";
import { registrarBloque, actualizarBloque, eliminarBloque } from "./progreso";

/**
 * Envuelve un bloque para que se enfoque en 3 saltos según el scroll.
 * - desde / hasta: progreso del despliegue (0-100) al empezar y al terminar de enfocarse (p. ej. 50 → 70).
 * - as: etiqueta HTML del contenedor (div por defecto).
 * En cada salto lanza en su elemento el evento «enfoque» con detail.nitido (true al quedar nítido).
 */
export default function Enfoque({ desde, hasta, as: Etiqueta = "div", className, children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const id = registrarBloque();

      // Informa al contador: a nivel 0 no aporta; en cada salto se acerca a «hasta»
      const informar = (nivel) => {
        const valor = nivel === 0 ? null : desde + ((hasta - desde) * nivel) / NIVEL_MAX;
        actualizarBloque(id, valor);
        // Aviso para lo que va dentro (p. ej. el vídeo de un proyecto, que arranca al quedar nítido).
        // El estado queda también en data-enfoque para quien empiece a escuchar más tarde.
        const nitido = nivel === NIVEL_MAX;
        if (ref.current) {
          ref.current.dataset.enfoque = nitido ? "nitido" : "borroso";
          ref.current.dispatchEvent(new CustomEvent("enfoque", { detail: { nitido } }));
        }
      };

      const mm = gsap.matchMedia();
      mm.add(
        {
          movimiento: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) =>
          crearSaltos(ref.current, {
            reducido: contexto.conditions.reducido,
            alCambiar: informar,
          }),
      );

      return () => {
        mm.revert();
        eliminarBloque(id);
      };
    },
    { scope: ref, dependencies: [desde, hasta] },
  );

  return (
    <Etiqueta ref={ref} className={className} data-enfoque="">
      {children}
    </Etiqueta>
  );
}
