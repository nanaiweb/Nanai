import type { SiteData } from "./types";

export const SITE_META = {
  brandName: "Nanai · Terapia Manual",
  shortName: "Nanai",
  lang: "es-AR",
  locale: "es_AR",
  themeColor: "#554071",
  defaultTitle: "Nanai · Terapia Manual | Masajes y Bienestar en Villa Tesei",
  defaultDescription:
    "Un espacio para recibir lo que tu cuerpo necesita. Masajes relajantes, descontracturantes, packs 2x1 y productos de bienestar en Villa Tesei.",
} as const;

export function buildSiteJsonLd(
  siteUrl: URL | undefined,
  data: SiteData,
): Record<string, unknown> {
  const url = siteUrl?.href;
  const reviewCount = data.reviews.length;
  const avgRating =
    reviewCount > 0
      ? Number(
          (
            data.reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
          ).toFixed(1),
        )
      : 5;

  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: SITE_META.brandName,
    description: SITE_META.defaultDescription,
    ...(url ? { url } : {}),
    telephone: `+${data.contact.whatsappPhone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.contact.address,
      addressLocality: "Villa Tesei",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    sameAs: data.contact.socialLinks.map((s) => s.href),
    ...(reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount,
          },
        }
      : {}),
  };
}

export function serializeJsonLd(jsonLd: Record<string, unknown>): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}
