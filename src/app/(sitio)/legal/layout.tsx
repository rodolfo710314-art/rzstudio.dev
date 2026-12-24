import Link from "next/link";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="legal">
      {children}
      <p>
        <Link href="/legal/privacidad">Aviso de privacidad</Link>, <Link href="/legal/terminos">términos del programa beta</Link>
      </p>
    </div>
  );
}
