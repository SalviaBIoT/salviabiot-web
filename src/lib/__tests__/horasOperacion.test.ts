import { describe, expect, it } from "vitest";
import { formatearEdad, formatearHoras } from "../horasOperacion";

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
});
