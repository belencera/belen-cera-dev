import styles from "./Portada.module.css";

export default function Portada() {
  return (
    <section className={styles.portada} data-graduacion="-2.50" aria-labelledby="portada-titulo">
      <h1 id="portada-titulo" className={styles.carta}>
        {/* Los lectores de pantalla leen el nombre de corrido; la carta es solo visual */}
        <span className="sr-only">Belén Cera</span>
        <span className={styles.fila1} aria-hidden="true">
          B
        </span>
        <span className={styles.fila2} aria-hidden="true">
          ELÉN
        </span>
        <span className={styles.fila3} aria-hidden="true">
          CERA
        </span>
      </h1>

      {/* Línea siempre nítida: en el oculista siempre hay una que sí lees */}
      <p className={styles.rol}>&gt; FULL_STACK_DEVELOPER</p>

      <p className={styles.indicacion}>scroll ↓ para graduar</p>
    </section>
  );
}
