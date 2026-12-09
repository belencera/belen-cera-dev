import Hud from "./components/hud/Hud";
import MyHistory from "./components/my-history/MyHistory";
import Proyectos from "./components/sections/Proyectos";
import Stack from "./components/sections/Stack";
import Experiencia from "./components/sections/Experiencia";
import Contacto from "./components/sections/Contacto";
import { contacto } from "./data/contenido";
import { URL_SITIO } from "./data/sitio";

// Datos estructurados (schema.org): le dicen a Google quién es la persona de la
// web y la relacionan con sus perfiles de GitHub y LinkedIn.
const persona = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Belén Cera Blas",
  jobTitle: "Desarrolladora Full Stack",
  url: URL_SITIO,
  address: { "@type": "PostalAddress", addressLocality: "Málaga" },
  sameAs: [contacto.github.href, contacto.linkedin.href],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON escrito por nosotras; se escapa «<» para que no pueda cerrar la etiqueta
        dangerouslySetInnerHTML={{ __html: JSON.stringify(persona).replace(/</g, "\\u003c") }}
      />
      <Hud />
      <main>
        <MyHistory />
        <Proyectos />
        <Stack />
        <Experiencia />
        <Contacto />
      </main>
    </>
  );
}
