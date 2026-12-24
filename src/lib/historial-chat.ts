import type Anthropic from "@anthropic-ai/sdk";

export const MAX_LETRAS = 1000;
const MAX_TURNOS = 10;

/** Conserva solo turnos válidos, alternados y que empiecen por el visitante. */
export function limpiarHistorial(crudo: unknown): Anthropic.MessageParam[] {
  if (!Array.isArray(crudo)) return [];
  const turnos: Anthropic.MessageParam[] = [];
  for (const t of crudo.slice(-MAX_TURNOS)) {
    if (!t || typeof t.content !== "string" || !t.content.trim()) continue;
    const espera = turnos.length % 2 === 0 ? "user" : "assistant";
    if (t.role !== espera) continue;
    turnos.push({ role: espera, content: t.content.slice(0, MAX_LETRAS * 2) });
  }
  if (turnos.length % 2) turnos.pop();
  return turnos;
}
