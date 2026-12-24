import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Cómo recolectamos, usamos y protegemos tus datos personales en rzstudio.dev",
};

export default function PrivacidadPage() {
  return (
    <article>
      <h1>
        Aviso de privacidad
      </h1>
      <p className="legal-nota">
        Versión base, en revisión por asesoría legal. Última actualización: 24 de diciembre de 2026.
      </p>

      <h2>Responsable</h2>
      <p>
        RZ Studio es responsable del tratamiento de tus datos personales. Contacto para
        cualquier tema de privacidad: <a href="mailto:rodolfog@rzstudio.dev">rodolfog@rzstudio.dev</a>.
      </p>

      <h2>Qué datos recolectamos</h2>
      <p><strong>Formulario de contacto:</strong> tu nombre, correo electrónico, el enlace de tu sitio si lo escribes y el mensaje que nos envíes.</p>
      <p>
        <strong>Programa beta (laboratorio Simbiosis):</strong> tu nombre, correo, el perfil que
        selecciones, tu dirección IP y las fechas en que descargas, activas y usas la aplicación de prueba.
      </p>
      <p>
        <strong>Chat con IA:</strong> el contenido de tus mensajes se procesa para generarte una
        respuesta; no almacenamos tus conversaciones. Tu IP se usa temporalmente solo para prevenir abuso.
      </p>
      <p>
        <strong>No recolectamos:</strong> datos de pago, datos sensibles, ubicación, contactos ni
        archivos de tu dispositivo. No usamos cookies de rastreo publicitario.
      </p>

      <h2>Para qué los usamos</h2>
      <p>
        Responder tus solicitudes y darles seguimiento; gestionar tu acceso al programa beta
        (entrega del binario, periodo de prueba, avisos de expiración y solicitudes de
        retroalimentación); mantener la seguridad de la plataforma; y generar métricas internas
        agregadas que no te identifican.
      </p>

      <h2>Con quién compartimos datos</h2>
      <p>
        No vendemos tus datos. Usamos proveedores que los procesan por cuenta nuestra:
        Google Cloud (infraestructura y base de datos), Anthropic (procesamiento de los
        mensajes que escribes en el chat) y Resend (correos operativos). Estos proveedores procesan
        datos en Estados Unidos.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes solicitar acceso, rectificación, cancelación u oposición (derechos ARCO), así
        como revocar tu consentimiento, escribiendo a{" "}
        <a href="mailto:rodolfog@rzstudio.dev">rodolfog@rzstudio.dev</a>.
      </p>

      <h2>Seguridad</h2>
      <p>
        Protegemos tus datos con cifrado en tránsito (HTTPS), controles de acceso administrativo,
        limitación de intentos de acceso y tokens de un solo uso no adivinables para la
        distribución de binarios beta.
      </p>

      <h2>Menores de edad</h2>
      <p>Nuestros servicios, incluido el programa beta, están dirigidos a mayores de 18 años.</p>

      <h2>Cambios a este aviso</h2>
      <p>Publicaremos cualquier cambio en esta misma página indicando la fecha de Última actualización.</p>
    </article>
  );
}
