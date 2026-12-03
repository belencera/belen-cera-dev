import { stack } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import styles from "./Stack.module.css";

export default function Stack() {
  return (
    <section
      className={styles.stack}
      data-seccion="stack"
      data-graduacion="-0.50"
      aria-labelledby="stack-titulo"
    >
      <Enfoque desde={-0.75} hasta={-0.5}>
        <EtiquetaSeccion id="stack-titulo" numero="03" nombre="STACK" graduacion="−0.50" />

        <dl className={styles.carta}>
          {stack.map((fila) => (
            <div key={fila.area} className={styles.fila}>
              <dt className={styles.area}>{fila.area}</dt>
              <dd className={styles.tecnologias}>{fila.tecnologias.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Enfoque>
    </section>
  );
}
