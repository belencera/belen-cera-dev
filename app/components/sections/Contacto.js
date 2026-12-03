import { contacto } from "@/app/data/contenido";
import Enfoque from "../motor/Enfoque";
import styles from "./Contacto.module.css";

export default function Contacto() {
  return (
    <section
      className={styles.contacto}
      data-seccion="contacto"
      data-graduacion="0.00"
      aria-labelledby="contacto-titulo"
    >
      <Enfoque desde={-0.25} hasta={0} className={styles.contenido}>
        <p className={styles.estado}>● 20/20 enfocado</p>
        <p className={styles.completada}>GRADUACIÓN COMPLETADA</p>

        <h2 id="contacto-titulo" className={styles.titular}>
          ¿Hablamos?
        </h2>

        <ul className={styles.enlaces}>
          <li>
            <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
          </li>
          <li>
            <a href={contacto.github.href} target="_blank" rel="noopener noreferrer">
              {contacto.github.texto}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </li>
          <li>
            <a href={contacto.linkedin.href} target="_blank" rel="noopener noreferrer">
              {contacto.linkedin.texto}
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </li>
        </ul>
      </Enfoque>
    </section>
  );
}
