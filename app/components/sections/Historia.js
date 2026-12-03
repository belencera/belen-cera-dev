import EtiquetaSeccion from "../EtiquetaSeccion";
import EnfoqueLineas from "../motor/EnfoqueLineas";
import styles from "./Historia.module.css";

export default function Historia() {
  return (
    <section
      className={styles.historia}
      data-seccion="historia"
      data-graduacion="-2.00"
      aria-labelledby="historia-titulo"
    >
      <EnfoqueLineas desde={-2.5} hasta={-2}>
        <div data-entero>
          <EtiquetaSeccion id="historia-titulo" numero="01" nombre="HISTORIA" graduacion="−2.00" />
        </div>

        {/* EnfoqueLineas divide cada <p> en sus líneas y las enfoca por separado */}
        <div className={styles.texto}>
          <p className={styles.destacada}>
            Antes de buscar bugs en el código, los buscaba en la visión de mis pacientes.
          </p>
          <p>
            Grado en Óptica y Optometría. Máster en Terapia Visual. Cinco años en consulta: dos en
            una óptica y tres en un centro de terapia visual.
          </p>
          <p>
            Me gustaba lo que hacía. Pero había algo que no encajaba: mi sitio estaba en otro lado.
          </p>
          <p>La tecnología llevaba toda la vida llamándome. Un día decidí escucharla.</p>
          {/* La pausa: va de una pieza y se descifra. Los lectores de pantalla leen el texto fijo. */}
          <p className={styles.pausa} data-entero>
            <span className="sr-only">Cambié de lente.</span>
            <span aria-hidden="true" data-descifrar="Cambié de lente.">
              Cambié de lente.
            </span>
          </p>
          <p>
            Empecé de cero con el Grado Superior en Desarrollo de Aplicaciones Web, pero sabía que
            el título no bastaba. Así que no esperé a terminar: mientras estudiaba, ya construía
            webs y automatizaciones para empresas reales.
          </p>
          <p>
            Hoy desarrollo de principio a fin: frontend, backend, APIs, datos y automatización. Y no
            sé estar sin aprender algo nuevo cada día.
          </p>
          <p className={styles.destacada}>Y ahora, por fin, lo veo claro.</p>
        </div>
      </EnfoqueLineas>
    </section>
  );
}
