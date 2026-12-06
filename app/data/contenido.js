// Contenido de la web. Fuente: CLAUDE.md. Si cambias un texto, cámbialo también allí.
// «progreso» es el % de build que marca el HUD cuando el proyecto queda enfocado.

export const proyectos = [
  {
    id: "eyevt",
    numero: "01",
    progreso: 30,
    nombre: "EYEVT",
    ysi: "¿Y si pudiera construir la aplicación que a mí me hubiese gustado tener para usar con mis pacientes?",
    titular: "EYEVT.",
    texto:
      "Una app de ejercicios de entrenamiento visual, hecha por alguien que ha estado al otro lado de la consulta.",
    stack: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Supabase", "Render"],
    hud: ["STATUS: en desarrollo", "REPO: privado"],
    porDentro: [
      "Next.js (interfaz y rutas)",
      "Proxy de acceso (sesión, licencia y dispositivo)",
      "Supabase (Auth + PostgreSQL)",
      "Ejercicios",
    ],
    // Vídeo-demo 16:10 (hecho con Playwright + Remotion en belen-cera-videos)
    video: {
      webm: "/videos/eyevt.webm",
      mp4: "/videos/eyevt.mp4",
      poster: "/videos/eyevt.jpg",
      descripcion:
        "se elige un ejercicio del catálogo, se configura la Carta de Hart y se entrena con ella; después, Seguimientos, Vergencias y Parquetry",
    },
    enlaces: [],
    notaEnlace: "Código privado. Te lo enseño en una entrevista.",
  },
  {
    id: "on-demand-languages",
    numero: "02",
    progreso: 40,
    nombre: "ON DEMAND LANGUAGES",
    ysi: "¿Y si un test de nivel se corrigiera, generara el informe y lo enviara solo?",
    titular: "TEST ON DEMAND LANGUAGES.",
    texto:
      "Web y test de nivel de inglés online para una academia de idiomas. Todo funciona solo, desde el primer clic hasta el correo final. En producción y con alumnos reales.",
    stack: ["JavaScript", "Google Apps Script", "Google Sheets API"],
    hud: ["STATUS: en producción"],
    porDentro: [
      "Respuesta del alumno",
      "Apps Script",
      "Google Sheets",
      "PDF generado",
      "Correo enviado",
    ],
    // Vídeo-demo 16:10 (hecho con Playwright + Remotion en belen-cera-videos)
    video: {
      webm: "/videos/on-demand.webm",
      mp4: "/videos/on-demand.mp4",
      poster: "/videos/on-demand.jpg",
      descripcion:
        "un alumno elige el test, se registra, responde las preguntas y ve su nivel al momento; después, el resultado pasa por Apps Script, Google Sheets, el PDF y el correo",
    },
    enlaces: [{ texto: "Ver la web", href: "https://www.ondemandlanguages.com/" }],
  },
  {
    id: "interview-tracker",
    numero: "03",
    progreso: 50,
    nombre: "INTERVIEW TRACKER",
    ysi: "¿Y si, en lugar de buscar la herramienta perfecta para organizar mi búsqueda de empleo, la construyo yo?",
    titular: "INTERVIEW TRACKER",
    texto:
      "Ofertas, entrevistas, fechas y notas repartidas en mil sitios. La solución fue construir una app para tenerlo todo bajo control, y hoy la uso a diario.",
    stack: ["React", "JavaScript", "CSS"],
    hud: ["STATUS: en producción · uso diario"],
    porDentro: ["Componentes React", "Estado de la app", "Persistencia en localStorage"],
    // Vídeo-demo 16:10 (hecho con Playwright + Remotion en belen-cera-videos)
    video: {
      webm: "/videos/interview-tracker.webm",
      mp4: "/videos/interview-tracker.mp4",
      poster: "/videos/interview-tracker.jpg",
      descripcion:
        "se añade una candidatura, los contadores se actualizan y la búsqueda filtra la lista",
    },
    enlaces: [
      { texto: "Demo", href: "https://interview-tracker-omega.vercel.app/" },
      { texto: "Código", href: "https://github.com/belencera/interview-tracker" },
    ],
  },
];

// Cada fila es un área, no un nivel de dominio.
export const stack = [
  { area: "FRONTEND", tecnologias: ["React", "Next.js", "JavaScript", "HTML5", "CSS3"] },
  { area: "BACKEND", tecnologias: ["Node.js", "Express", "Python", "APIs REST"] },
  { area: "DATOS", tecnologias: ["SQL", "SQLite", "Web scraping", "Google Sheets API"] },
  { area: "AUTOMATIZAR", tecnologias: ["Google Apps Script", "Meta Pixel", "Google Analytics"] },
  { area: "DESPLEGAR", tecnologias: ["Git", "GitHub", "Vercel", "Render", "Hostinger"] },
];

export const experiencia = [
  {
    empresa: "On Demand Solutions",
    rol: "Full Stack",
    tipo: "Freelance",
    fechas: "abr 2025 – ago 2026",
    lugar: "Remoto",
    detalle: [
      "Backend y APIs REST con Node.js y Express",
      "Interfaces web con JavaScript, HTML y CSS",
      "Captura de leads en tiempo real con Apps Script y Google Sheets",
      "Despliegues y dominios en Render y Hostinger",
      "Medición con Meta Pixel y Google Analytics",
    ],
  },
  {
    empresa: "Zaitec",
    rol: "Full Stack",
    tipo: "Prácticas",
    fechas: "mar 2026 – jun 2026",
    lugar: "Remoto",
    detalle: [
      "Scripts en Python para extraer y ordenar datos públicos",
      "Bases de datos en SQLite",
      "Interfaz accesible con Bootstrap para consultar los datos",
      "Kanban en Trello",
    ],
  },
  {
    empresa: "Nerva Security",
    rol: "Full Stack",
    tipo: "Voluntariado",
    fechas: "may 2025 – jul 2025",
    lugar: "Remoto",
    detalle: [
      "Web corporativa responsive con HTML, CSS y JavaScript",
      "Rutas y controladores modulares en Node.js",
      "Scrum por sprints con el responsable técnico",
    ],
  },
];

// En Experiencia solo va la formación tech; lo óptico ya lo cuenta la historia.
export const formacion = {
  ciclo: "CFGS Desarrollo de Aplicaciones Web",
  centro: "MEDAC Málaga",
  periodo: "2024 – 2026",
};

export const contacto = {
  email: "belen_cera@hotmail.com",
  github: { texto: "github.com/belencera", href: "https://github.com/belencera" },
  linkedin: {
    texto: "linkedin.com/in/belen-cera-blas",
    href: "https://www.linkedin.com/in/belen-cera-blas",
  },
};
