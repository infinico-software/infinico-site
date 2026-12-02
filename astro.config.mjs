// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://infinicosoftware.com",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "always" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  compressHTML: true,
  image: { responsiveStyles: true },
});
