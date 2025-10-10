import { Calculadora } from "/src/utils/Calculadora.js";

describe("Calculadora.js", () => {
  let calculadora;

  beforeEach(() => {
    calculadora = new Calculadora();
  });

  describe("somar", () => {
    test("Deve falhar quando o parametro for invalido - string", () => {
      const a = "batata";
      const b = "10";
      expect(() => calculadora.somar(a, b)).toThrow(TypeError);
      expect(() => calculadora.somar(a, b)).toThrow(
        /^O valor "batata" não é um número válido$/
      );
    });

    test("Deve somar 2 valores positivos", () => {
      const resultado = calculadora.somar(3, 9);
      expect(resultado).toBe(12);
    });

    test("Deve somar 2 valores negativos", () => {
      const resultado = calculadora.somar(-13, -20);
      expect(resultado).toBe(-33);
    });
  });

  describe("subtrair", () => {
    test("Deve subtrair dois valores positivos", () => {
      expect(calculadora.subtrair(10, 3)).toBe(7);
    });
    test("Deve lançar erro se parâmetro for inválido", () => {
      expect(() => calculadora.subtrair("a", 2)).toThrow(TypeError);
    });
  });

  describe("multiplicar", () => {
    test("Deve multiplicar dois valores", () => {
      expect(calculadora.multiplicar(4, 5)).toBe(20);
    });
    test("Deve lançar erro se parâmetro for inválido", () => {
      expect(() => calculadora.multiplicar(2, "b")).toThrow(TypeError);
    });
  });

  describe("dividir", () => {
    test("Deve dividir dois valores", () => {
      expect(calculadora.dividir(20, 4)).toBe(5);
    });
    test("Deve lançar erro ao dividir por zero", () => {
      expect(() => calculadora.dividir(10, 0)).toThrow("Divisão por zero não é permitida");
    });
  });

  describe("jurosSimples", () => {
    test("Deve calcular juros simples", () => {
      expect(calculadora.jurosSimples(1000, 0.05, 2)).toBe(100);
    });
  });

  describe("jurosCompostos", () => {
    test("Deve calcular juros compostos", () => {
      expect(calculadora.jurosCompostos(1000, 0.1, 2)).toBeCloseTo(1210);
    });
  });

  describe("descontoPercentual", () => {
    test("Deve aplicar desconto percentual válido", () => {
      expect(calculadora.descontoPercentual(200, 0.1)).toBe(180);
    });
    test("Deve lançar erro se percentual for maior que 1", () => {
      expect(() => calculadora.descontoPercentual(200, 1.5)).toThrow("Percentual deve estar entre 0 e 1");
    });
  });

  describe("descontoFixo", () => {
    test("Deve aplicar desconto fixo válido", () => {
      expect(calculadora.descontoFixo(100, 30)).toBe(70);
    });
    test("Deve lançar erro se desconto maior que valor", () => {
      expect(() => calculadora.descontoFixo(50, 60)).toThrow("Desconto maior que o valor");
    });
  });
});
