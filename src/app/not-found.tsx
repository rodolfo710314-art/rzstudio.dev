import Link from "next/link";
import SitioLayout from "./(sitio)/layout";

export default function NoEncontrada() {
  return (
    <SitioLayout>
      <div className="legal">
        <h1>Esta página no existe</h1>
        <p>
          Quizá era del sitio anterior. <Link href="/">Ve al inicio</Link> o <Link href="/#contacto">escríbenos</Link>.
        </p>
      </div>
    </SitioLayout>
  );
}
