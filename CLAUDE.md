# Portfolio de Belén Cera 

Web personal de presentación de **Belén Cera Blas**, desarrolladora Full Stack en Málaga.
Público principal: reclutadores y equipos técnicos. También cualquier persona que llegue desde GitHub o LinkedIn.

Este archivo es la fuente de verdad del proyecto. Léelo entero antes de proponer o escribir código.

---

## Cómo trabajamos (importante)

- **Paso a paso.** Nunca generes la web entera de golpe. Una pieza cada vez, y espera mi visto bueno antes de pasar a la siguiente.
- **Explica antes de programar.** Antes de escribir código, cuéntame en pocas líneas qué vas a hacer y por qué. Estoy aprendiendo y quiero entender cada decisión.
- **Responde en español.** Comentarios en el código, en español y solo cuando aporten algo.
- **No cambies el concepto por tu cuenta.** Si algo de este documento no te parece buena idea, dímelo y lo decidimos juntas.
- **Comprueba lo que haces.** Si tienes Playwright MCP, abre la web, haz capturas y revisa que las animaciones se vean bien antes de darlo por terminado.
- **Actualiza la sección «Estado del proyecto»** al final de este archivo cuando terminemos una fase.

---

## El concepto

Antes de programar, Belén fue óptica-optometrista y terapeuta visual durante cinco años. La web convierte esa historia en la experiencia: **visitar la web es como una revisión en el oculista.**

- Todo empieza **desenfocado**, como mirar sin gafas.
- El visitante **solo hace scroll**. Cada sección entra borrosa y se enfoca **en 3 saltos**, como cuando el óptico cambia el cristal del foróptero.
- Un **contador de despliegue** sube de `build 0%` a `build 100%` a lo largo de la web e indica el progreso.
- Al final, **`200 OK`: «Deploy completado»**.

El contador de graduación (`−2.50` → `0.00`, «desenfocado» → «20/20») se quitó por decisión de Belén: la web es cada vez más tech. Lo óptico queda en la carta, la historia y el enfoque. Evitar jerga óptica («foróptero») en los textos.

Además del lado óptico, la web tiene un **toque tech**: estética de instrumento de medida + terminal de programadora.
Resumen: el desenfoque es el lado óptico y el descifrado de letras es el lado de programadora.

---

## Mecánicas clave

### 1. Saltos de enfoque (el motor de toda la web)
- Cada sección ocupa aproximadamente 1,5 pantallas de scroll.
- El tramo de enfoque va desde que el bloque asoma por abajo hasta que su borde superior llega al **75 % de la altura de la pantalla** (contando desde arriba). El enfoque va siempre por delante de la lectura.
- Al pasar el **33%, el 66% y el 100%** de ese tramo hay un salto de enfoque: blur aproximado de `6px → 3px → 1px → 0px` (la portada, que se enfoca sola, usa `9 → 5 → 2 → 0`).
- El paso entre niveles es **seco** (un salto rápido de unos 200 ms, **sin zoom ni escala**), no un desenfoque continuo. Esa sensación de cristal que cambia es la firma de la web.
- El enfoque depende **solo de la posición del scroll**. Si el visitante se para, el bloque se queda en el nivel en que esté (no se enfoca solo).
- Con cada salto avanza el contador de despliegue (`motor/progreso.js`, de 0 a 100).
- Es **reversible**: si el visitante sube, se vuelve a desenfocar.
- Implementación prevista: GSAP ScrollTrigger con puntos de anclaje. Debe ser un sistema reutilizable (hook o componente) que usen todas las secciones.

### 2. Descifrado de letras
- En cada salto de enfoque, los textos cortos (títulos, carta, HUD) pasan por caracteres aleatorios hasta quedar fijos, como en una terminal.
- Plugin de GSAP: **ScrambleText**. Juego de caracteres: mayúsculas, números y `#‹›/_` (no `< >`: el plugin escribe HTML y se comen letras).
- En párrafos largos NO se usa el descifrado: allí el enfoque se aplica **palabra a palabra** o línea a línea con SplitText.

