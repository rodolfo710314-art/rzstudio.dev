import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos del programa beta",
  description: "Términos y condiciones del laboratorio de pruebas beta Simbiosis",
};

export default function TerminosPage() {
  return (
    <article>
      <h1>
        Términos del programa beta
      </h1>
      <p className="legal-nota">
        Versión base, en revisión por asesoría legal. Última actualización: 11 de junio de 2026.
      </p>

      <p>
        Al registrarte como tester y descargar un binario del laboratorio Simbiosis de
        rzstudio.dev, aceptas estos términos.
      </p>

      <h2>1. Naturaleza del programa</h2>
      <p>
        El laboratorio distribuye <strong>software experimental en fase de pruebas (beta)</strong>.
        Los binarios pueden contener errores, comportarse de forma inesperada, consumir recursos
        del dispositivo o dejar de funcionar sin previo aviso.
      </p>

      <h2>2. Licencia de uso</h2>
      <p>
        Te otorgamos una licencia personal, intransferible, revocable y temporal para instalar
        y usar el binario exclusivamente con fines de evaluación durante el periodo de prueba
        (30 días desde el primer arranque, con un máximo de 2 renovaciones a criterio de RZ Studio).
      </p>
      <p>
        No está permitido: redistribuir el binario, descompilarlo o aplicarle ingeniería inversa,
        usarlo con fines comerciales, ni transferir tu token de acceso a terceros.
      </p>

      <h2>3. Control de acceso</h2>
      <p>
        Tu acceso se gestiona mediante un token digital personal que la aplicación verifica en
        cada arranque. RZ Studio puede revocar el acceso en cualquier momento. Al expirar o
        revocarse el token, la aplicación se bloquea.
      </p>

      <h2>4. Tus obligaciones</h2>
      <p>
        Proporcionar datos de registro veraces; usar el binario solo en dispositivos de tu
        propiedad o bajo tu control; y no emplear la aplicación para actividades ilícitas.
      </p>

      <h2>5. Exclusión de garantías y limitación de responsabilidad</h2>
      <p>
        EL SOFTWARE BETA SE ENTREGA &quot;TAL CUAL&quot;, SIN GARANTÍA DE NINGÚN TIPO, EXPRESA O IMPLÍCITA.
        INSTALAS Y USAS EL BINARIO BAJO TU PROPIO RIESGO. EN LA MÁXIMA MEDIDA PERMITIDA POR LA
        LEY, RZSTUDIO NO SERÁ RESPONSABLE POR DAÑOS DIRECTOS O INDIRECTOS, PÉRDIDA DE DATOS,
        DAÑOS AL DISPOSITIVO, LUCRO CESANTE NI CUALQUIER OTRO PERJUICIO DERIVADO DEL USO O LA
        IMPOSIBILIDAD DE USO DEL SOFTWARE BETA.
      </p>

      <h2>6. Retroalimentación</h2>
      <p>
        Cualquier comentario, reporte de error o sugerencia que envíes puede ser usado por
        RZ Studio para mejorar sus productos, sin obligación de compensación ni atribución.
      </p>

      <h2>7. Propiedad intelectual</h2>
      <p>
        El binario, su código, marcas y materiales asociados son propiedad de RZ Studio. Este
        programa no te transfiere ningún derecho de propiedad intelectual.
      </p>

      <h2>8. Datos personales</h2>
      <p>
        El tratamiento de tus datos se rige por nuestro{" "}
        <Link href="/legal/privacidad">aviso de privacidad</Link>. Al
        registrarte consientes el tratamiento ahí descrito, incluidas las comunicaciones
        operativas del programa.
      </p>

      <h2>9. Vigencia</h2>
      <p>
        RZ Studio puede modificar estos términos o terminar el programa beta en cualquier momento.
      </p>
    </article>
  );
}
