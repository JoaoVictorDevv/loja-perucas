const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizePlainText(value: unknown, maxLength = 200): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARACTERS, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function isSafeProductSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 100;
}

export function isAllowedRemoteImage(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "images.unsplash.com";
  } catch {
    return false;
  }
}

export function getSafeInternalHref(value: unknown, fallback = "/catalogo"): string {
  if (typeof value !== "string") return fallback;
  const href = value.trim();
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\")) {
    return fallback;
  }
  return href.slice(0, 512);
}

export function getSafeTrackingId(value: string, type: "meta" | "google"): string {
  const normalized = value.trim();
  const pattern = type === "meta" ? /^\d{5,20}$/ : /^(?:G|AW)-[A-Z0-9]{6,20}$/;
  return pattern.test(normalized) ? normalized : "";
}
