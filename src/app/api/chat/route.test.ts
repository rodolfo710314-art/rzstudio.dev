// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";

let n = 0;
const pedir = (body: unknown, ip = `10.0.0.${++n}`) =>
  POST(
    new NextRequest("http://localhost/api/chat", {
      method: "POST",
      headers: { "x-forwarded-for": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

afterEach(() => vi.unstubAllEnvs());

describe("POST /api/chat", () => {
  it("rechaza preguntas vacías, mal formadas o muy largas", async () => {
    for (const b of [{}, { message: "  " }, { message: 7 }, "no es json", { message: "a".repeat(1001) }]) {
      expect((await pedir(b)).status).toBe(400);
    }
  });

  it("sin clave dice que no está disponible y no simula una respuesta", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const r = await pedir({ message: "¿Cuánto cuesta?" });
    const d = await r.json();
    expect(r.status).toBe(503);
    expect(d.reply).toBeUndefined();
    expect(d.error).toContain("rodolfog@rzstudio.dev");
  }, 30_000);

  it("frena la ráfaga de una misma dirección", async () => {
    const estados = [];
    for (let i = 0; i < 11; i++) estados.push((await pedir({}, "10.9.9.9")).status);
    expect(estados.at(-1)).toBe(429);
  });
});
