import { describe, it, expect } from "vitest";
import { buildWholesaleMessage } from "../wholesale";
import { getNextSeasonalEvent, isSeasonalCampaignActive } from "../../data/seasonalCampaign";

describe("Pedido de tabela de atacado", () => {
  it("inclui os dados preenchidos na mensagem", () => {
    const message = buildWholesaleMessage({
      name: "Ana",
      business: "Studio Ana",
      city: "Petrópolis/RJ",
      profile: "Salão de beleza",
      interests: ["Loiros do Sul", "Na fita adesiva"],
      notes: "Quero começar com poucos lotes",
    });
    expect(message).toContain("tabela de atacado");
    expect(message).toContain("*Nome:* Ana");
    expect(message).toContain("*Salão/empresa:* Studio Ana");
    expect(message).toContain("*Cidade:* Petrópolis/RJ");
    expect(message).toContain("*Perfil:* Salão de beleza");
    expect(message).toContain("Loiros do Sul, Na fita adesiva");
    expect(message).toContain("Quero começar com poucos lotes");
  });

  it("omite campos opcionais vazios e troca perfis desconhecidos por Outro", () => {
    const message = buildWholesaleMessage({
      name: "Bia",
      city: "Curitiba",
      profile: "<script>",
      interests: [],
    });
    expect(message).not.toContain("Salão/empresa");
    expect(message).not.toContain("Tenho interesse");
    expect(message).toContain("*Perfil:* Outro");
  });

  it("limita o tamanho dos campos", () => {
    const message = buildWholesaleMessage({
      name: "x".repeat(500),
      city: "y",
      profile: "Outro",
      interests: [],
    });
    expect(message).not.toContain("x".repeat(81));
  });
});

describe("Campanha de festas", () => {
  it("fica ativa em dezembro e desliga depois de 1º de janeiro", () => {
    expect(isSeasonalCampaignActive(new Date("2026-12-07T12:00:00-03:00"))).toBe(true);
    expect(isSeasonalCampaignActive(new Date("2027-01-01T20:00:00-03:00"))).toBe(true);
    expect(isSeasonalCampaignActive(new Date("2027-01-02T08:00:00-03:00"))).toBe(false);
  });

  it("conta os dias até o Natal e depois até o Réveillon", () => {
    expect(getNextSeasonalEvent(new Date("2026-12-07T12:00:00-03:00"))).toEqual({ name: "Natal", daysLeft: 18 });
    expect(getNextSeasonalEvent(new Date("2026-12-25T10:00:00-03:00"))).toEqual({ name: "Natal", daysLeft: 0 });
    expect(getNextSeasonalEvent(new Date("2026-12-26T10:00:00-03:00"))).toEqual({ name: "Réveillon", daysLeft: 5 });
    expect(getNextSeasonalEvent(new Date("2027-01-01T10:00:00-03:00"))).toBeNull();
  });
});
