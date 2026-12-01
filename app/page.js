import Portada from "./components/sections/Portada";
import Historia from "./components/sections/Historia";
import Proyectos from "./components/sections/Proyectos";
import Stack from "./components/sections/Stack";
import Experiencia from "./components/sections/Experiencia";
import Contacto from "./components/sections/Contacto";
import IndicadorProvisional from "./components/motor/IndicadorProvisional";

export default function Home() {
  return (
    <main>
      <IndicadorProvisional />
      <Portada />
      <Historia />
      <Proyectos />
      <Stack />
      <Experiencia />
      <Contacto />
    </main>
  );
}
