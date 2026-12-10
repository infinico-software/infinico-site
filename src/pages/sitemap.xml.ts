import { LANGS, COMPANY, PAGE_KEYS, PAGE_SLUGS } from "../data/site";
import { CASES } from "../data/projects";

/** One <url> per language version, each listing all its alternates (hreflang). */
const group = (path: string) => {
  const alt =
    LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${COMPANY.url}/${l}${path}"/>`).join("") +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${COMPANY.url}/en${path}"/>`;
  return LANGS.map((l) => `<url><loc>${COMPANY.url}/${l}${path}</loc>${alt}</url>`).join("");
};

/** Same, for pages whose slug is localized (contact, privacy, terms). */
const localized = (slugs: Record<(typeof LANGS)[number], string>) => {
  const alt =
    LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${COMPANY.url}/${l}/${slugs[l]}/"/>`).join("") +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${COMPANY.url}/en/${slugs.en}/"/>`;
  return LANGS.map((l) => `<url><loc>${COMPANY.url}/${l}/${slugs[l]}/</loc>${alt}</url>`).join("");
};

export const GET = () => {
  const urls = [
    group("/"),
    ...CASES.map((c) => group(`/work/${c.slug}/`)),
    ...PAGE_KEYS.map((k) => localized(PAGE_SLUGS[k])),
    `<url><loc>${COMPANY.url}/martin/</loc></url>`,
    `<url><loc>${COMPANY.url}/felipe/</loc></url>`,
  ].join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
