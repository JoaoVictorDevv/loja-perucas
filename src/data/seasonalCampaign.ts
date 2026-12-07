/**
 * Campanha sazonal do varejo — Festas de fim de ano.
 *
 * Para desligar o tema de festas, mude `enabled` para false ou ajuste `endsAt`.
 * Depois da data final, o site volta sozinho aos textos permanentes do varejo.
 * Nenhum prazo de entrega ou desconto é prometido aqui: prazos e valores são
 * sempre combinados no atendimento pelo WhatsApp.
 */
export interface SeasonalEvent {
  name: string;
  /** Data no formato AAAA-MM-DD (horário de Brasília). */
  date: string;
}

export const SEASONAL_CAMPAIGN = {
  enabled: true,
  /** Último dia em que o tema de festas aparece (inclusive). */
  endsAt: "2027-01-01",
  events: [
    { name: "Natal", date: "2026-12-25" },
    { name: "Réveillon", date: "2026-12-31" },
  ] as SeasonalEvent[],
  announcement: "Especial festas: chegue linda ao Natal e ao Réveillon",
} as const;

function toDayStart(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00-03:00`).getTime();
}

/** Indica se o tema de festas deve aparecer na data informada. */
export function isSeasonalCampaignActive(now: Date = new Date()): boolean {
  if (!SEASONAL_CAMPAIGN.enabled) return false;
  return now.getTime() < toDayStart(SEASONAL_CAMPAIGN.endsAt) + 24 * 60 * 60 * 1000;
}

/** Próxima data festiva e quantos dias faltam (0 = é hoje). */
export function getNextSeasonalEvent(
  now: Date = new Date()
): { name: string; daysLeft: number } | null {
  const msPerDay = 24 * 60 * 60 * 1000;
  for (const event of SEASONAL_CAMPAIGN.events) {
    const start = toDayStart(event.date);
    if (now.getTime() < start + msPerDay) {
      const daysLeft = Math.max(0, Math.ceil((start - now.getTime()) / msPerDay));
      return { name: event.name, daysLeft };
    }
  }
  return null;
}
