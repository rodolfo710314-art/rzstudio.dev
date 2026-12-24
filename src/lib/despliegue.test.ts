import { describe, expect, it } from "vitest";
import { despliegue } from "./despliegue";

describe("despliegue", () => {
  it("fuera de Vercel muestra todo y usa el dominio propio", () => {
    expect(despliegue({})).toEqual({ url: "https://rzstudio.dev", hayChat: true, hayFormulario: true });
  });

  it("en Vercel oculta lo que no tiene con qué responder", () => {
    const base = { VERCEL: "1", VERCEL_PROJECT_PRODUCTION_URL: "ejemplo.vercel.app" };
    expect(despliegue(base)).toEqual({ url: "https://ejemplo.vercel.app", hayChat: false, hayFormulario: false });
    expect(despliegue({ ...base, ANTHROPIC_API_KEY: "x" }).hayChat).toBe(true);
    expect(despliegue({ ...base, RESEND_API_KEY: "x" }).hayFormulario).toBe(false);
    expect(despliegue({ ...base, RESEND_API_KEY: "x", EMAIL_FROM: "y" }).hayFormulario).toBe(true);
  });
});
