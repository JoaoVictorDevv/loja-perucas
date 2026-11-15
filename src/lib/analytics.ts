/**
 * Módulo de Analytics & Pixels de Anúncios (Meta Ads + Google Ads / GA4)
 * Otimizado para CRO (Conversion Rate Optimization) e rastreamento de leads.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

import { getSafeTrackingId } from "@/lib/security";

export const META_PIXEL_ID = getSafeTrackingId(
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  "meta"
);
export const GOOGLE_TAG_ID = getSafeTrackingId(
  process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "",
  "google"
);

/**
 * Dispara evento de conversão tanto no Meta Pixel quanto no Google Ads/GA4 de forma segura.
 */
export function trackConversionEvent(
  eventName: "Contact" | "AddToCart" | "InitiateCheckout" | "ViewContent" | "Lead",
  params?: Record<string, string | number | boolean | null | undefined>
) {
  if (typeof window === "undefined") return;

  // 1. Rastreamento Meta Pixel (Facebook Ads)
  if (typeof window.fbq === "function") {
    try {
      window.fbq("track", eventName, params || {});
    } catch (err) {
      console.warn("Falha ao registrar evento no Meta Pixel:", err);
    }
  }

  // 2. Rastreamento Google Ads / Google Tag
  if (typeof window.gtag === "function") {
    try {
      let googleEvent = "event";
      switch (eventName) {
        case "Contact":
        case "Lead":
          googleEvent = "generate_lead";
          break;
        case "AddToCart":
          googleEvent = "add_to_cart";
          break;
        case "InitiateCheckout":
          googleEvent = "begin_checkout";
          break;
        case "ViewContent":
          googleEvent = "view_item";
          break;
        default:
          googleEvent = eventName;
      }

      window.gtag("event", googleEvent, {
        send_to: GOOGLE_TAG_ID || undefined,
        ...params,
      });
    } catch (err) {
      console.warn("Falha ao registrar evento no Google Tag:", err);
    }
  }

  // Log de desenvolvimento para auditoria de CRO
  if (process.env.NODE_ENV === "development") {
    console.log(`[CRO Tracking] Evento "${eventName}" disparado com parâmetros:`, params);
  }
}
