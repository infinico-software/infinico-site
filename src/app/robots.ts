import { MetadataRoute } from "next";
import { COMPANY } from "@/config/runtime";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${COMPANY.domain}`;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/qr/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
