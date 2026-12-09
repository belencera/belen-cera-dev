"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefiereMenosMovimiento } from "../motor/gsap";
import { finDeLinea } from "../motor/arranque";
import styles from "./Portada.module.css";

// Optician Sans no tiene < >: la carta se descifra solo con caracteres que sí tiene
const CARACTERES_CARTA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_";
const FILAS = ["BC", "BELÉN", "CERA"];
const CLASES = [styles.fila1, styles.fila2, styles.fila3];

// Blur tras cada línea del log de arranque (el inicial, 9px, está en el CSS)
const SALTOS = [5, 2, 0];

// Carta de Snellen de la portada. Al cargar empieza borrosa, se descifra y se
// enfoca sola en 3 saltos, uno por cada línea del log del HUD.
export default function CartaSnellen() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefiereMenosMovimiento()) return;

      gsap.utils.toArray(`.${styles.fila}`).forEach((fila, i) => {
        gsap.to(fila, {
          delay: 0.3 + i * 0.3,
          duration: 1.2,
          scrambleText: { text: FILAS[i], chars: CARACTERES_CARTA, revealDelay: 0.4, speed: 0.5 },
        });
      });

      const tl = gsap.timeline();
      SALTOS.forEach((px, i) => {
        tl.to(
          ref.current,
          { filter: `blur(${px}px)`, duration: 0.2, ease: "power2.out" },
          finDeLinea(i),
        );
      });
      tl.set(ref.current, { filter: "none" }); // ya nítida: sin filtro, sin coste
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={styles.enfoque}>
      <h1 id="portada-titulo" className={styles.carta}>
        {/* Los lectores de pantalla leen el nombre de corrido; la carta es solo visual */}
        <span className="sr-only">Belén Cera</span>
        {FILAS.map((fila, i) => (
          <span key={fila} className={`${styles.fila} ${CLASES[i]}`} aria-hidden="true">
            {fila}
          </span>
        ))}
      </h1>
    </div>
  );
}
