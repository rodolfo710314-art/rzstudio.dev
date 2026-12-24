import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Las páginas del sitio anterior ahora son secciones de la portada.
  async redirects() {
    const a = (source: string, destination: string) => ({ source, destination, permanent: false });
    return [
      a("/portfolio", "/#proyectos"),
      a("/simbiosis", "/#historia"),
      a("/la-estrella", "/#historia"),
      a("/proceso", "/#historia"),
      a("/ia", "/#historia"),
      a("/servicios", "/#precios"),
      a("/contacto", "/#contacto"),
      a("/blog/:ruta*", "/"),
    ];
  },
};

export default nextConfig;
