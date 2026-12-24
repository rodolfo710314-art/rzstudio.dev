import { describe, expect, it } from "vitest";
import { CONOCIMIENTO, INSTRUCCIONES } from "./conocimiento";
import { CONTACTO, PRECIOS, PROYECTOS, TRENZA_LOLA, pesos } from "./sitio";

describe("contenido del sitio", () => {
  it("el historial dibujado coincide con los conteos publicados de Lola", () => {
    const lola = PROYECTOS.find((p) => p.id === "lola")!;
    expect(TRENZA_LOLA).toMatch(/^[HAB]+$/);
    expect(TRENZA_LOLA).toHaveLength(lola.cambios!.total);
    expect(TRENZA_LOLA.replace(/H/g, "")).toHaveLength(lola.cambios!.conIA);
  });

  it("el chat conoce cada proyecto con su estado y lo que le falta", () => {
    for (const p of PROYECTOS) {
      expect(CONOCIMIENTO).toContain(p.nombre);
      expect(CONOCIMIENTO).toContain(p.estado);
      expect(CONOCIMIENTO).toContain(p.falta);
    }
  });

  it("el chat da los precios aprobados y el correo", () => {
    expect(PRECIOS.map((p) => [p.primero, p.renovacion])).toEqual([[7900, 3900], [10900, 4900]]);
    for (const p of PRECIOS) expect(CONOCIMIENTO).toContain(pesos(p.primero));
    expect(INSTRUCCIONES).toContain(CONTACTO.correo);
  });

  it("no vuelven las cifras inventadas del sitio anterior", () => {
    expect(CONOCIMIENTO).not.toMatch(/\d\s?%|satisfacción|grado bancario|usd/i);
  });
});
