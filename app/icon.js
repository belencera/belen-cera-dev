import { iconoBC } from "./components/iconoBC";

// Favicon de la pestaña
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return iconoBC(32, { redondeado: true });
}