### 3. HUD (lecturas en las esquinas)
En tipografía mono y pequeño. **Completo solo en la portada**; al bajar quedan la sección actual (`> historia_`, `> proyectos/eyevt_`…, que se descifra al cambiar), los enlaces y el build en una sola línea, sin barra ni borde (se probó y se descartó): el texto se desvanece en el fondo antes de llegar a ellos.
- Arriba a la izquierda: log tipo terminal (`> hola, mundo`, `> cargando portfolio...`, `> listo_`).
- Arriba a la derecha: `● build N%`, de 0 a 100, siempre en gris (`--text-muted`) para que no destaque. El `200 OK` verde sale solo en Contacto. El número cambia directamente, **sin descifrado**.
- Abajo a la izquierda: `MÁLAGA · 36.72°N 4.42°W` / `GET /api/belen ...` (la respuesta, `200 OK`, llega en Contacto).
- Abajo a la derecha: `scroll ↓ para empezar` / coordenadas del cursor `x 000 · y 000`.
- Los enlaces de contacto (email, GitHub y LinkedIn) están **siempre visibles** en la parte superior.

### 4. Cursor retícula
- El cursor nativo se sustituye por una **retícula de instrumento óptico**: un círculo con marcas de graduación cada 15° y cuatro líneas en cruz.
- Sigue al ratón con un ligero retardo (lerp).
- Solo en dispositivos con puntero fino (`@media (pointer: fine)`). En el móvil no existe.

### 5. Proyectos como ramas de git
Una rama de git es un «¿y si pruebo esto?». Las lentes y el «¿Mejor con la 1… o con la 2?» se quitaron por decisión de Belén: no recuperarlos.
- Una **línea verde (el tronco)**, fija, recorre la sección a la izquierda. Cada «¿y si?» es un **nodo** (un cuadrado verde, como los de la línea de la historia).
- **En vertical en todas las pantallas**, con scroll normal: proyectos uno debajo de otro.
- Cada proyecto: el **vídeo-demo en 16:10** dentro de un borde fino, sin barra con el nombre encima (se quitó por decisión de Belén); al lado, titular (es el título del proyecto, `h3`), texto, estado, stack y enlaces.
- **«Por dentro»** (la línea `A → B → C` bajo el vídeo) se quitó por decisión de Belén: no recuperar.
- **Movimiento:** solo el enfoque en 3 saltos del motor (cada proyecto sube el build) y el cursor `_` parpadeando tras «ver más...», como en una terminal (fijo con movimiento reducido).
- **Descartado por decisión de Belén, por ser demasiado movimiento: no recuperar.** Una cámara en diagonal con la pantalla fija (justo después de la escena fija de la historia) y animar la línea (que se dibuje con el scroll, nodos que se encienden, rama a 45° hacia la ventana, nombre descifrado y pasos de «por dentro» encendiéndose).
- El vídeo arranca cuando el proyecto termina de enfocarse.
- El tronco termina en un último nodo: **«ver más...»**, que lleva a github.com/belencera.

### 6. Transición entre secciones
- Opcional: un **parpadeo** (dos párpados que cierran y abren la pantalla) en momentos concretos. No abusar de él.

### 7. Sonido
- **Pendiente de decidir.** Si se añade: un *tic* suave en cada salto, **apagado por defecto** y activable con un botón del HUD.

---

## Estructura y contenido

Progreso del build al completar cada sección, entre paréntesis.

### 0 · Portada (0 %)
Carta de Snellen a pantalla completa:
```
B C
B E L É N
C E R A
> FULL_STACK_DEVELOPER
```
- Primero el monograma `BC` (el mismo del favicon) y después el nombre entero. Antes era `B / ELÉN / CERA`, pero el nombre no se leía de corrido; se probaron `B / BELÉN / CERA` (la B se repetía) y `B / BC / BELÉN / CERA` (el nombre quedaba pequeño) y Belén eligió `BC / BELÉN / CERA`.
- Las tres primeras líneas empiezan desenfocadas y **se enfocan solas al cargar, sin scroll**: un salto por cada línea del log de arranque (unos 2-3 segundos en total). Es la única sección que no depende del scroll.
- **La última línea (`> FULL_STACK_DEVELOPER`) está nítida desde el principio**, en verde. En el oculista siempre hay una línea que sí lees, y así nadie piensa que la web no ha cargado.
- HUD completo y log de arranque tipo terminal.
- Indicación `scroll ↓ para empezar`.

