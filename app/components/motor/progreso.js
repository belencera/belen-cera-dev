// Almacén del progreso del despliegue (0 → 100 %).
// Cada bloque <Enfoque> informa de su progreso actual (o null si está
// totalmente desenfocado). El global es el más alto, así que al
// subir y desenfocar un bloque, el contador vuelve atrás solo.
import { useSyncExternalStore } from "react";

const PROGRESO_INICIAL = 0;

const porBloque = new Map(); // id → progreso actual (number | null)
const oyentes = new Set();
let actual = PROGRESO_INICIAL;
let siguienteId = 0;

function recalcular() {
  let max = PROGRESO_INICIAL;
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

// Hook para leer el progreso desde cualquier componente
export function useProgreso() {
  return useSyncExternalStore(
    suscribir,
    () => actual,
    () => PROGRESO_INICIAL, // valor en el servidor
  );
}
