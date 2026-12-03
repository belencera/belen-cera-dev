import CartaSnellen from "./CartaSnellen";
import styles from "./Portada.module.css";

export default function Portada() {
  return (
    <section
      className={styles.portada}
      data-seccion="listo"
      data-graduacion="-2.50"
      aria-labelledby="portada-titulo"
    >
      {/* Se enfoca sola al cargar, sin scroll. No cambia el contador: la portada es −2.50. */}
      <CartaSnellen />

      {/* Línea siempre nítida: en el oculista siempre hay una que sí lees */}
      <p className={styles.rol}>&gt; FULL_STACK_DEVELOPER</p>
    </section>
  );
}
