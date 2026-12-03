"use client";

import { useRef } from "react";
import { experiencia, formacion } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import { gsap, ScrollTrigger, useGSAP, CARACTERES_DESCIFRADO } from "../motor/gsap";
import { crearSaltos, NIVEL_MAX } from "../motor/saltos";
import { registrarBloque, actualizarBloque, eliminarBloque } from "../motor/progreso";
import styles from "./Experiencia.module.css";

// Progreso del despliegue al empezar y al terminar la sección
const PROGRESO_PREVIO = 70;
const PROGRESO_FINAL = 85;

// Paradas: los tres trabajos y la formación
const PARADAS = experiencia.length + 1;

// Distancia entre paradas: en horizontal, en anchos de pantalla (0.25 = 25 %), y en
// vertical, en altos de pantalla. Menos de una pantalla: la siguiente parada asoma
// por abajo y la anterior se va por arriba, para que todo se sienta conectado.
const ZIGZAG = 0.25;
const PASO_Y = 0.45;

// Scroll de la cámara, en altos de pantalla: quieta en cada parada y viaje entre paradas
const PARADA = 0.25;
const VIAJE = 0.6;
const PARADA_FINAL = 0.2;
// Momento (en pantallas de scroll) en que empieza el viaje hacia la parada i (i ≥ 1)
const inicioViaje = (i) => PARADA + (i - 1) * (VIAJE + PARADA);
const DURACION = inicioViaje(PARADAS) - PARADA + PARADA_FINAL;

// Pantalla ancha y alta, sin movimiento reducido: cámara. Si no, página normal.
const CAMARA =
  "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

// Parada i: a la izquierda las pares, a la derecha las impares
const lado = (i) => (i % 2 === 0 ? "izq" : "der");

export default function Experiencia() {
  const raiz = useRef(null);
  const escena = useRef(null);
  const mapa = useRef(null);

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

          // ---------- Página normal: cada parada se enfoca según su posición ----------
          if (!conditions.camara) {
            const limpiezas = paradas.map((_, i) =>
              crearSaltos(contenido(i), { reducido: conditions.reducido, alCambiar: alCambiar(i) }),
            );
            return () => limpiezas.forEach((limpiar) => limpiar());
          }

          // ---------- Cámara en diagonal ----------
          const camara = gsap.timeline({
            defaults: { ease: "power2.inOut", duration: VIAJE },
            scrollTrigger: {
              trigger: escena.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          for (let i = 1; i < PARADAS; i++) {
            camara.to(
              mapa.current,
              {
                x: () => -(i % 2) * ZIGZAG * window.innerWidth,
                y: () => -i * PASO_Y * window.innerHeight,
              },
              inicioViaje(i),
            );
          }
          camara.set({}, {}, DURACION); // la última parada también tiene su scroll

          // Scroll de la página (px) en un momento de la cámara
          const scrollEn = (t) => () => camara.scrollTrigger.start + t * window.innerHeight;

          // La primera parada se enfoca mientras la escena entra; las demás, mientras
          // la cámara viaja hacia ellas
          const limpiezas = paradas.map((_, i) =>
            crearSaltos(contenido(i), {
              reducido: false,
              alCambiar: alCambiar(i),
              tramo:
                i === 0
                  ? { trigger: escena.current, start: "top bottom", end: "top 25%" }
                  : {
                      trigger: escena.current,
                      start: scrollEn(inicioViaje(i)),
                      end: scrollEn(inicioViaje(i) + VIAJE),
                    },
            }),
          );

          ScrollTrigger.refresh();

          return () => {
            limpiezas.forEach((limpiar) => limpiar());
            gsap.set(mapa.current, { clearProps: "transform" });
          };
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
      <div
        ref={escena}
        className={styles.escena}
        style={{
          "--duracion": DURACION,
          "--zigzag": ZIGZAG,
          "--paso-y": PASO_Y,
          "--paradas": PARADAS,
        }}
      >
        <div className={styles.escenario}>
          {/* La etiqueta solo se enfoca: no cambia el progreso. Con la cámara, se queda
              fija arriba mientras las paradas pasan por debajo */}
          <Enfoque desde={PROGRESO_PREVIO} hasta={PROGRESO_PREVIO} className={styles.cabecera}>
            <EtiquetaSeccion id="experiencia-titulo" numero="04" nombre="EXPERIENCIA" />
          </Enfoque>

          <div ref={mapa} className={styles.mapa}>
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
                    <p className={styles.detalle}>{t.detalle}</p>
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
      </div>
    </section>
  );
}
