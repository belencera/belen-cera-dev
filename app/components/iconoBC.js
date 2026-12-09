import { ImageResponse } from "next/og";
import { opticianSans } from "./fuentesImagen";

// Icono de la web: «BC» en Optician Sans sobre el fondo oscuro, con una barra
// verde debajo (el cursor de terminal). Lo usan app/icon.js y app/apple-icon.js.
export async function iconoBC(lado, { redondeado }) {
  const fuente = await opticianSans();
  const u = lado / 32; // unidad: todo se dibuja para 32 px y se escala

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
          backgroundColor: "#0e0f0e",
          borderRadius: redondeado ? 6 * u : 0,
          color: "#f1efe8",
          fontFamily: "Optician Sans",
        }}
      >
        <div style={{ fontSize: 17 * u, letterSpacing: 1 * u, marginRight: -1 * u, lineHeight: 1 }}>
          BC
        </div>
        <div style={{ width: 18 * u, height: 2.5 * u, marginTop: 3 * u, backgroundColor: "#5dcaa5" }} />
      </div>
    ),
    {
      width: lado,
      height: lado,
      fonts: [fuente],
    },
  );
}
