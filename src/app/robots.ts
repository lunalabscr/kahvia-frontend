import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/studio"],
    },
    sitemap: "https://www.cafedostazas.com/sitemap.xml",
    host: "https://www.cafedostazas.com",
  };
}
