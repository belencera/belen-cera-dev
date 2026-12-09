import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Fuentes para las imágenes generadas (Open Graph e iconos). next/og no puede usar
// las de next/font, así que se leen del disco. Con Cache Components, leer archivos
// cuenta como dato «sin caché» y volvería dinámicas las rutas: «use cache» hace que
// se lean una vez al compilar y que las imágenes queden estáticas.
async function leer(archivo) {
  "use cache";
  return new Uint8Array(await readFile(join(process.cwd(), "app/fonts", archivo)));
}

export const opticianSans = async () => ({
  name: "Optician Sans",
  data: await leer("OpticianSans.woff"),
  style: "normal",
  weight: 400,
});

export const jetbrainsMono = async () => ({
  name: "JetBrains Mono",
  data: await leer("JetBrainsMono-Regular.ttf"),
  style: "normal",
  weight: 400,
});
