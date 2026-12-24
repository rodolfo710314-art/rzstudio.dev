// Lo que cada alojamiento puede ofrecer. Las páginas son estáticas, así que se
// decide al compilar: tras agregar una variable en Vercel hay que volver a desplegar.
// Cloud Run lee sus variables al arrancar, por eso ahí no se oculta nada.
type Entorno = Record<string, string | undefined>;

export function despliegue(env: Entorno) {
  const vercel = env.VERCEL === "1";
  return {
    url:
      vercel && env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://rzstudio.dev",
    hayChat: !vercel || !!env.ANTHROPIC_API_KEY,
    hayFormulario: !vercel || env.RZ_STORAGE === "firestore" || !!(env.RESEND_API_KEY && env.EMAIL_FROM),
  };
}

export const DESPLIEGUE = despliegue(process.env);
