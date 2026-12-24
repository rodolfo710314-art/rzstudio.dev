import Link from "next/link";
import { Chat } from "@/components/sitio/Chat";
import { Marca } from "@/components/sitio/Marca";
import { CONTACTO } from "@/content/sitio";
import { DESPLIEGUE } from "@/lib/despliegue";
import "./sitio.css";

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sitio">
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <header className="cabecera">
        <Link href="/" className="logo"><Marca />RZ Studio</Link>
        <nav aria-label="Secciones">
          <Link href="/#historia">Quiénes somos</Link>
          <Link href="/#proyectos">Proyectos</Link>
          <Link href="/#precios">Precios</Link>
          <Link href="/#contacto">Contacto</Link>
        </nav>
      </header>
      <main id="contenido">{children}</main>
      <footer className="pie">
        <Link href="/" className="logo"><Marca />RZ Studio</Link>
        <p>{CONTACTO.zona}</p>
        <a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
        <Link href="/legal/privacidad">Aviso de privacidad</Link>
      </footer>
      {DESPLIEGUE.hayChat && <Chat />}
    </div>
  );
}
