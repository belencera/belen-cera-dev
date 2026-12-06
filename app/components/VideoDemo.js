"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./VideoDemo.module.css";

// 8,4 s → «00:08»
const formatear = (s) => {
  const total = Math.floor(Number.isFinite(s) ? s : 0);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

/**
 * Vídeo-demo de un proyecto con reproductor propio (estilo terminal).
 * - Arranca cuando su bloque termina de enfocarse (evento «enfoque» de Enfoque) y se pausa si se desenfoca.
 * - Si quien visita lo pausa, se respeta: no vuelve a arrancar solo al pasar otra vez por el proyecto.
 * - Con movimiento reducido no arranca solo: se ve el póster y los controles.
 */
export default function VideoDemo({ video, nombre, className }) {
  const ref = useRef(null);
  const pausadoPorUsuario = useRef(false);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [tiempo, setTiempo] = useState(0);
  const [duracion, setDuracion] = useState(0);

  // Arranque y pausa según el enfoque del bloque
  useEffect(() => {
    const el = ref.current;
    // Los metadatos pueden haber cargado antes de que React conecte los eventos
    if (el?.readyState >= 1) setDuracion(el.duration);
    const bloque = el?.closest("[data-enfoque]");
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !bloque || reducido) return;

    const aplicar = (nitido) => {
      if (nitido && !pausadoPorUsuario.current) el.play().catch(() => {}); // si el navegador lo bloquea, no pasa nada
      else if (!nitido) el.pause();
    };
    const alEnfocar = (e) => aplicar(e.detail.nitido);

    aplicar(bloque.dataset.enfoque === "nitido"); // por si ya estaba enfocado al montar
    bloque.addEventListener("enfoque", alEnfocar);
    return () => bloque.removeEventListener("enfoque", alEnfocar);
  }, []);

  // Barra de progreso fluida mientras se reproduce (timeupdate solo llega unas 4 veces por segundo)
  useEffect(() => {
    if (!reproduciendo) return;
    let id;
    const paso = () => {
      setTiempo(ref.current?.currentTime ?? 0);
      id = requestAnimationFrame(paso);
    };
    id = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(id);
  }, [reproduciendo]);

  const alternar = () => {
    const el = ref.current;
    if (el.paused) {
      pausadoPorUsuario.current = false;
      el.play().catch(() => {});
    } else {
      pausadoPorUsuario.current = true;
      el.pause();
    }
  };

  const buscar = (e) => {
    const el = ref.current;
    el.currentTime = Number(e.target.value);
    setTiempo(el.currentTime);
  };

  const progreso = duracion ? (tiempo / duracion) * 100 : 0;

  return (
    // data-pausado: en pausa los controles se quedan a la vista
    <div className={styles.reproductor} data-pausado={!reproduciendo}>
      <video
        ref={ref}
        className={`${className ?? ""} ${styles.video}`}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`Demo de ${nombre}: ${video.descripcion}`}
        onClick={alternar}
        onPlay={() => setReproduciendo(true)}
        onPause={() => setReproduciendo(false)}
        onDurationChange={(e) => setDuracion(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTiempo(e.currentTarget.currentTime)}
      >
        <source src={video.webm} type="video/webm" />
        <source src={video.mp4} type="video/mp4" />
      </video>

      <div className={styles.controles}>
        <button
          type="button"
          className={styles.boton}
          onClick={alternar}
          aria-label={`${reproduciendo ? "Pausar" : "Reproducir"} la demo de ${nombre}`}
        >
          [ {reproduciendo ? "pausa" : "play"} ]
        </button>

        <input
          type="range"
          className={styles.progreso}
          min={0}
          max={duracion || 0}
          step={0.1}
          value={tiempo}
          onChange={buscar}
          style={{ "--progreso": `${progreso}%` }}
          aria-label={`Posición en la demo de ${nombre}`}
          aria-valuetext={`${Math.floor(tiempo)} de ${Math.floor(duracion)} segundos`}
        />

        <span className={styles.tiempo} aria-hidden="true">
          {formatear(tiempo)} / {formatear(duracion)}
        </span>
      </div>
    </div>
  );
}
