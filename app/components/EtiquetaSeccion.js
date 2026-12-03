import styles from "./EtiquetaSeccion.module.css";

// Etiqueta al inicio de cada sección: «02 · PROYECTOS»
export default function EtiquetaSeccion({ numero, nombre, id }) {
  return (
    <h2 className={styles.etiqueta} id={id}>
      {numero} · {nombre}
    </h2>
  );
}
