// Cada frase es un «cristal» de la historia. Son los textos cerrados del CLAUDE.md.
// «hitos» son los guiños de la línea de abajo. Una frase puede tener varios: se reparten su tramo.
// «destacada» marca la frase que va en grande.
export const HISTORIA = [
  {
    hitos: ["E F P T O Z"],
    destacada: true,
    frase: "Antes de buscar bugs en el código, los buscaba en la visión de mis pacientes.",
  },
  {
    hitos: ["OD −2.50"],
    frase:
      "Grado en Óptica y Optometría. Máster en Terapia Visual. Cinco años en consulta: dos en una óptica y tres en un centro de terapia visual.",
  },
  {
    hitos: ["AV 20/20"],
    frase:
      "Me gustaba lo que hacía. Pero había algo que no encajaba: mi sitio estaba en otro lado.",
  },
  {
    hitos: ["hello, world"],
    frase: "La tecnología llevaba toda la vida llamándome. Un día decidí escucharla.",
  },
  {
    hitos: ["git switch dev"],
    frase:
      "Empecé de cero con el Grado Superior en Desarrollo de Aplicaciones Web, pero sabía que el título no bastaba.",
  },
  {
    hitos: ["npm install"],
    frase:
      "Así que no esperé a terminar: mientras estudiaba, ya construía webs y automatizaciones para empresas reales.",
  },
  {
    hitos: ["git push", "while (true) learn()"],
    frase:
      "Hoy desarrollo de principio a fin: frontend, backend, APIs, datos y automatización. Y no sé estar sin aprender algo nuevo cada día.",
  },
];

// Paso en el que la óptica deja paso al código (el paso 0 es la portada)
export const PASO_CAMBIO = 4;

// Fondo: filas de tamaño decreciente (altura en vh), como una carta de Snellen
const ALTOS = [25, 18, 13, 10, 8, 6, 4.5];
const OPTOTIPOS = "EKHVCNRDZOFPS";
const CODIGO = [
  "{ } => ( ) ; ",
  "const GET POST ",
  "npm run dev && ",
  "git commit -m '' ",
  "SELECT * FROM datos; ",
  "app.get('/api', (req, res) => res.json()); ",
  "import { useState, useEffect } from 'react'; ",
];

export const FONDO_OPTICA = ALTOS.map((alto, f) => ({
  alto,
  texto: Array.from(
    { length: Math.ceil(280 / (alto * 1.1)) },
    (_, i) => OPTOTIPOS[(i * 5 + f * 4) % OPTOTIPOS.length],
  ).join(""),
}));

export const FONDO_CODIGO = ALTOS.map((alto, f) => ({
  alto,
  texto: CODIGO[f].repeat(Math.ceil(400 / (alto * 0.6 * CODIGO[f].length))),
}));
