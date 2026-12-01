"use client";

// PROVISIONAL (pieza 4.1): muestra la graduación para comprobar el motor.
// Se sustituye por el HUD en la pieza 4.2.
import { useGraduacion, formatearGraduacion } from "./graduacion";

export default function IndicadorProvisional() {
  const graduacion = useGraduacion();
  const enfocado = graduacion === 0;

  return (
    <p
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 10,
        fontFamily: "var(--ff-mono)",
        fontSize: 12,
        color: enfocado ? "var(--green)" : "var(--red)",
      }}
    >
      OD {formatearGraduacion(graduacion)}
    </p>
  );
}
