import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import ScrollSuave from "./components/motor/ScrollSuave";
import { URL_SITIO, TITULO, DESCRIPCION } from "./data/sitio";
import { contacto } from "./data/contenido";
import "./globals.css";

// Optician Sans: carta de Snellen y titulares. Licencia OFL 1.1 (app/fonts/OpticianSans-LICENSE.md).
// Solo tiene mayúsculas y le faltan Ñ, < > « » →; esos caracteres caen a la fuente de respaldo.
const opticianSans = localFont({
  src: "./fonts/OpticianSans.woff",
  variable: "--font-optician",
  display: "swap",
});

// JetBrains Mono: HUD, etiquetas, estados y todo lo «técnico».
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// IBM Plex Sans: párrafos largos.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// La imagen de Open Graph la añade Next solo, desde app/opengraph-image.js,
// y el icono, desde app/icon.js.
export const metadata = {
  metadataBase: new URL(URL_SITIO),
  title: TITULO,
  description: DESCRIPCION,
  authors: [{ name: "Belén Cera Blas", url: contacto.github.href }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Belén Cera",
    title: TITULO,
    description: DESCRIPCION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
  },
};

export const viewport = {
  themeColor: "#0e0f0e",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${opticianSans.variable} ${jetbrainsMono.variable} ${plexSans.variable}`}
    >
      <body>
        <ScrollSuave />
        {children}
      </body>
    </html>
  );
}
