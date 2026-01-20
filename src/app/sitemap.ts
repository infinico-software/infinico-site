import { MetadataRoute } from "next";
import { COMPANY, LOCALES, PROFILES } from "@/config/runtime";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${COMPANY.domain}`;

  const routes: MetadataRoute.Sitemap = [];

  // Add locale-based routes
  const pages = ["", "/work", "/about", "/contact"];

  for (const locale of LOCALES) {
    for (const page of pages) {
      routes.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
      });
    }
  }

  // Add profile pages (both with and without locale)
  for (const slug of Object.keys(PROFILES)) {
    routes.push({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    });

    for (const locale of LOCALES) {
      routes.push({
        url: `${baseUrl}/${locale}/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return routes;
}
