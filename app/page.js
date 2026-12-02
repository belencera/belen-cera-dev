import Hud from "./components/hud/Hud";
import Portada from "./components/sections/Portada";
import Historia from "./components/sections/Historia";
import Proyectos from "./components/sections/Proyectos";
import Stack from "./components/sections/Stack";
import Experiencia from "./components/sections/Experiencia";
import Contacto from "./components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Hud />
      <main>
        <Portada />
        <Historia />
        <Proyectos />
        <Stack />
        <Experiencia />
        <Contacto />
      </main>
    </>
  );
}
