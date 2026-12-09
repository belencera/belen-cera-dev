import { iconoBC } from "./components/iconoBC";

// Icono al guardar la web en la pantalla de inicio del iPhone (iOS ya redondea las esquinas)
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return iconoBC(180, { redondeado: false });
}
