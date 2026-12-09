# Portfolio de Belén Cera

**[belen-cera-dev.vercel.app](https://belen-cera-dev.vercel.app)**

[![Carta de Snellen con el nombre Belén Cera y el rol Full Stack Developer](https://belen-cera-dev.vercel.app/opengraph-image)](https://belen-cera-dev.vercel.app)

Antes de programar fui optometrista y terapeuta visual durante cinco años. Esta web convierte esa historia en la experiencia: visitarla es como una revisión en el oculista.

---

## El concepto

- Todo empieza **desenfocado**.
- El visitante solo hace scroll. Cada sección entra borrosa y se enfoca **en 3 saltos**, como cuando cambian el cristal en una revisión.
- Un **contador de despliegue** sube de `build 0%` a `build 100%` e indica el progreso.
- Al final: **200 OK · deploy completado**.

Al lado óptico se suma uno de programadora: un HUD tipo terminal, y textos que se **descifran** carácter a carácter al enfocarse.

Los **proyectos** cuelgan de una línea, como las ramas de git: cada uno empieza con un «¿y si?» y enseña su demo y sus enlaces.

## Accesibilidad y rendimiento

- **Texto real en el HTML**, nunca dibujado: accesible para lectores de pantalla e indexable.
- **`prefers-reduced-motion`:** sin saltos, sin descifrado y sin scroll suave. Todo nítido desde el principio.
- El desenfoque se aplica a bloques concretos, no a la página entera, y se quita del todo en cuanto el bloque queda nítido.

## Stack

- **Next.js 16** (App Router) con **JavaScript**
- **CSS Modules** y variables CSS, sin frameworks de estilos
- **GSAP**: ScrollTrigger, ScrambleText y SplitText
- **Lenis** para el scroll suave
- **Vercel** para el despliegue
- Vídeos de los proyectos grabados con **Playwright** y montados con **Remotion**, en un proyecto aparte

## Estructura

```
app/
├── components/
│   ├── hud/               # Lecturas de las esquinas
│   ├── motor/             # Saltos de enfoque, descifrado y progreso
│   ├── my-history/        # Portada e historia
│   ├── sections/          # Carta de la portada, Proyectos, Stack, Experiencia, Contacto
│   ├── EtiquetaSeccion.js
│   ├── VideoDemo.js       # Vídeo de cada proyecto, que arranca al quedar nítido
│   ├── iconoBC.js         # Dibujo del favicon «BC»
│   └── fuentesImagen.js   # Fuentes para las imágenes generadas
├── data/
│   ├── contenido.js       # Todos los textos de proyectos, stack y experiencia
│   └── sitio.js           # URL, título y descripción para el SEO
├── fonts/                 # Optician Sans y JetBrains Mono, con sus licencias
├── globals.css            # Paleta, tipografías y base
├── layout.js              # Metadatos y Open Graph
├── page.js
├── opengraph-image.js     # Imagen al compartir el enlace
├── icon.js · apple-icon.js
└── robots.js · sitemap.js
public/
└── videos/                # Demos de los proyectos (MP4, WebM y póster)
```

## Desarrollo en local

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilación de producción
npm run lint
```

## Contacto

- LinkedIn: [linkedin.com/in/belen-cera-blas](https://www.linkedin.com/in/belen-cera-blas)
- GitHub: [github.com/belencera](https://github.com/belencera)
- Email: belen_cera@hotmail.com

## Créditos

- Optician Sans, creada por ANTI Hamar y Fábio Duarte Martins, con licencia [SIL Open Font License 1.1](app/fonts/OpticianSans-LICENSE.md).
- JetBrains Mono, de The JetBrains Mono Project Authors, con licencia [SIL Open Font License 1.1](app/fonts/JetBrainsMono-LICENSE.txt).
