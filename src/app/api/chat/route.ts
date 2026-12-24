import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { INSTRUCCIONES } from "@/content/conocimiento";
import { CONTACTO } from "@/content/sitio";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import { limpiarHistorial, MAX_LETRAS } from "@/lib/historial-chat";
import { getActiveKey } from "@/lib/runtime-key";
import { getDailyTokens, recordUsage } from "@/lib/usage";

const MODELO = process.env.RZ_CHAT_MODEL ?? "claude-haiku-5-5";
const TOPE_DIARIO = Number(process.env.RZ_CHAT_DAILY_TOKEN_CAP) || 150_000;
const PROYECTO = "chat-publico";

// Respaldo del tope: si el registro de consumo falla, este contador sigue
// frenando el gasto de esta instancia.
const local = { dia: "", tokens: 0 };

function sumarLocal(tokens: number) {
  const hoy = new Date().toISOString().slice(0, 10);
  if (local.dia !== hoy) Object.assign(local, { dia: hoy, tokens: 0 });
  local.tokens += tokens;
  return local.tokens;
}

const falla = (error: string, status: number, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers });

const noDisponible = () =>
  falla(`El chat no está disponible ahora. Escríbenos a ${CONTACTO.correo}.`, 503);

export async function POST(req: NextRequest) {
  const limite = checkRateLimit(`chat:${clientIp(req)}`, 10, 60_000);
  if (!limite.allowed) {
    return falla("Son muchos mensajes seguidos. Espera un minuto.", 429, {
      "Retry-After": String(limite.retryAfterSeconds),
    });
  }

  const cuerpo = await req.json().catch(() => null);
  const mensaje = typeof cuerpo?.message === "string" ? cuerpo.message.trim() : "";
  if (!mensaje) return falla("Escribe una pregunta.", 400);
  if (mensaje.length > MAX_LETRAS) return falla(`Usa menos de ${MAX_LETRAS} letras.`, 400);

  try {
    const apiKey = await getActiveKey();
    if (!apiKey) return noDisponible();

    if (Math.max(await getDailyTokens(PROYECTO), sumarLocal(0)) >= TOPE_DIARIO) {
      return falla(`El chat llegó a su límite de hoy. Escríbenos a ${CONTACTO.correo}.`, 503);
    }

    const cliente = new Anthropic({ apiKey, timeout: 30_000, maxRetries: 1 });
    const r = await cliente.messages.create({
      model: MODELO,
      max_tokens: 2000,
      output_config: { effort: "low" },
      system: [{ type: "text", text: INSTRUCCIONES, cache_control: { type: "ephemeral" } }],
      messages: [...limpiarHistorial(cuerpo.history), { role: "user", content: mensaje }],
    });

    const entrada =
      r.usage.input_tokens + (r.usage.cache_read_input_tokens ?? 0) + (r.usage.cache_creation_input_tokens ?? 0);
    sumarLocal(entrada + r.usage.output_tokens);
    await recordUsage({
      projectId: PROYECTO,
      agent: "chat",
      model: r.model,
      inputTokens: entrada,
      outputTokens: r.usage.output_tokens,
    }).catch((e) => console.error("[chat] consumo sin registrar:", e));

    const texto = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
    if (r.stop_reason === "refusal" || !texto) {
      return NextResponse.json({ reply: `Esa pregunta no la puedo responder aquí. Escríbenos a ${CONTACTO.correo}.` });
    }
    return NextResponse.json({ reply: texto });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) console.error("[chat] límite de Anthropic:", e.message);
    else if (e instanceof Anthropic.APIError) console.error("[chat] Anthropic respondió", e.status, e.message);
    else console.error("[chat]", e);
    return noDisponible();
  }
}
