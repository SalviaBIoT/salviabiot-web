import { describe, expect, it } from "vitest";
import { formatearEdad, formatearHoras, notaHorasDeclaradas, rotuloEstadoInbeersa } from "../horasOperacion";

describe("horasOperacion", () => {
  it("formatea la antigüedad", () => {
    expect(formatearEdad(30)).toBe("hace un momento");
    expect(formatearEdad(40 * 60)).toBe("hace 40 min");
    expect(formatearEdad(5 * 3600)).toBe("hace 5 h");
    expect(formatearEdad(4 * 86400)).toBe("hace 4 días");
    expect(formatearEdad(null)).toBe("sin fecha");
  });
  it("formatea las horas con un decimal", () => {
    expect(formatearHoras(158.1)).toContain("158");
    expect(formatearHoras(158.1)).toMatch(/h$/);
  });
  it("rotula el estado de InBeersa sin afirmar de más", () => {
    expect(rotuloEstadoInbeersa("en_marcha")).toBe("en marcha");
    expect(rotuloEstadoInbeersa("sin_confirmar")).toBe("última confirmación");
    expect(rotuloEstadoInbeersa("revisar")).toBe("cifra en verificación");
    expect(rotuloEstadoInbeersa(undefined)).toBe("última confirmación");
  });
  it("avisa de las horas declaradas solo si las hay", () => {
    expect(notaHorasDeclaradas(55.86)).toContain("declaradas");
    expect(notaHorasDeclaradas(0)).toBeNull();
    expect(notaHorasDeclaradas(undefined)).toBeNull();
  });
});
