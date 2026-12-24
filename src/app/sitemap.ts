import type { MetadataRoute } from "next";
import { DESPLIEGUE } from "@/lib/despliegue";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/legal/privacidad", "/legal/terminos"].map((r) => ({ url: `${DESPLIEGUE.url}${r}` }));
}
