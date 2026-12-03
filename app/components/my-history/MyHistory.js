"use client";

import { useRef, useState } from "react";
import CartaSnellen from "../sections/CartaSnellen";
import { gsap, ScrollTrigger, useGSAP } from "../motor/gsap";
import { registrarBloque, actualizarBloque, eliminarBloque } from "../motor/progreso";
import { HISTORIA, PASO_CAMBIO, FONDO_OPTICA, FONDO_CODIGO } from "./textos";
import portada from "../sections/Portada.module.css";
import styles from "./MyHistory.module.css";

const PASOS = HISTORIA.length; // paso 0 = portada; 1…PASOS = frases

// Los tramos de la línea de abajo, en orden, con la frase a la que pertenecen
const HITOS = HISTORIA.flatMap(({ hitos }, i) =>
  hitos.map((nombre, k) => ({ nombre, paso: i + 1, orden: k, total: hitos.length })),
);

// Scroll por frase, en altos de pantalla (0.45 = 45 %). Más bajo, cambian antes.
const TRAMO = 0.45;

// La línea vertical arranca al entrar la frase de PASO_CAMBIO y acaba con la historia,
// a la vez que la línea de abajo
const INICIO_CRUCE = PASO_CAMBIO - 0.5;

// Parte del despliegue (en %) que se completa durante la historia
const PROGRESO_HISTORIA = 20;

// Pantalla ancha y sin movimiento reducido: escena fija. Si no, página vertical normal.
const ESCENA_FIJA = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
const PAGINA_VERTICAL = "(max-width: 899.98px) and (prefers-reduced-motion: no-preference)";

const dosCifras = (n) => String(n).padStart(2, "0");

