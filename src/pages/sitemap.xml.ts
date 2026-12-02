import { LANGS, COMPANY } from "../data/site";
export const GET = () => {
  const alt = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${COMPANY.url}/${l}/"/>`).join("");
  const urls = [
    ...LANGS.map((l) => `<url><loc>${COMPANY.url}/${l}/</loc>${alt}</url>`),
    `<url><loc>${COMPANY.url}/martin</loc></url>`,
    `<url><loc>${COMPANY.url}/felipe</loc></url>`,
  ].join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
