import { describe, it, expect } from "vitest";
import { buildFinderMessage, suggestProductLines } from "../hairFinder";

const names = (answers: Parameters<typeof suggestProductLines>[0]) =>
  suggestProductLines(answers).map((line) => line.name);

describe("Guia qual cabelo é pra mim", () => {
  it("sugere a linha natural para cabelo castanho liso sem método definido", () => {
    expect(names({ cor: "castanho-escuro", textura: "liso", metodo: "nao-sei" })).toEqual(["Naturais do Sul"]);
  });

  it("sugere loiros para quem tem cabelo loiro", () => {
    expect(names({ cor: "loiro", textura: "liso", metodo: "outro" })).toEqual(["Loiros do Sul"]);
  });

  it("coloca o método de aplicação em primeiro lugar", () => {
    expect(names({ cor: "loiro", textura: "liso", metodo: "fita" })).toEqual(["Na fita adesiva", "Loiros do Sul"]);
    expect(names({ cor: "castanho-claro", textura: "liso", metodo: "queratina" })).toEqual([
      "Na queratina",
      "Naturais do Sul",
    ]);
  });

  it("sugere ondulados e cacheados para cabelo com curvatura", () => {
    expect(names({ cor: "castanho-escuro", textura: "cacheado", metodo: "nao-sei" })).toEqual([
      "Ondulados e cacheados",
      "Naturais do Sul",
    ]);
  });

  it("nunca sugere mais de duas linhas", () => {
    expect(names({ cor: "loiro", textura: "ondulado", metodo: "fita" })).toHaveLength(2);
  });

  it("monta a mensagem com as respostas e as linhas", () => {
    const message = buildFinderMessage(
      { cor: "loiro", comprimento: "50-60", textura: "liso", metodo: "fita" },
      true
    );
    expect(message).toContain("festas de fim de ano");
    expect(message).toContain("*Cor do meu cabelo:* Loiro ou com luzes");
    expect(message).toContain("*Comprimento desejado:* De 50 a 60 cm");
    expect(message).toContain("*Método:* Fita adesiva");
    expect(message).toContain("*Linhas sugeridas:* Na fita adesiva, Loiros do Sul");
  });
});
