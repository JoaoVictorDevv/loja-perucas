import { sanitizePlainText } from "./security";

export const WHOLESALE_PROFILES = [
  "Salão de beleza",
  "Cabeleireira autônoma",
  "Revenda de cabelos",
  "Outro",
] as const;

export interface WholesaleRequest {
  name: string;
  business?: string;
  city: string;
  profile: string;
  interests: string[];
  notes?: string;
}

/**
 * Monta a mensagem de pedido de tabela de atacado enviada ao WhatsApp.
 * Nada é salvo pelo site: os dados vão apenas no texto da conversa.
 */
export function buildWholesaleMessage(request: WholesaleRequest): string {
  const name = sanitizePlainText(request.name, 80);
  const business = sanitizePlainText(request.business, 80);
  const city = sanitizePlainText(request.city, 80);
  const profile = WHOLESALE_PROFILES.includes(request.profile as (typeof WHOLESALE_PROFILES)[number])
    ? request.profile
    : "Outro";
  const interests = request.interests
    .map((interest) => sanitizePlainText(interest, 60))
    .filter(Boolean)
    .slice(0, 10);
  const notes = sanitizePlainText(request.notes, 300);

  const lines = [
    "Olá! Gostaria de receber a *tabela de atacado* da VLR Cabelos.",
    "",
    `*Nome:* ${name || "—"}`,
  ];
  if (business) lines.push(`*Salão/empresa:* ${business}`);
  lines.push(`*Cidade:* ${city || "—"}`);
  lines.push(`*Perfil:* ${profile}`);
  if (interests.length > 0) lines.push(`*Tenho interesse em:* ${interests.join(", ")}`);
  if (notes) lines.push(`*Observações:* ${notes}`);

  return lines.join("\n");
}