### 1 · Historia (20 %)
Se enfoca **frase a frase** según el scroll. Solo la primera frase va en grande.

> **Antes de buscar bugs en el código, los buscaba en la visión de mis pacientes.**
>
> Grado en Óptica y Optometría. Máster en Terapia Visual. Cinco años en consulta: dos en una óptica y tres en un centro de terapia visual.
>
> Me gustaba lo que hacía. Pero había algo que no encajaba: mi sitio estaba en otro lado.
>
> La tecnología llevaba toda la vida llamándome. Un día decidí escucharla.
>
> Empecé de cero con el Grado Superior en Desarrollo de Aplicaciones Web, pero sabía que el título no bastaba. Así que no esperé a terminar: mientras estudiaba, ya construía webs y automatizaciones para empresas reales.
>
> Hoy desarrollo de principio a fin: frontend, backend, APIs, datos y automatización. Y no sé estar sin aprender algo nuevo cada día.

«Cambié de lente» y «Y ahora, por fin, lo veo claro» se quitaron por decisión de Belén: no recuperarlas.

### 2 · Proyectos (30 → 50 %)
**Título de la sección:** *Todo empieza con un "¿y si?"* (comillas rectas: Optician Sans no tiene « »)

Cada proyecto sigue la misma estructura:
1. **La pregunta «¿y si…?»**, en su nodo del tronco.
2. **Ventana con el vídeo.**
3. **Titular y texto.**
4. **Estado**, stack y enlaces.

Al final de la sección, el nodo **«ver más...»** a github.com/belencera.

#### ① EYEVT (30 %)
- **¿Y si…?** *¿Y si pudiera construir la aplicación que a mí me hubiese gustado tener para usar con mis pacientes?*
- **Titular:** EYEVT
- **Texto:** Una app de ejercicios de entrenamiento visual, hecha por alguien que ha estado al otro lado de la consulta.
- **Stack:** React · Next.js · JavaScript · Tailwind CSS · Supabase · Render
- **HUD:** `STATUS: en desarrollo` · `REPO: privado`
- **Enlace:** «Código privado. Te lo enseño en una entrevista.»

#### ② Interview Tracker (40 %)
- **¿Y si…?** *¿Y si, en lugar de buscar la herramienta perfecta para organizar mi búsqueda de empleo, la construyo yo?*
- **Titular:** INTERVIEW TRACKER
- **Texto:** Ofertas, entrevistas, fechas y notas repartidas en mil sitios. La solución fue construir una app para tenerlo todo bajo control, y hoy la uso a diario.
- **Stack:** React · JavaScript · CSS
- **HUD:** `STATUS: en producción · uso diario`
- **Enlaces:** demo https://interview-tracker-omega.vercel.app/ · código https://github.com/belencera/interview-tracker
- **Nada de chistes sobre buscar empleo.** La web habla desde la seguridad.

#### ③ On Demand Languages (50 %)
- **¿Y si…?** *¿Y si un test de nivel se corrigiera, generara el informe y lo enviara solo?*
- **Titular:** TEST ON DEMAND LANGUAGES
- **Texto:** Web y test de nivel online para una academia de idiomas. Todo funciona solo, desde el primer clic hasta el correo final. En producción y con alumnos reales.
- **Stack:** JavaScript · Google Apps Script · Google Sheets API
- **HUD:** `STATUS: en producción`
- **Enlace:** https://www.ondemandlanguages.com/

### 3 · Stack (70 %)
Una carta de Snellen hecha con tecnologías. Cada fila es un área (no un nivel de dominio):
```
FRONTEND      React · Next.js · JavaScript · HTML5 · CSS3
BACKEND       Node.js · Express · Python · APIs REST
DATOS         SQL · SQLite · Web scraping · Google Sheets API
AUTOMATIZAR   Google Apps Script · Meta Pixel · Google Analytics
DESPLEGAR     Git · GitHub · Vercel · Render · Hostinger
```
Las filas se enfocan y se descifran una a una.

