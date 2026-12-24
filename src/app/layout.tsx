import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { DESPLIEGUE } from "@/lib/despliegue";
import "./globals.css";

const letra = Schibsted_Grotesk({ variable: "--font-sitio", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(DESPLIEGUE.url),
  title: { default: "RZ Studio: apps Android para negocios de Baja California", template: "%s | RZ Studio" },
  description:
    "Revisamos tu sitio web gratis y construimos la app Android de tu negocio. Una persona y varias IA, con proyectos reales y precios a la vista.",
  openGraph: { type: "website", locale: "es_MX", siteName: "RZ Studio" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={letra.variable}>
      <body>{children}</body>
    </html>
  );
}
