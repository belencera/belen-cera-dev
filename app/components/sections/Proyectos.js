import { proyectos } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import styles from "./Proyectos.module.css";

// "−1.50" → -1.5
const aNumero = (graduacion) => Number(graduacion.replace("−", "-"));

// La graduación con la que llega cada proyecto es la del anterior (el primero, desde Historia)
const GRADUACION_PREVIA = -2;

export default function Proyectos() {
  return (
    <section className={styles.proyectos} aria-labelledby="proyectos-titulo">
      {/* El título solo se enfoca: no cambia la graduación */}
      <div data-seccion="proyectos">
        <Enfoque desde={GRADUACION_PREVIA} hasta={GRADUACION_PREVIA}>
          <EtiquetaSeccion id="proyectos-titulo" numero="02" nombre="PROYECTOS" graduacion="−1.50" />
          <p className={styles.titulo}>Todo empieza con un &quot;¿y si?&quot;</p>
        </Enfoque>
      </div>

      {proyectos.map((p, i) => (
        <article
          key={p.id}
          className={styles.proyecto}
          data-seccion={`proyectos/${p.id}`}
          data-graduacion={p.graduacion.replace("−", "-")}
          aria-labelledby={`${p.id}-nombre`}
        >
          <Enfoque
            desde={i === 0 ? GRADUACION_PREVIA : aNumero(proyectos[i - 1].graduacion)}
            hasta={aNumero(p.graduacion)}
          >
            <header className={styles.cabecera}>
              <h3 id={`${p.id}-nombre`} className={styles.nombre}>
                <span aria-hidden="true">{p.numero}</span> {p.nombre}
              </h3>
              <span className={styles.graduacion} aria-hidden="true">
                {p.graduacion}
              </span>
            </header>

            <div className={styles.cuerpo}>
              <div className={styles.info}>
                <p className={styles.ysi}>{p.ysi}</p>
                <p className={styles.titular}>{p.titular}</p>
                <p className={styles.texto}>{p.texto}</p>

                <ul className={styles.hud} aria-label="Estado">
                  {p.hud.map((linea) => (
                    <li key={linea}>{linea}</li>
                  ))}
                </ul>

                <p className={styles.stack}>
                  <span className="sr-only">Stack: </span>
                  {p.stack.join(" · ")}
                </p>

                {p.enlaces.length > 0 ? (
                  <ul className={styles.enlaces}>
                    {p.enlaces.map((e) => (
                      <li key={e.href}>
                        <a href={e.href} target="_blank" rel="noopener noreferrer">
                          {e.texto} ↗<span className="sr-only"> (se abre en otra pestaña)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.nota}>{p.notaEnlace}</p>
                )}
              </div>

              <div className={styles.lenteZona}>
                {/* Hueco para el vídeo-demo (pieza 4.4) */}
                <div
                  className={styles.lente}
                  role="img"
                  aria-label={`Demo de ${p.nombre} (próximamente)`}
                >
                  <span>vídeo pendiente</span>
                </div>

                <p className={styles.pregunta}>¿Mejor con la 1… o con la 2?</p>
                <dl className={styles.opciones}>
                  <div>
                    <dt>Lente 1</dt>
                    <dd>Ver cómo funciona</dd>
                  </div>
                  <div>
                    <dt>Lente 2</dt>
                    <dd>Ver por dentro</dd>
                  </div>
                </dl>

                <ol className={styles.porDentro} aria-label={`Arquitectura de ${p.nombre}`}>
                  {p.porDentro.map((paso) => (
                    <li key={paso}>{paso}</li>
                  ))}
                </ol>
              </div>
            </div>
          </Enfoque>
        </article>
      ))}
    </section>
  );
}
