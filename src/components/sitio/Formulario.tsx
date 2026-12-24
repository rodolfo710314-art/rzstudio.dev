"use client";

import { useState, type FormEvent } from "react";
import { CONTACTO } from "@/content/sitio";

type Estado = { tipo: "listo" | "enviando" | "enviado" } | { tipo: "error"; texto: string };

export function Formulario() {
  const [estado, setEstado] = useState<Estado>({ tipo: "listo" });

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setEstado({ tipo: "enviando" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: d.get("nombre"),
          email: d.get("email"),
          sitio: d.get("sitio"),
          mensaje: d.get("mensaje"),
          consent: d.get("consent") === "on",
        }),
      });
      if (r.ok) return setEstado({ tipo: "enviado" });
      const { error } = await r.json();
      setEstado({ tipo: "error", texto: error });
    } catch {
      setEstado({ tipo: "error", texto: `No hay conexión. Escríbenos a ${CONTACTO.correo}.` });
    }
  }

  if (estado.tipo === "enviado") {
    return (
      <p className="form-enviado" role="status">
        Recibimos tu mensaje. Te respondemos al correo que escribiste.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={enviar}>
      <label htmlFor="nombre">Tu nombre</label>
      <input id="nombre" name="nombre" required autoComplete="name" maxLength={120} />
      <label htmlFor="email">Tu correo</label>
      <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
      <label htmlFor="sitio">Enlace de tu sitio web (si tienes)</label>
      <input id="sitio" name="sitio" inputMode="url" autoComplete="url" maxLength={300} placeholder="minegocio.com" />
      <label htmlFor="mensaje">¿Qué necesitas?</label>
      <textarea id="mensaje" name="mensaje" required rows={4} maxLength={4000} />
      <label className="form-permiso">
        <input type="checkbox" name="consent" required />
        <span>
          Acepto el <a href="/legal/privacidad">aviso de privacidad</a>.
        </span>
      </label>
      {estado.tipo === "error" && <p className="form-error" role="alert">{estado.texto}</p>}
      <button type="submit" className="boton" disabled={estado.tipo === "enviando"}>
        {estado.tipo === "enviando" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
