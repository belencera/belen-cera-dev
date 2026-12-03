// Tiempos del arranque al cargar la web (segundos).
// Los comparten el log del HUD y la carta de la portada para ir sincronizados:
// cada línea del log que termina = un salto de enfoque de la carta.

export const LOG_ARRANQUE = ["> init optometry.sys", "> calibrando foróptero...", "> listo"];

export const RETARDO_ARRANQUE = 0.3;
export const DURACION_LINEA = 0.6;

// Momento en que termina la línea i del log
export const finDeLinea = (i) => RETARDO_ARRANQUE + DURACION_LINEA * (i + 1);