export default function MyHistory() {
  const recorrido = useRef(null);
  const capaPortada = useRef(null);
  const capaHistoria = useRef(null);
  const [paso, setPaso] = useState(0);

  useGSAP(
    () => {
      const id = registrarBloque();
      const mm = gsap.matchMedia();

      // 0 = todo óptica, 1 = todo código. Al terminar la historia se queda en 1
      // y el código sigue de fondo en el resto de la página
      const moverLinea = (corte) =>
        recorrido.current.style.setProperty("--corte", `${(corte * 100).toFixed(2)}%`);

      mm.add(ESCENA_FIJA, () => {
        const rellenos = gsap.utils.toArray("[data-relleno]");
        let actual = 0;

        const aplicar = (self) => {
          const alto = window.innerHeight;
          const scroll = self.scroll() - self.start;

          // Primera pantalla: scroll normal. La portada sube y la historia entra desde abajo.
          const entrada = gsap.utils.clamp(0, 1, scroll / alto);
          capaPortada.current.style.transform = `translateY(${-entrada * 100}%)`;
          capaHistoria.current.style.transform = `translateY(${(1 - entrada) * 100}%)`;

          // Después, la escena queda fija y cada tramo trae una frase. 0 → PASOS, continuo
          const avance = entrada + Math.max(0, scroll - alto) / (alto * TRAMO);

          // Línea vertical
          const corte = gsap.utils.clamp(0, 1, (avance - INICIO_CRUCE) / (PASOS - INICIO_CRUCE));
          moverLinea(corte);

          // Línea de abajo: cada tramo se llena mientras su frase está en pantalla
          rellenos.forEach((el, n) => {
            const { paso: suPaso, orden, total } = HITOS[n];
            // La última frase solo tiene medio tramo de scroll
            const largo = suPaso === PASOS ? 0.5 : 1;
            const frase = (avance - suPaso + 0.5) / largo; // 0 → 1 mientras dura la frase
            const lleno = gsap.utils.clamp(0, 1, frase * total - orden);
            el.style.transform = `scaleX(${lleno.toFixed(3)})`;
          });

          const nuevo = Math.min(PASOS, Math.round(avance));
          if (nuevo === actual) return;
          actual = nuevo;
          setPaso(nuevo);
          actualizarBloque(id, Math.round((nuevo / PASOS) * PROGRESO_HISTORIA));
        };

        ScrollTrigger.create({
          trigger: recorrido.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: aplicar,
          onRefresh: aplicar,
        });

        return () => {
          capaPortada.current?.style.removeProperty("transform");
          capaHistoria.current?.style.removeProperty("transform");
          setPaso(0);
          actualizarBloque(id, null);
        };
      });

      // En vertical, la línea cruza durante la segunda mitad de la historia
      mm.add(PAGINA_VERTICAL, () => {
        const aplicar = (self) => {
          moverLinea(gsap.utils.clamp(0, 1, (self.progress - 0.6) / 0.4));
          // De 5 en 5, para que el HUD no esté cambiando todo el rato
          actualizarBloque(id, Math.floor(self.progress * 4) * (PROGRESO_HISTORIA / 4));
        };
        ScrollTrigger.create({
          trigger: recorrido.current,
          start: "top top",
          end: "bottom center",
          onUpdate: aplicar,
          onRefresh: aplicar,
        });

        return () => actualizarBloque(id, null);
      });

      return () => {
        mm.revert();
        eliminarBloque(id);
      };
    },
    { scope: recorrido },
  );

  // La primera frase ya está en su sitio mientras la historia entra
  const visible = Math.max(1, paso);
  const siguiente = HISTORIA[visible];

  return (
    <div ref={recorrido} className={styles.recorrido} style={{ "--pasos": PASOS, "--hitos": HITOS.length, "--tramo": `${TRAMO * 100}vh` }}>
      {/* Marcas para que el HUD sepa en qué sección está */}
      <div className={styles.marcaPortada} data-seccion="listo" aria-hidden="true" />
      <div className={styles.marcaHistoria} data-seccion="historia" aria-hidden="true" />

      {/* Fondo de toda la web, fijo detrás del contenido (por eso va fuera del escenario).
          A la izquierda de la línea, código; a la derecha, optotipos */}
      <div className={styles.mundo} aria-hidden="true">
        <div className={styles.mitadOptica}>
          <div className={styles.letras}>
            {FONDO_OPTICA.map((f) => (
              <p key={f.alto} style={{ fontSize: `${f.alto}vh` }}>
                {f.texto}
              </p>
            ))}
          </div>
        </div>
        <div className={styles.mitadCodigo}>
          <div className={`${styles.letras} ${styles.letrasCodigo}`}>
            {FONDO_CODIGO.map((f) => (
              <p key={f.alto} style={{ fontSize: `${f.alto * 0.8}vh` }}>
                {f.texto}
              </p>
            ))}
          </div>
        </div>
        <div className={styles.linea} />
      </div>

      <div className={styles.escenario} data-paso={paso}>
        {/* La portada de siempre, sobre el fondo de letras */}
        <div ref={capaPortada} className={styles.portada}>
          <section className={portada.portada} aria-labelledby="portada-titulo">
            <CartaSnellen />
            <p className={portada.rol}>&gt; FULL_STACK_DEVELOPER</p>
          </section>
        </div>

        <section ref={capaHistoria} className={styles.historia} aria-labelledby="historia-titulo">
          <h2 id="historia-titulo" className="sr-only">
            Historia
          </h2>

          <p className={styles.contador} aria-hidden="true">
            <span>{dosCifras(visible)}</span> / {dosCifras(PASOS)}
          </p>

          {HISTORIA.map(({ frase, destacada }, i) => (
            <p
              key={frase}
              className={styles.frase}
              data-activa={visible === i + 1 || undefined}
              data-destacada={destacada || undefined}
            >
              {frase}
            </p>
          ))}

          {/* Lo que viene después, asomando: la historia sigue */}
          {siguiente && (
            <p key={siguiente.frase} className={styles.siguiente} aria-hidden="true">
              {siguiente.frase}
            </p>
          )}

          <div className={styles.hitos} aria-hidden="true">
            {HITOS.map((hito) => (
              <div
                key={hito.nombre}
                className={styles.hito}
                data-tech={hito.paso >= PASO_CAMBIO || undefined}
                data-estado={
                  paso === hito.paso ? "actual" : paso > hito.paso ? "hecho" : "pendiente"
                }
              >
                <span className={styles.riel}>
                  <span className={styles.relleno} data-relleno />
                </span>
                <span className={styles.nombreHito}>{hito.nombre}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
