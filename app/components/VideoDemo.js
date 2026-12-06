"use client";

import { useEffect, useRef } from "react";

/**
 * Vídeo-demo de un proyecto. Arranca cuando su bloque termina de enfocarse
 * (evento «enfoque» de Enfoque) y se pausa si se vuelve a desenfocar.
 * Con movimiento reducido no arranca solo: se ve el póster con los controles.
 */
export default function VideoDemo({ video, nombre, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const bloque = el?.closest("[data-enfoque]");
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !bloque) return;
    if (reducido) {
      el.controls = true;
      return;
    }

    const aplicar = (nitido) => {
      // play() devuelve una promesa que falla si el navegador bloquea la reproducción: no pasa nada
      if (nitido) el.play().catch(() => {});
      else el.pause();
    };
    const alEnfocar = (e) => aplicar(e.detail.nitido);

    aplicar(bloque.dataset.enfoque === "nitido"); // por si ya estaba enfocado al montar
    bloque.addEventListener("enfoque", alEnfocar);
    return () => bloque.removeEventListener("enfoque", alEnfocar);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`Demo de ${nombre}: ${video.descripcion}`}
    >
      <source src={video.webm} type="video/webm" />
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}
