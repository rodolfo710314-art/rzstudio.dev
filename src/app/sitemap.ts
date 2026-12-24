import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/legal/privacidad", "/legal/terminos"].map((r) => ({ url: `https://rzstudio.dev${r}` }));
}
