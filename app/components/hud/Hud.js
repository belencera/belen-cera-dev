"use client";

import { useEffect, useRef, useState } from "react";
import { contacto } from "@/app/data/contenido";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  CARACTERES_DESCIFRADO,
  prefiereMenosMovimiento,
} from "../motor/gsap";
import { LOG_ARRANQUE, RETARDO_ARRANQUE, DURACION_LINEA } from "../motor/arranque";
import { useGraduacion, formatearGraduacion } from "../motor/graduacion";
import Descifrado from "../motor/Descifrado";
import styles from "./Hud.module.css";

// Coordenada con 3 cifras como mínimo: 7 → "007"
const cifras = (n) => String(Math.round(n)).padStart(3, "0");

export default function Hud() {
  const raiz = useRef(null);
  const coordenadas = useRef(null);
  const [seccion, setSeccion] = useState("listo");

  const od = useGraduacion();
  const oi = Math.min(0, od + 0.25); // el OI va 0,25 por detrás hasta llegar a 0
  const enfocado = od === 0;

  // Log de arranque: cada línea se descifra después de la anterior
  useGSAP(
    () => {
      if (prefiereMenosMovimiento()) return;
      const lineas = gsap.utils.toArray("[data-linea-log]");
      const cursor = raiz.current.querySelector(`.${styles.cursor}`);

      lineas.forEach((linea) => (linea.textContent = ""));
      gsap.set(cursor, { autoAlpha: 0 });

      const tl = gsap.timeline({ delay: RETARDO_ARRANQUE });
      lineas.forEach((linea, i) => {
        tl.to(linea, {
          duration: DURACION_LINEA,
          scrambleText: { text: LOG_ARRANQUE[i], chars: CARACTERES_DESCIFRADO, revealDelay: 0.2 },
        });
      });
      tl.set(cursor, { autoAlpha: 1 });
    },
    { scope: raiz },
  );

  // Al salir de la portada se esconden las lecturas de abajo, el log deja paso a la
  // sección actual y aparece un velo arriba, para que el texto no se mezcle con el HUD
  useGSAP(
    () => {
      ScrollTrigger.create({
        start: () => window.innerHeight * 0.1,
        end: 999999, // activo hasta el final de la página
        onToggle: (self) => raiz.current.toggleAttribute("data-fuera-portada", self.isActive),
      });

      // La sección actual es la que cruza el centro de la pantalla
      document.querySelectorAll("[data-seccion]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && setSeccion(el.dataset.seccion),
        });
      });
    },
    { scope: raiz },
  );

  // Coordenadas del cursor: se escriben directamente en el DOM (sin re-render de React)
  useEffect(() => {
    let x = 0;
    let y = 0;
    let pendiente = false;
    const pintar = () => {
      pendiente = false;
      if (coordenadas.current) coordenadas.current.textContent = `x ${cifras(x)} · y ${cifras(y)}`;
    };
    const alMover = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(pintar);
      }
    };
    window.addEventListener("pointermove", alMover, { passive: true });
    return () => window.removeEventListener("pointermove", alMover);
  }, []);

  return (
    <header ref={raiz} className={styles.hud}>
      {/* Enlaces de contacto: siempre visibles y accesibles */}
      <nav className={styles.contacto} aria-label="Contacto">
        <a href={`mailto:${contacto.email}`}>email</a>
        <a href={contacto.github.href} target="_blank" rel="noopener noreferrer">
          github<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
        <a href={contacto.linkedin.href} target="_blank" rel="noopener noreferrer">
          linkedin<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </nav>

      {/* El resto del HUD es decorativo: los lectores de pantalla lo saltan */}
      <div className={`${styles.esquina} ${styles.arribaIzq}`} aria-hidden="true">
        {LOG_ARRANQUE.map((linea, i) => (
          <p key={linea}>
            <span data-linea-log>{linea}</span>
            {i === LOG_ARRANQUE.length - 1 && <span className={styles.cursor}>_</span>}
          </p>
        ))}
        <p className={styles.seccion}>
          &gt; <Descifrado texto={seccion} duracion={0.25} />
          <span className={styles.cursor}>_</span>
        </p>
      </div>

      <div className={`${styles.esquina} ${styles.arribaDer}`} aria-hidden="true">
        <p>
          OD <Descifrado texto={formatearGraduacion(od)} />
          {"  "}OI <Descifrado texto={formatearGraduacion(oi)} />
        </p>
        <p className={styles.secundario}>AX 180° · DP 62mm</p>
        <p className={enfocado ? styles.verde : styles.rojo}>
          ● <Descifrado texto={enfocado ? "20/20 enfocado" : "desenfocado"} />
        </p>
      </div>

      <div className={`${styles.esquina} ${styles.abajoIzq}`} aria-hidden="true">
        <p>MÁLAGA · 36.72°N 4.42°W</p>
        <p className={styles.secundario}>
          GET /api/belen <span className={styles.verde}>200 OK</span>
        </p>
      </div>

      <div className={`${styles.esquina} ${styles.abajoDer}`} aria-hidden="true">
        <p>scroll ↓ para graduar</p>
        <p ref={coordenadas} className={`${styles.secundario} ${styles.coordenadas}`}>
          x 000 · y 000
        </p>
      </div>
    </header>
  );
}
