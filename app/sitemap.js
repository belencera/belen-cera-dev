import { URL_SITIO } from "./data/sitio";

// /sitemap.xml: la web es una sola página
export default async function sitemap() {
  "use cache"; // lastModified = fecha de la compilación
  return [{ url: URL_SITIO, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
