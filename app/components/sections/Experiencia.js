"use client";

import { useRef } from "react";
import { experiencia, formacion } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import { gsap, useGSAP, CARACTERES_DESCIFRADO } from "../motor/gsap";
import { crearSaltos, NIVEL_MAX } from "../motor/saltos";
import { registrarBloque, actualizarBloque, eliminarBloque } from "../motor/progreso";
import styles from "./Experiencia.module.css";

// Progreso del despliegue al empezar y al terminar la sección
const PROGRESO_PREVIO = 70;
const PROGRESO_FINAL = 85;

// Paradas: los tres trabajos y la formación
const PARADAS = experiencia.length + 1;

// Diagonal: las paradas van escalonadas en vertical (PASO_Y, en altos de pantalla),
// alternando izquierda y derecha, y suben con el scroll como el resto de la página.
// Cada una entra desde el lado contrario (ENTRADA, en anchos de pantalla) y se desliza
// hasta su sitio mientras se enfoca. Ya en su sitio no se mueve de lado: lo que se está
// leyendo nunca se desplaza. Sin pantalla fija (el texto quieto con el fondo moviéndose
// desorienta).
const PASO_Y = 0.48;
const ENTRADA = 0.25;

// Pantalla ancha y alta, sin movimiento reducido: diagonal. Si no, página normal.
const CAMARA =
  "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

// Parada i: a la izquierda las pares, a la derecha las impares
const lado = (i) => (i % 2 === 0 ? "izq" : "der");

export default function Experiencia() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      const paradas = gsap.utils.toArray("[data-parada]");
      const azar = gsap.utils.random(CARACTERES_DESCIFRADO.split(""), true);

      // Cada parada suma su parte del build: 70 → … → 85
      const paso = (PROGRESO_FINAL - PROGRESO_PREVIO) / PARADAS;
      const bloques = paradas.map(() => registrarBloque());

      const mm = gsap.matchMedia();
      mm.add(
        // matchMedia solo llama a la función si se cumple alguna condición:
        // «movimiento» y «reducido» juntas cubren todos los casos
        {
          camara: CAMARA,
          movimiento: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          // Al quedar nítida con el scroll, las líneas cortas de la parada se descifran
          const alCambiar = (i) => (nivel, animar) => {
            actualizarBloque(
              bloques[i],
              nivel === 0 ? null : PROGRESO_PREVIO + paso * i + (paso * nivel) / NIVEL_MAX,
            );
            if (nivel !== NIVEL_MAX || !animar || conditions.reducido) return;
            paradas[i].querySelectorAll("[data-corto]").forEach((el) => {
              const texto = el.dataset.texto;
              // ScrambleText solo cambia lo que difiere: se parte de caracteres al azar
              el.textContent = texto.replace(/[^ ·–]/g, azar);
              gsap.to(el, {
                duration: 0.4,
                scrambleText: { text: texto, chars: CARACTERES_DESCIFRADO, speed: 0.6 },
                overwrite: true,
              });
            });
          };
          const contenido = (i) => paradas[i].querySelector("[data-enfoque]");

          // Cada parada se enfoca según su posición, como el resto de la web
          const limpiezas = paradas.map((_, i) =>
            crearSaltos(contenido(i), { reducido: conditions.reducido, alCambiar: alCambiar(i) }),
          );
          if (!conditions.camara) return () => limpiezas.forEach((limpiar) => limpiar());

          // ---------- Diagonal: cada parada entra deslizándose desde el otro lado ----------
          // Mismo tramo que el enfoque (de asomar por abajo a nítida): llega a su sitio
          // justo cuando queda nítida. GSAP las deshace solo al salir de este matchMedia.
          paradas.forEach((parada) => {
            const desdeLaDerecha = parada.dataset.lado === "izq";
            gsap.fromTo(
              parada,
              { x: () => (desdeLaDerecha ? 1 : -1) * ENTRADA * window.innerWidth },
              {
                x: 0,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: contenido(paradas.indexOf(parada)),
                  start: "top bottom",
                  end: "top 75%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          });

          return () => limpiezas.forEach((limpiar) => limpiar());
        },
      );

      return () => {
        mm.revert();
        bloques.forEach(eliminarBloque);
      };
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      className={styles.experiencia}
      data-seccion="experiencia"
      aria-labelledby="experiencia-titulo"
    >
      {/* La etiqueta solo se enfoca: no cambia el progreso */}
      <Enfoque desde={PROGRESO_PREVIO} hasta={PROGRESO_PREVIO}>
        <EtiquetaSeccion id="experiencia-titulo" numero="04" nombre="EXPERIENCIA" />
      </Enfoque>

      <div className={styles.escena} style={{ "--paso-y": PASO_Y, "--paradas": PARADAS }}>
        <div className={styles.mapa}>
          <ol className={styles.trabajos}>
            {experiencia.map((t, i) => (
              <li
                key={t.empresa}
                className={styles.parada}
                data-parada
                data-lado={lado(i)}
                style={{ "--i": i }}
              >
                <div className={styles.trabajo} data-enfoque>
                  <p className={styles.periodo} data-corto data-texto={t.fechas}>
                    {t.fechas}
                  </p>
                  <h3 className={styles.empresa} data-corto data-texto={t.empresa}>
                    {t.empresa}
                  </h3>
                  <p
                    className={styles.meta}
                    data-corto
                    data-texto={`${t.rol} · ${t.tipo} · ${t.lugar}`}
                  >
                    {t.rol} · {t.tipo} · {t.lugar}
                  </p>
                  <ul className={styles.detalle}>
                    {t.detalle.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          {/* Última parada: la formación */}
          <div
            className={`${styles.parada} ${styles.paradaFormacion}`}
            data-parada
            data-lado={lado(experiencia.length)}
            style={{ "--i": experiencia.length }}
          >
            <div className={styles.formacion} data-enfoque>
              <h3 className={styles.ciclo} data-corto data-texto={formacion.ciclo}>
                {formacion.ciclo}
              </h3>
              <p className={styles.periodo}>
                {formacion.centro} · {formacion.periodo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