### 4 · Experiencia (85 %)
El segundo momento espectacular de la web, después de la historia (entre medias, Proyectos y Stack van con scroll normal):
- **Diagonal** (escritorio, ≥ 900 px de ancho y ≥ 600 px de alto, sin movimiento reducido): **4 paradas en zigzag** (On Demand a la izquierda, Zaitec a la derecha, Nerva a la izquierda y la formación a la derecha), escalonadas a 0,48 pantallas en vertical para que la siguiente asome por abajo. **Sin pantalla fija:** las paradas suben con el scroll como el resto de la página. **Cada parada entra desde el lado contrario** (25 % del ancho) deslizándose en diagonal mientras se enfoca, y llega a su sitio justo cuando queda nítida (al 75 % de la pantalla, el mismo tramo que el enfoque). Ya en su sitio no se mueve de lado: lo que se está leyendo nunca se desplaza ni se corta.
- **Descartado, por decisión de Belén:** la pantalla fija con una cámara que recorre un mapa (con pausas, el fondo se movía y el texto no, y desorientaba; sin pausas, la etiqueta fija y los márgenes daban saltos), mover todo el bloque de lado (el trabajo que se lee se desplazaba y se cortaba) y cualquier línea que una las paradas: una en ángulo que bordeaba cada trabajo (lo dejaba «encasillado»), tramos en diagonal (ángulos arbitrarios, puntas flotando) y una línea de hitos fija abajo.
- Cada parada **se enfoca en 3 saltos** según su posición, como el resto de la web; al quedar nítida, periodo, empresa y rol **se descifran**. El build sube de 70 a 85 % repartido entre las 4 paradas.
- Cada trabajo, **sin cajas**: línea fina arriba, **siempre verde**, periodo en gris, empresa con Optician Sans, «rol · tipo · modalidad» en verde y el detalle en IBM Plex Sans. La formación, con la misma forma y su línea verde: solo el CFGS de DAW.
- **Página normal** (móvil, pantallas bajas o movimiento reducido): 3 trabajos en columnas (en móvil, uno debajo de otro) y la formación debajo; cada uno se enfoca según su posición.
- Descartado por decisión de Belén: el guiño de base de datos (consultas SQL y «rows in set»), tablas con celdas, línea de tiempo, carril o pila de fichas, y el formato `git log` (repetía el de Proyectos).

Contenido, en este orden:
El detalle de cada trabajo va **en lista con cuadrados verdes** (como los nodos de la historia y de proyectos; texto en IBM Plex Sans), puntos cortos sin verbo. No mencionar el test de nivel de On Demand Languages en esta sección (decisión de Belén).
- **On Demand Solutions** · Full Stack · Freelance · abr 2025 – ago 2026 · Remoto
  - Backend y APIs REST con Node.js y Express
  - Interfaces web con JavaScript, HTML y CSS
  - Captura de leads en tiempo real con Apps Script y Google Sheets
  - Despliegues y dominios en Render y Hostinger
  - Medición con Meta Pixel y Google Analytics
- **Zaitec** · Full Stack · Prácticas · mar 2026 – jun 2026 · Remoto
  - Scripts en Python para extraer y ordenar datos públicos
  - Bases de datos en SQLite
  - Interfaz accesible con Bootstrap para consultar los datos
  - Kanban en Trello
- **Nerva Security** · Full Stack · Voluntariado · may 2025 – jul 2025 · Remoto
  - Web corporativa responsive con HTML, CSS y JavaScript
  - Rutas y controladores modulares en Node.js
  - Scrum por sprints con el responsable técnico
- **Formación:** CFGS Desarrollo de Aplicaciones Web · MEDAC Málaga · 2024 – 2026. Nada de óptica en esta sección: el Grado y el Máster ya los cuenta la historia.

### 5 · Contacto (100 % · 200 OK)
- HUD: `● build 100%`.
- `● 200 OK` en verde, encima del titular.
- `DEPLOY COMPLETADO`
- Titular grande: **¿Hablamos?**
- belen_cera@hotmail.com · github.com/belencera · linkedin.com/in/belen-cera-blas
- **No** poner el teléfono en la web.

