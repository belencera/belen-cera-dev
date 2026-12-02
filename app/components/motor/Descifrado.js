"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, CARACTERES_DESCIFRADO, prefiereMenosMovimiento } from "./gsap";

/**
 * Texto corto que se descifra (caracteres aleatorios → texto final) cada vez que cambia.
 * React pinta solo el texto inicial; los cambios los escribe GSAP, para que no se pisen.
 */
export default function Descifrado({ texto, duracion = 0.5, className }) {
  const ref = useRef(null);
  const [textoInicial] = useState(texto);

  useGSAP(
    () => {
      const el = ref.current;
      if (el.textContent === texto) return;

      if (prefiereMenosMovimiento()) {
        el.textContent = texto;
        return;
      }

      gsap.to(el, {
        duration: duracion,
        scrambleText: { text: texto, chars: CARACTERES_DESCIFRADO, speed: 0.6 },
        overwrite: true,
      });
    },
    { dependencies: [texto], scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {textoInicial}
    </span>
  );
}
