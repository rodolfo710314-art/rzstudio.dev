// @vitest-environment node
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// El directorio se lee al cargar el módulo, por eso se fija antes de importarlo.
const dir = mkdtempSync(path.join(tmpdir(), "contacto-"));
process.env.RZ_DATA_DIR = dir;
const { POST } = await import("./route");

let n = 0;
const valido = { nombre: "Prueba", email: "prueba@example.com", sitio: "example.com", mensaje: "Hola", consent: true };
const enviar = (body: unknown) =>
  POST(
    new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": `10.1.0.${++n}` },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "");
});
afterEach(() => {
  vi.unstubAllEnvs();
});

describe("POST /api/contact", () => {
  it("exige datos completos y permiso", async () => {
    for (const cambio of [{ nombre: "" }, { email: "x" }, { mensaje: "" }, { consent: false }, { mensaje: "a".repeat(4001) }]) {
      expect((await enviar({ ...valido, ...cambio })).status).toBe(400);
    }
    expect((await enviar(null)).status).toBe(400);
  });

  it("guarda el mensaje con el enlace del sitio", async () => {
    expect((await enviar(valido)).status).toBe(200);
    const [lead] = JSON.parse(readFileSync(path.join(dir, "contact-leads.json"), "utf8"));
    expect(lead).toMatchObject(valido);
  });

  it("en producción sin correo ni almacén permanente no finge haberlo recibido", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RZ_DATA_DIR", undefined);
    expect((await enviar(valido)).status).toBe(503);
  });
});
