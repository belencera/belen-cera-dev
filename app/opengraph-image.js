import { ImageResponse } from "next/og";
import { opticianSans, jetbrainsMono } from "./components/fuentesImagen";

// Imagen de la tarjeta al compartir el enlace (LinkedIn, WhatsApp, Slack...):
// la carta de Snellen de la portada ya enfocada, con el HUD en las esquinas.
// Next la genera al compilar y añade las etiquetas og:image y twitter:image.

export const alt = "Carta de Snellen con el nombre Belén Cera y el rol Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Colores de globals.css (modo oscuro)
const BG = "#0e0f0e";
const GRID_LINE = "#1e1f1d";
const TEXT = "#f1efe8";
const MUTED = "#888780";
const GREEN = "#5dcaa5";

// El espaciado de la carta, como en Portada.module.css (letter-spacing 0.35em)
const fila = (tamano) => ({
  fontFamily: "Optician Sans",
  fontSize: tamano,
  letterSpacing: tamano * 0.35,
  marginRight: -tamano * 0.35,
  lineHeight: 1.15,
});

export default async function Image() {
  const fuentes = await Promise.all([opticianSans(), jetbrainsMono()]);

  const hud = { fontFamily: "JetBrains Mono", fontSize: 20, color: MUTED, position: "absolute" };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: BG,
          // Papel milimetrado: líneas de 1px cada 40px
          backgroundImage: `linear-gradient(${GRID_LINE} 1px, transparent 1px), linear-gradient(90deg, ${GRID_LINE} 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          color: TEXT,
        }}
      >
        <div style={{ ...hud, top: 40, left: 48, display: "flex", flexDirection: "column", gap: 6 }}>
          <span>{"> hola, mundo"}</span>
          <span>{"> cargando portfolio..."}</span>
          <span style={{ color: TEXT }}>{"> listo_"}</span>
        </div>
        <div style={{ ...hud, top: 40, right: 48 }}>● build 0%</div>
        <div style={{ ...hud, bottom: 40, left: 48 }}>MÁLAGA · 36.72°N 4.42°W</div>

        <div style={fila(168)}>BC</div>
        <div style={fila(92)}>BELÉN</div>
        <div style={fila(62)}>CERA</div>
        <div
          style={{
            marginTop: 36,
            fontFamily: "JetBrains Mono",
            fontSize: 30,
            letterSpacing: 1.8,
            color: GREEN,
          }}
        >
          {"> FULL_STACK_DEVELOPER"}
        </div>
      </div>
    ),
    { ...size, fonts: fuentes },
  );
}
