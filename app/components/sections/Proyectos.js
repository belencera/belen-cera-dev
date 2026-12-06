import { proyectos, contacto } from "@/app/data/contenido";
import EtiquetaSeccion from "../EtiquetaSeccion";
import Enfoque from "../motor/Enfoque";
import VideoDemo from "../VideoDemo";
import styles from "./Proyectos.module.css";

// Cada proyecto parte del progreso del anterior (el primero, del de la historia)
const PROGRESO_PREVIO = 20;

// Ramas de git: una línea (el tronco) recorre la sección; de cada «¿y si?»
// sale una rama que termina en un proyecto. Esta es la versión vertical,
// la base para móvil y movimiento reducido. La cámara en diagonal va encima.
export default function Proyectos() {
  const ultimo = proyectos[proyectos.length - 1].progreso;

  return (
    <section className={styles.proyectos} aria-labelledby="proyectos-titulo">
      {/* El título solo se enfoca: no cambia el progreso */}
      <div data-seccion="proyectos">
        <Enfoque desde={PROGRESO_PREVIO} hasta={PROGRESO_PREVIO}>
          <EtiquetaSeccion id="proyectos-titulo" numero="02" nombre="PROYECTOS" />
          <p className={styles.titulo}>Todo empieza con un &quot;¿y si?&quot;</p>
        </Enfoque>
      </div>

      <div className={styles.tronco}>
        {proyectos.map((p, i) => (
          <article
            key={p.id}
            className={styles.proyecto}
            data-seccion={`proyectos/${p.id}`}
            aria-labelledby={`${p.id}-nombre`}
          >
            <Enfoque
              desde={i === 0 ? PROGRESO_PREVIO : proyectos[i - 1].progreso}
              hasta={p.progreso}
            >
              {/* El commit del que sale la rama */}
              <p className={styles.ysi}>
                <span className={styles.nodo} aria-hidden="true" />
                {p.ysi}
              </p>

              <div className={styles.rama}>
                <div className={styles.demo}>
                  <div className={styles.ventana}>
                    <h3 id={`${p.id}-nombre`} className={styles.barra}>
                      {p.nombre}
                    </h3>
                    {p.video ? (
                      <VideoDemo video={p.video} nombre={p.nombre} className={styles.video} />
                    ) : (
                      // Hueco mientras el proyecto no tiene vídeo
                      <div
                        className={styles.hueco}
                        role="img"
                        aria-label={`Demo de ${p.nombre} (próximamente)`}
                      >
                        <span aria-hidden="true">vídeo pendiente</span>
                      </div>
                    )}
                  </div>

                  <ol className={styles.pasos} aria-label={`Cómo funciona ${p.nombre} por dentro`}>
                    {p.porDentro.map((paso) => (
                      <li key={paso}>{paso}</li>
                    ))}
                  </ol>
                </div>

                <div className={styles.info}>
                  <p className={styles.titular}>{p.titular}</p>
                  <p className={styles.texto}>{p.texto}</p>

                  <ul className={styles.estado} aria-label="Estado">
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
                            {e.texto} ↗
                            <span className="sr-only"> de {p.nombre} (se abre en otra pestaña)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.nota}>{p.notaEnlace}</p>
                  )}
                </div>
              </div>
            </Enfoque>
          </article>
        ))}

        {/* Último nodo: el resto de proyectos, en GitHub. No cambia el progreso */}
        <Enfoque desde={ultimo} hasta={ultimo} className={styles.final}>
          <span className={styles.nodo} aria-hidden="true" />
          <a
            className={styles.verMas}
            href={contacto.github.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            ver más...
            <span className={styles.cursor} aria-hidden="true">
              _
            </span>
            <span className="sr-only"> proyectos en GitHub (se abre en otra pestaña)</span>
          </a>
          <span className={styles.destino} aria-hidden="true">
            {contacto.github.texto} ↗
          </span>
        </Enfoque>
      </div>
    </section>
  );
}
