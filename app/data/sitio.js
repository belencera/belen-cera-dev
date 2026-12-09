// Datos de la web para SEO, Open Graph, sitemap y datos estructurados.

// URL pública de la web, para las rutas absolutas (Open Graph, sitemap...).
// 1. NEXT_PUBLIC_SITE_URL, si la defines a mano.
// 2. En Vercel, VERCEL_PROJECT_PRODUCTION_URL: el dominio de producción. Si añades
//    un dominio propio, Vercel lo pone aquí solo.
// 3. Si no, la dirección de Vercel.
export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://belen-cera-dev.vercel.app");

export const TITULO = "Belén Cera · Full Stack Developer";

export const DESCRIPCION =
  "Portfolio de Belén Cera Blas, desarrolladora Full Stack en Málaga. Antes óptica-optometrista; ahora construyo webs, APIs y automatizaciones.";