---

## Sistema de diseño

### Paleta: el test bicromático
En optometría, el test duocromo usa rojo y verde. Son los **únicos colores de acento** de la web.
- **Verde** = enfocado, correcto, activo (recuerda también al verde de una terminal).
- **Rojo** = desenfocado, pendiente.

Todo se define con **variables CSS** desde el primer día, para añadir el modo claro más adelante sin rehacer nada.

| Variable | Oscuro (por defecto) | Claro (fase final) |
|---|---|---|
| `--bg` | `#0E0F0E` | `#F2F0EB` |
| `--surface` | `#161816` | `#FFFFFF` |
| `--grid` | `#2C2C2A` | `#DEDCD5` |
| `--grid-line` | `#1E1F1D` | `#E8E6E0` |
| `--text` | `#F1EFE8` | `#141514` |
| `--text-muted` | `#888780` | `#5F5E5A` |
| `--green` | `#5DCAA5` | `#0F6E56` |
| `--red` | `#F09595` | `#A32D2D` |

Valores propuestos, ajustables tras verlos en pantalla.

Fondo: cuadrícula muy sutil (líneas de 1px cada 40px en `--grid-line`), como papel milimetrado de un instrumento. `--grid` queda para bordes y separadores.

**Optician Sans** no tiene Ñ, `< >`, `« »` ni `→`: en sus textos usar comillas rectas y evitar la Ñ (caería a JetBrains Mono y se nota).

### Tipografía
- **Optician Sans:** carta de Snellen, titulares grandes. Es gratuita y está basada en cartas de optotipos reales. Solo tiene mayúsculas.
- **JetBrains Mono:** HUD, etiquetas, estados, stack, todo lo «técnico».
- **IBM Plex Sans:** párrafos (historia, descripciones de proyectos).
- Revisar las licencias y cargar las fuentes con `next/font`.

### Lo que NO queremos (estética típica de IA)
- Degradados morados o azules, glassmorphism, sombras de colores, glow o neón.
- La fuente Inter en todo.
- «Hola, soy Belén 👋», o emojis en la interfaz.
- Cuadrícula de iconos de tecnologías o barras/porcentajes de habilidades.
- Tarjetas genéricas de proyecto con imagen + título + botón.
- Animaciones de fade-up idénticas en todos los elementos.

---

## Stack técnico

- **Next.js** (App Router) con **JavaScript** (no TypeScript).
- **CSS Modules** + variables CSS globales. Sin Tailwind ni librerías de componentes.
- **GSAP** con `@gsap/react` (`useGSAP`): ScrollTrigger, ScrambleText y SplitText. Todos los plugins son gratuitos y vienen en el paquete `gsap` de npm.
- **Lenis** para el scroll suave, sincronizado con ScrollTrigger.
- Vídeos de proyectos: **Playwright** (grabación guionizada) + **Remotion** (montaje: cursor, zooms, textos). Proyecto aparte.
- Despliegue: **Vercel**.

### Skills y herramientas de Claude Code
- `frontend-design` (oficial de Anthropic): `/plugin install frontend-design@claude-plugins-official`
- GSAP Skills (oficiales): `npx skills add https://github.com/greensock/gsap-skills`
- Playwright MCP (para revisar visualmente): `claude mcp add playwright npx @playwright/mcp@latest`
- Remotion (en la fase de vídeos): `claude plugin marketplace add remotion-dev/claude-code-plugin` y `claude plugin install remotion@remotion`

---

## Vídeos de los proyectos

- Estilo anuncio: cursor suave, zoom donde se hace clic y textos cortos.
- **Guion (15–25 s, sin sonido, en bucle):**
  1. El problema (3 s).
  2. 2 o 3 acciones clave con zoom (12 s).
  3. El resultado (3 s).
  4. Cierre: nombre del proyecto y stack (2 s).
