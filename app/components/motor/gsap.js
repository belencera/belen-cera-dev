// Punto único de entrada a GSAP: registra los plugins una sola vez.
// Importa siempre desde aquí, no directamente desde "gsap".
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, useGSAP);
}

// Juego de caracteres del descifrado (CLAUDE.md): mayúsculas, números y #<>/_
export const CARACTERES_DESCIFRADO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#<>/_";

export function prefiereMenosMovimiento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
