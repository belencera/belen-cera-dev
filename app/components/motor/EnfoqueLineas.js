"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, CARACTERES_DESCIFRADO } from "./gsap";
import { crearSaltos, NIVEL_MAX } from "./saltos";
import { registrarBloque, actualizarBloque, eliminarBloque } from "./graduacion";

// El contador baja en 10 pasos a lo largo de la sección (no en cada línea,
// para que el HUD no esté descifrándose todo el rato)
const PASOS_CONTADOR = 10;

/**
 * Como <Enfoque>, pero cada línea de texto se enfoca por su cuenta.
 * - Los <p> se dividen en las líneas que se ven en pantalla.
 * - [data-entero] se enfoca de una pieza, sin dividir.
 * - [data-descifrar] (dentro de un data-entero) se descifra en cada salto.
 * El contador llega a «hasta» cuando se enfoca la última línea.
 */
export default function EnfoqueLineas({ desde, hasta, className, children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const id = registrarBloque();
      const mm = gsap.matchMedia();

      mm.add(
        {
          movimiento: "(prefers-reduced-motion: no-preference)",
          reducido: "(prefers-reduced-motion: reduce)",
        },
        (contexto) => {
          const { reducido } = contexto.conditions;
          const enteros = [...ref.current.querySelectorAll("[data-entero]")];
          const parrafos = [...ref.current.querySelectorAll("p:not([data-entero])")];
          let limpiezas = [];

          const desmontar = () => {
            limpiezas.forEach((limpiar) => limpiar());
            limpiezas = [];
          };

          const montar = (lineas) => {
            desmontar();
            const piezas = [...enteros, ...lineas];
            const niveles = piezas.map(() => 0);

            const informar = () => {
              const suma = niveles.reduce((a, b) => a + b, 0);
              const avance = suma / (piezas.length * NIVEL_MAX);
              const paso = Math.floor(avance * PASOS_CONTADOR) / PASOS_CONTADOR;
              actualizarBloque(id, suma === 0 ? null : desde + (hasta - desde) * paso);
            };

            limpiezas = piezas.map((pieza, i) => {
              const cifrado = pieza.querySelector("[data-descifrar]");
              const limpiar = crearSaltos(pieza, {
                reducido,
                alCambiar: (nivel, animar) => {
                  niveles[i] = nivel;
                  informar();
                  if (cifrado && animar && !reducido) descifrar(cifrado);
                },
              });
              return limpiar;
            });
          };

          if (reducido) {
            montar(parrafos);
            return desmontar;
          }

          // autoSplit vuelve a dividir al cargar las fuentes o cambiar el ancho
          const split = SplitText.create(parrafos, {
            type: "lines",
            tag: "span",
            aria: "none", // solo se divide en líneas: el texto se sigue leyendo bien
            autoSplit: true,
            onSplit: (self) => montar(self.lines),
          });

          return () => {
            desmontar();
            split.revert();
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
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

// El texto final se lee del atributo: el contenido puede estar a medio descifrar
function descifrar(el) {
  gsap.to(el, {
    duration: 0.5,
    scrambleText: { text: el.dataset.descifrar, chars: CARACTERES_DESCIFRADO, speed: 0.6 },
    overwrite: true,
  });
}
