import { CartItem } from "@/types/cart";

/**
 * Limite seguro de caracteres para URL do WhatsApp Web e Mobile (wa.me)
 */
export const WA_URL_SAFE_CHAR_LIMIT = 1500;

/**
 * Sanitiza o número do WhatsApp removendo espaços, traços, parênteses e o sinal '+'.
 * Ex: "+55 (11) 99999-9999" -> "5511999999999"
 */
export function sanitizeWhatsAppNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Constrói a mensagem padronizada do pedido para o WhatsApp da VLR Cabelos.
 * Lista apenas os atributos e variações reais preenchidas em cada produto.
 */
export function buildWhatsAppCartMessage(items: CartItem[]): string {
  if (!items || items.length === 0) {
    return "";
  }

  const header = "Olá! Gostaria de solicitar um orçamento dos seguintes produtos:\n\n*Meu pedido — VLR Cabelos*\n";

  const itemsList = items
    .map((item, index) => {
      let lines = `${index + 1}. ${item.productName}\n`;

      // Variações selecionadas (Comprimento, Cor, Textura etc.)
      if (item.selectedVariations) {
        Object.entries(item.selectedVariations).forEach(([key, val]) => {
          if (val && String(val).trim() !== "") {
            lines += `   - ${key}: ${val}\n`;
          }
        });
      }

      // Quantidade
      lines += `   - Quantidade: ${item.quantity} ${item.quantity > 1 ? "unidades" : "unidade"}\n`;

      return lines;
    })
    .join("\n");

  const footer = "\nGostaria de receber informações sobre disponibilidade e valores.\nAguardo o atendimento!";

  return `${header}\n${itemsList}${footer}`;
}

export interface WhatsAppLinkResult {
  url: string;
  isOverLimit: boolean;
  messageText: string;
  charCount: number;
}

/**
 * Gera o link completo para o wa.me verificando o limite de tamanho da URL.
 */
export function generateWhatsAppOrderLink(
  phone: string,
  items: CartItem[]
): WhatsAppLinkResult {
  const cleanPhone = sanitizeWhatsAppNumber(phone);
  const messageText = buildWhatsAppCartMessage(items);
  const encodedText = encodeURIComponent(messageText);
  const fullUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;

  const isOverLimit = fullUrl.length > WA_URL_SAFE_CHAR_LIMIT;

  return {
    url: isOverLimit ? `https://wa.me/${cleanPhone}` : fullUrl,
    isOverLimit,
    messageText,
    charCount: fullUrl.length,
  };
}

/**
 * Gera link direto para o WhatsApp para dúvidas ou atendimento geral.
 */
export function generateGeneralWhatsAppLink(phone: string, message?: string): string {
  const cleanPhone = sanitizeWhatsAppNumber(phone);
  const defaultText =
    message ||
    "Olá! Gostaria de tirar uma dúvida sobre os cabelos humanos da VLR Cabelos.";
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(defaultText)}`;
}
