import Hud from "./components/hud/Hud";
import Escena from "./components/escena/Escena";
import Proyectos from "./components/sections/Proyectos";
import Stack from "./components/sections/Stack";
import Experiencia from "./components/sections/Experiencia";
import Contacto from "./components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Hud />
      <main>
        <Escena />
        <Proyectos />
        <Stack />
        <Experiencia />
        <Contacto />
      </main>
    </>
  );
}
