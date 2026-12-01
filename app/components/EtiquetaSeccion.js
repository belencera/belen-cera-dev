import styles from "./EtiquetaSeccion.module.css";

// Lectura tipo instrumento al inicio de cada sección: «01 · HISTORIA ········ −2.00»
export default function EtiquetaSeccion({ numero, nombre, graduacion, id }) {
  return (
    <h2 className={styles.etiqueta} id={id}>
      <span>
        {numero} · {nombre}
      </span>
      <span className={styles.graduacion} aria-hidden="true">
        {graduacion}
      </span>
    </h2>
  );
}