- Formato **MP4/WebM**, nunca GIF. `autoplay muted loop playsinline` + imagen `poster`.
- Formato **16:10**, para que encaje en la ventana del proyecto.
- **Hechos** en el proyecto aparte `Desktop\belen-cera-videos` (grabación con Playwright + montaje con Remotion; ver su `package.json`: `grabar:*` y `render:*`). En la web van en `public/videos/` y arrancan cuando el proyecto queda nítido (`VideoDemo` + evento `enfoque` del motor).
- EYEVT dura ~52 s (enseña Carta de Hart, Seguimientos, Vergencias y Parquetry): más largo que el guion, por decisión de Belén. On Demand termina con el bloque «por dentro»; Interview Tracker y EYEVT no lo llevan.

---

## Requisitos de calidad (no negociables)

- **Texto real en el HTML**, nunca dibujado en un canvas: accesible e indexable.
- **`prefers-reduced-motion`:** sin saltos, sin descifrado y sin scroll suave. Todo nítido desde el principio.
- **Móvil:** versión más ligera. Sin retícula, HUD reducido y saltos de enfoque más sencillos.
- **Rendimiento:** el `filter: blur()` es caro. Aplicarlo a contenedores concretos, no a la página entera, y medirlo. Objetivo: 60 fps en un portátil normal y Lighthouse > 90.
- **Accesibilidad:** contraste suficiente (también en los estados desenfocados del texto importante), navegación con teclado y `alt`/`aria` donde toque.
- **SEO básico:** title, description y Open Graph con una imagen de la portada.

---

## Hoja de ruta

1. **Contenido** ✅
2. **Documento de diseño (este archivo)** ✅
3. **Montar el proyecto:** Next.js, dependencias, fuentes, variables CSS y estructura de secciones con los textos reales, sin animaciones.
4. **Construir por piezas:**
   1. Sistema de saltos de enfoque (el motor).
   2. Portada: carta, HUD, retícula y arranque tipo terminal.
   3. Historia, que se enfoca línea a línea.
   4. Proyectos como ramas de git: tronco vertical con nodos, ventana para el vídeo y «ver más...».
   5. Stack, experiencia y contacto.
5. **Vídeos de los proyectos** (Playwright + Remotion).
6. **Pulido:** móvil, reduced motion, rendimiento, modo claro, SEO y despliegue en Vercel.

## Estado del proyecto

- [x] Concepto cerrado
- [x] Textos cerrados
- [x] Fase 3 · Montar el proyecto (Next.js 16, fuentes, variables CSS y secciones con textos reales)
- [x] Fase 4 · Construir por piezas (4.1 motor, 4.2 portada y HUD, 4.3 Historia, 4.4 Proyectos y 4.5 Stack, experiencia y contacto; el cursor queda para más adelante)
- [x] Fase 5 · Vídeos (Interview Tracker, On Demand Languages y EYEVT, en 16:10, MP4 + WebM + póster)
- [ ] Fase 6 · Pulido y despliegue ← **siguiente: dominio propio** (el diseño está aprobado por Belén)
  - [x] SEO: title, description, Open Graph con imagen generada de la portada (`app/opengraph-image.js`), favicon «BC» (`app/icon.js`, `app/apple-icon.js`), robots, sitemap y JSON-LD `Person`. La URL sale de `app/data/sitio.js` (en Vercel toma sola el dominio de producción)
  - [x] Despliegue en Vercel: https://belen-cera-dev.vercel.app (cada push a `main` se publica solo)
  - [ ] Dominio propio (en Vercel, Settings → Domains; después, Redeploy y cambiar las URL del README)
  - [ ] Móvil
  - [ ] Movimiento reducido (revisar la web entera)
  - [ ] Rendimiento (blur, 60 fps, Lighthouse > 90)
  - [ ] Accesibilidad (contraste en desenfocado, teclado)
  - [ ] Modo claro

### Pendiente de decidir
- Desenfoque después de la historia: dejarlo como está (de momento), cambiarlo por descifrado o usarlo solo en los proyectos.
- Sonido sí o no.
- Qué cursor usar (probados y sin decidir: retícula, punto y bloque de terminal). De momento, el del sistema.
- Si usamos el parpadeo como transición y en qué momentos.