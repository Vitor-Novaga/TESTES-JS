import { Boletim } from '../../src/utils/Boletim';

describe("Boletim.js", () => {
    let boletim;

    beforeEach(() => {
        boletim = new Boletim();
    });

    describe("adicionarNota", () => {
        test("Deve adicionar uma nota válida", () => {
            boletim.adicionarNota(8);
            expect(boletim.notas).toContain(8);
        });
        test("Deve lançar erro se nota não for número", () => {
            expect(() => boletim.adicionarNota("dez")).toThrow(TypeError);
            expect(() => boletim.adicionarNota("dez")).toThrow('não é um número válido');
        });
        test("Deve lançar erro se nota for menor que 0", () => {
            expect(() => boletim.adicionarNota(-1)).toThrow('Nota deve estar entre 0 e 10');
        });
        test("Deve lançar erro se nota for maior que 10", () => {
            expect(() => boletim.adicionarNota(11)).toThrow('Nota deve estar entre 0 e 10');
        });
    });

    describe("calcularMedia", () => {
        test("Deve retornar 0 se não houver notas", () => {
            expect(boletim.calcularMedia()).toBe(0);
        });
        test("Deve calcular a média corretamente", () => {
            boletim.adicionarNota(8);
            boletim.adicionarNota(6);
            boletim.adicionarNota(10);
            expect(boletim.calcularMedia()).toBeCloseTo(8);
        });
    });

    describe("verificarAprovacao", () => {
        test("Deve aprovar se média for igual ou maior que 7 (padrão)", () => {
            boletim.adicionarNota(8);
            boletim.adicionarNota(7);
            expect(boletim.verificarAprovacao()).toBe(true);
        });
        test("Deve reprovar se média for menor que 7 (padrão)", () => {
            boletim.adicionarNota(5);
            boletim.adicionarNota(6);
            expect(boletim.verificarAprovacao()).toBe(false);
        });
        test("Deve aprovar com média mínima customizada", () => {
            boletim.adicionarNota(6);
            boletim.adicionarNota(6);
            expect(boletim.verificarAprovacao(6)).toBe(true);
        });
        test("Deve reprovar com média mínima customizada", () => {
            boletim.adicionarNota(5);
            boletim.adicionarNota(6);
            expect(boletim.verificarAprovacao(8)).toBe(false);
        });
    });
});
