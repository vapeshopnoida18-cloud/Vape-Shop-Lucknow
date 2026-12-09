const CANONICAL_SITE_URL = "https://www.vapeshopslucknow.com";

function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return CANONICAL_SITE_URL;

  const normalized = raw.replace(/\/+$/, "");
  // Prevent legacy domain typo (missing 's') or redirecting non-www/http origins from breaking sitemap/canonicals.
  if (
    normalized.includes("vapeshoplucknow.com") ||
    normalized === "https://vapeshopslucknow.com" ||
    normalized === "http://vapeshopslucknow.com" ||
    normalized === "http://www.vapeshopslucknow.com"
  ) {
    return CANONICAL_SITE_URL;
  }

  return normalized;
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Vape Shop Lucknow";
export const WHATSAPP_NUMBER = "919829593886";
export const WHATSAPP_E164 = "+91-9829593886";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
