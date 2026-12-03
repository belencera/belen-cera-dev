import { contacto } from "@/app/data/contenido";
import Enfoque from "../motor/Enfoque";
import styles from "./Contacto.module.css";

export default function Contacto() {
  return (
    <section
      className={styles.contacto}
      data-seccion="contacto"
      aria-labelledby="contacto-titulo"
    >
      <Enfoque desde={85} hasta={100} className={styles.contenido}>
        <p className={styles.estado}>● 200 OK</p>
        <p className={styles.completada}>DEPLOY COMPLETADO</p>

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
