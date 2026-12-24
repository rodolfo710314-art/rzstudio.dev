import type { MetadataRoute } from "next";
import { DESPLIEGUE } from "@/lib/despliegue";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/activate", "/api"] },
    sitemap: `${DESPLIEGUE.url}/sitemap.xml`,
  };
}
