import { URL_SITIO } from "./data/sitio";

// /robots.txt: todo se puede indexar, y el sitemap está aquí
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${URL_SITIO}/sitemap.xml`,
  };
}
