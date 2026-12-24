import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/activate", "/api"] },
    sitemap: "https://rzstudio.dev/sitemap.xml",
  };
}
