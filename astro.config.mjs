// @ts-check
import { defineConfig } from "astro/config";

// Old URLs that must keep working. GitHub Pages has no server redirects, so Astro
// emits a tiny HTML page per entry that redirects instantly.
const old = {};
for (const lang of ["en", "es"]) {
  old[`/${lang}/martin`] = "/martin/";
  old[`/${lang}/felipe`] = "/felipe/";
  old[`/${lang}/work`] = `/${lang}/#work`;
  old[`/${lang}/about`] = `/${lang}/#about`;
}
// /en/contact, /en/privacy and /en/terms are real pages now; only the old Spanish URLs redirect.
old["/es/contact"] = "/es/contacto/";
old["/es/privacy"] = "/es/privacidad/";
old["/es/terms"] = "/es/terminos/";

export default defineConfig({
  site: "https://infinicosoftware.com",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  compressHTML: true,
  image: { responsiveStyles: true },
  redirects: {
    // Printed QR codes on the corporate cards.
    "/qr/martin": "/martin/",
    "/qr/felipe": "/felipe/",
    // Old vCard links without the extension.
    "/api/vcard/martin": "/api/vcard/martin.vcf",
    "/api/vcard/felipe": "/api/vcard/felipe.vcf",
    ...old,
  },
});
