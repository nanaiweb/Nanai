export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  })
    .format(safe)
    .replace(/\u00a0/g, "");
}

export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("54")) return digits;
  if (digits.startsWith("0")) return `549${digits.slice(1)}`;
  return `549${digits}`;
}

export function buildWhatsAppUrl(
  rawPhone: string,
  defaultMessage?: string,
): string {
  const digits = normalizePhoneDigits(rawPhone);
  if (!digits) return "https://wa.me/";
  const base = `https://wa.me/${digits}`;
  if (!defaultMessage?.trim()) return base;
  return `${base}?text=${encodeURIComponent(defaultMessage.trim())}`;
}

export function normalizeSocialUrl(
  platform: "instagram" | "tiktok",
  rawValue: string,
): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const handle = trimmed.replace(/^@+/, "").replace(/^\/+/, "");
  if (!handle) return null;

  return platform === "tiktok"
    ? `https://www.tiktok.com/@${handle}`
    : `https://www.instagram.com/${handle}`;
}
