import { experiencia, formacion } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import styles from "./Experiencia.module.css";

export default function Experiencia() {
  return (
    <section
      className={styles.experiencia}
      data-seccion="experiencia"
      aria-labelledby="experiencia-titulo"
    >
      <Enfoque desde={70} hasta={85}>
        <EtiquetaSeccion id="experiencia-titulo" numero="04" nombre="EXPERIENCIA" />

        {/* Historial de revisiones: una ficha por trabajo */}
        <ol className={styles.historial}>
          {experiencia.map((t) => (
            <li key={t.empresa} className={styles.ficha}>
              <p className={styles.fecha}>{t.fechas}</p>
              <div>
                <h3 className={styles.empresa}>{t.empresa}</h3>
                <p className={styles.meta}>
                  {t.rol} · {t.tipo} · {t.lugar}
                </p>
                <p className={styles.detalle}>{t.detalle}</p>
              </div>
            </li>
          ))}

          <li className={styles.ficha}>
            <p className={styles.fecha}>FORMACIÓN</p>
            <div>
              <h3 className="sr-only">Formación</h3>
              <ul className={styles.formacion}>
                {formacion.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </li>
        </ol>
      </Enfoque>
    </section>
  );
}
