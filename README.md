# Portfolio de Belén Cera

Antes de programar fui óptica-optometrista y terapeuta visual durante cinco años. Esta web convierte esa historia en la experiencia.

---

## El concepto

- Todo empieza **desenfocado**.
- El visitante solo hace scroll. Cada sección entra borrosa y se enfoca.
- Un **contador de despliegue** sube de `build 0%` a `build 100%` e indica el progreso.
- Al final: **200 OK · deploy completado**.

Al lado óptico se suma uno de programadora: un HUD tipo terminal, y textos que se **descifran** carácter a carácter al enfocarse.

Los **proyectos** cuelgan de una línea, como las ramas de git: cada uno empieza con un «¿y si?» y enseña su demo, cómo funciona por dentro y sus enlaces.

## Stack

- **Next.js 16** (App Router) con **JavaScript**
- **CSS Modules** y variables CSS, sin frameworks de estilos
- **GSAP**: ScrollTrigger, ScrambleText y SplitText
- **Lenis** para el scroll suave

## Estructura

```
app/
├── components/
│   ├── hud/             # Lecturas de las esquinas
│   ├── motor/           # Saltos de enfoque, descifrado y progreso
│   ├── my-history/      # Portada e historia
│   ├── sections/        # Carta de la portada, Proyectos, Stack, Experiencia, Contacto
│   └── EtiquetaSeccion.js
├── data/contenido.js    # Todos los textos de proyectos, stack y experiencia
├── fonts/               # Optician Sans y su licencia
├── globals.css          # Paleta, tipografías y base
├── layout.js
└── page.js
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

Optician Sans, creada por ANTI Hamar y Fábio Duarte Martins, con licencia [SIL Open Font License 1.1](app/fonts/OpticianSans-LICENSE.md).
