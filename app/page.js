import Hud from "./components/hud/Hud";
import MyHistory from "./components/my-history/MyHistory";
import Proyectos from "./components/sections/Proyectos";
import Stack from "./components/sections/Stack";
import Experiencia from "./components/sections/Experiencia";
import Contacto from "./components/sections/Contacto";

export default function Home() {
  return (
    <>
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
