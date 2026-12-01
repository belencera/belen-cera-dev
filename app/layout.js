import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import ScrollSuave from "./components/motor/ScrollSuave";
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

export const metadata = {
  title: "Belén Cera · Full Stack Developer",
  description:
    "Portfolio de Belén Cera Blas, desarrolladora Full Stack en Málaga. Antes óptica-optometrista; ahora construyo webs, APIs y automatizaciones.",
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
