"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "./gsap";

// Scroll suave con Lenis, sincronizado con ScrollTrigger.
// Con prefers-reduced-motion se queda el scroll nativo.
export default function ScrollSuave() {
  useEffect(() => {
    // Las fuentes cambian la altura del texto: recalcular los tramos cuando carguen
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (tiempo) => lenis.raf(tiempo * 1000); // GSAP da segundos; Lenis quiere ms
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
