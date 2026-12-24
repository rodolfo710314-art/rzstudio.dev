// Formulario de contacto: guarda el mensaje y lo reenvía a CONTACT_EMAIL con Resend.
// Solo responde "ok" si quedó en un almacén permanente o salió por correo. En producción, el disco
// de Cloud Run se borra al reiniciar, así que guardar ahí no cuenta como recibido.

import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { docSet, firestoreEnabled } from "@/lib/db";
import { isPersistentStorage } from "@/lib/jstore";
import { sendEmail, emailConfigured } from "@/lib/email";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "rodolfog@rzstudio.dev";

export interface ContactLead {
  id:        string;
  nombre:    string;
  email:     string;
  sitio:     string;
  mensaje:   string;
  consent:   boolean;
  emailed:   boolean;
  createdAt: string;
}

export async function POST(req: NextRequest) {
  // Anti-spam: 3 envíos por minuto por IP
  const ip = clientIp(req);
  const rate = checkRateLimit(`contact:${ip}`, 3, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Son muchos envíos seguidos. Espera un minuto." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const body = await req.json().catch(() => ({}));
  const campo = (valor: unknown, max: number) =>
    typeof valor === "string" ? valor.trim().slice(0, max) : "";
  const nombre  = campo(body?.nombre, 120).replace(/\s+/g, " ");
  const email   = campo(body?.email, 200);
  const sitio   = campo(body?.sitio, 300);
  const mensaje = campo(body?.mensaje, 4001);
  const consent = body?.consent === true;

  if (!nombre || !email || !mensaje) {
    return NextResponse.json({ error: "Escribe tu nombre, tu correo y tu mensaje." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Revisa tu correo: le falta algo." }, { status: 400 });
  }
  if (mensaje.length > 4000) {
    return NextResponse.json({ error: "Tu mensaje es muy largo. Usa menos de 4000 letras." }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json(
      { error: "Acepta el aviso de privacidad para enviar." },
      { status: 400 },
    );
  }

  // Reenvío por correo (si Resend está activo)
  let emailed = false;
  if (emailConfigured()) {
    emailed = await sendEmail(
      CONTACT_EMAIL,
      `[rzstudio] nuevo contacto: ${nombre}`,
      `> NUEVO PROSPECTO — FORMULARIO DE CONTACTO
> =========================================

nombre:  ${nombre}
email:   ${email}
sitio:   ${sitio || "no lo escribió"}
fecha:   ${new Date().toLocaleString("es-MX")}

mensaje:
${mensaje}

-- rzstudio // contacto web`,
    );
  }

  const lead: ContactLead = {
    id: randomUUID(),
    nombre,
    email,
    sitio,
    mensaje,
    consent,
    emailed,
    createdAt: new Date().toISOString(),
  };
  let guardado = false;
  try {
    await docSet("contact-leads", lead);
    guardado = firestoreEnabled() || isPersistentStorage() || process.env.NODE_ENV !== "production";
  } catch (e) {
    console.error("[contacto] no se pudo guardar:", e);
  }

  if (!guardado && !emailed) {
    return NextResponse.json(
      { error: `No pudimos recibir tu mensaje. Escríbenos a ${CONTACT_EMAIL}.` },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
