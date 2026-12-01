// Almacén del contador de graduación (−2.50 → 0.00).
// Cada bloque <Enfoque> informa de su graduación actual (o null si está
// totalmente desenfocado). La global es la más cercana a 0, así que al
// subir y desenfocar un bloque, el contador vuelve atrás solo.
import { useSyncExternalStore } from "react";

export const GRADUACION_INICIAL = -2.5;

const porBloque = new Map(); // id → graduación actual (number | null)
const oyentes = new Set();
let actual = GRADUACION_INICIAL;
let siguienteId = 0;

function recalcular() {
  let max = GRADUACION_INICIAL;
  for (const valor of porBloque.values()) {
    if (valor !== null && valor > max) max = valor;
  }
  if (max !== actual) {
    actual = max;
    oyentes.forEach((oyente) => oyente());
  }
}

export function registrarBloque() {
  const id = siguienteId++;
  porBloque.set(id, null);
  return id;
}

export function actualizarBloque(id, valor) {
  porBloque.set(id, valor);
  recalcular();
}

export function eliminarBloque(id) {
  porBloque.delete(id);
  recalcular();
}

function suscribir(oyente) {
  oyentes.add(oyente);
  return () => oyentes.delete(oyente);
}

// Hook para leer la graduación desde cualquier componente
export function useGraduacion() {
  return useSyncExternalStore(
    suscribir,
    () => actual,
    () => GRADUACION_INICIAL, // valor en el servidor
  );
}

// −2.5 → "−2.50" (con el signo menos tipográfico, como en una receta)
export function formatearGraduacion(valor) {
  const texto = Math.abs(valor).toFixed(2);
  return valor < 0 ? `−${texto}` : texto;
}
