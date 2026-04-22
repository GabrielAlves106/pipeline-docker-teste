import { soma } from "../../src/utils/math.js";

describe("utils/math - soma()", () => {
  test("deve somar dois números positivos", () => {
    expect(soma(2, 3)).toBe(5);
  });

  test("deve somar número positivo com negativo", () => {
    expect(soma(10, -4)).toBe(6);
  });

  test("deve somar dois números negativos", () => {
    expect(soma(-2, -3)).toBe(-5);
  });

  test("deve retornar 0 ao somar zero com zero", () => {
    expect(soma(0, 0)).toBe(0);
  });

  test("deve somar números decimais", () => {
    expect(soma(1.5, 2.5)).toBeCloseTo(4);
  });
});
