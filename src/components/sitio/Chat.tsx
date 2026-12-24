"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { PREGUNTAS } from "@/content/preguntas";
import { CONTACTO } from "@/content/sitio";

interface Turno {
  role: "user" | "assistant";
  content: string;
  falla?: boolean;
}

export function Chat() {
  const [abierto, setAbierto] = useState(false);
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [texto, setTexto] = useState("");
  const [esperando, setEsperando] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (abierto) campo.current?.focus();
  }, [abierto]);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight });
  }, [turnos, esperando]);

  function cerrar() {
    setAbierto(false);
    boton.current?.focus();
  }

  async function preguntar(pregunta: string) {
    const message = pregunta.trim();
    if (!message || esperando) return;
    // Un error no es una respuesta: ni él ni su pregunta vuelven al modelo.
    const history = turnos
      .filter((t, i) => !t.falla && !turnos[i + 1]?.falla)
      .map(({ role, content }) => ({ role, content }));
    setTurnos((t) => [...t, { role: "user", content: message }]);
    setTexto("");
    setEsperando(true);
    let respuesta: Turno;
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const d = await r.json();
      respuesta = r.ok
        ? { role: "assistant", content: d.reply }
        : { role: "assistant", content: d.error, falla: true };
    } catch {
      respuesta = {
        role: "assistant",
        content: `No hay conexión con el chat. Escríbenos a ${CONTACTO.correo}.`,
        falla: true,
      };
    }
    setTurnos((t) => [...t, respuesta]);
    setEsperando(false);
  }

  function enviar(e: FormEvent) {
    e.preventDefault();
    void preguntar(texto);
  }

  return (
    <div className="chat" onKeyDown={(e) => e.key === "Escape" && abierto && cerrar()}>
      <button ref={boton} type="button" className="chat-boton" aria-expanded={abierto} aria-controls="chat-panel" onClick={() => (abierto ? cerrar() : setAbierto(true))}>
        {abierto ? "Cerrar chat" : "Pregúntale a la IA"}
      </button>
      <section id="chat-panel" className="chat-panel" aria-label="Chat de dudas" hidden={!abierto}>
        <div className="chat-lista" ref={lista} role="log" aria-live="polite">
          <p className="chat-ia">
            Soy una IA y respondo dudas sobre RZ Studio con lo que está escrito en este sitio. No compartas datos personales.
          </p>
          {turnos.length === 0 && (
            <div className="chat-sugerencias">
              {PREGUNTAS.map((p) => (
                <button key={p} type="button" onClick={() => preguntar(p)}>
                  {p}
                </button>
              ))}
            </div>
          )}
          {turnos.map((t, i) => (
            <p key={i} className={t.falla ? "chat-falla" : t.role === "user" ? "chat-persona" : "chat-ia"}>
              {t.content}
            </p>
          ))}
          {esperando && <p className="chat-ia">Buscando la respuesta…</p>}
        </div>
        <form onSubmit={enviar}>
          <label htmlFor="chat-campo" className="oculto">Tu pregunta</label>
          <input id="chat-campo" ref={campo} value={texto} maxLength={1000} autoComplete="off" placeholder="Escribe tu pregunta" onChange={(e) => setTexto(e.target.value)} />
          <button type="submit" disabled={esperando || !texto.trim()}>Preguntar</button>
        </form>
      </section>
    </div>
  );
}
