import type {
  ContactInfo,
  MassagePack,
  MassageService,
  ProductImage,
  ServiceIconKey,
  SiteConfigData,
  SocialLink,
  StoreProduct,
} from "@data/types";
import {
  buildWhatsAppUrl,
  formatCurrency,
  normalizePhoneDigits,
  normalizeSocialUrl,
} from "@data/contact";
import { FALLBACK_SITE_DATA } from "@data/fallback";
import { extractText, pickField, resolveAssetUrl } from "./client";
import { CONTENTFUL_SCHEMA } from "./schema";

export interface RawEntry {
  sys: { id: string };
  fields: Record<string, unknown>;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Hola Valentina! Quería consultar por un turno en Nanai.";

function normalizeServiceIcon(raw: unknown): ServiceIconKey {
  const value = extractText(raw).toLowerCase();
  if (value.includes("descontract")) return "descontracturante";
  if (value.includes("completo") || value.includes("full")) {
    return "cuerpoCompleto";
  }
  return "relajante";
}

function parsePositiveNumber(raw: unknown): number | null {
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  if (typeof raw === "string") {
    const normalized = raw.trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
    const parsed = Number(normalized);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function formatMinutesLabel(minutes: number): string {
  return minutes === 1 ? "1 minuto" : `${minutes} minutos`;
}

function formatHoursLabel(hours: number): string {
  return hours === 1 ? "1 hora" : `${hours} horas`;
}

/**
 * Formatea la duración combinando `duracion` (horas) y `duracionEnMinutos`.
 * - Si vienen ambos, se suman (incluso si `duracionEnMinutos` es > 60).
 * - Si viene solo horas, muestra horas (o horas y minutos si es fraccionario).
 * - Si viene solo minutos, muestra minutos ("X minutos").
 * - Si no viene ninguno, devuelve "".
 */
export function formatDuration(rawHours: unknown, rawMinutes?: unknown): string {
  const hours = parsePositiveNumber(rawHours);
  const minutes = parsePositiveNumber(rawMinutes);

  // Ambos presentes: sumar todo en minutos y mostrar horas y/o minutos.
  if (hours !== null && minutes !== null) {
    const totalMinutes = Math.round(hours * 60) + Math.round(minutes);
    const totalHours = Math.floor(totalMinutes / 60);
    const remMinutes = totalMinutes % 60;
    if (totalHours === 0) return formatMinutesLabel(remMinutes);
    if (remMinutes === 0) return formatHoursLabel(totalHours);
    return `${formatHoursLabel(totalHours)} y ${formatMinutesLabel(remMinutes)}`;
  }

  // Solo minutos.
  if (minutes !== null) {
    return formatMinutesLabel(Math.round(minutes));
  }

  // Solo horas (numérico o string numérico).
  if (hours !== null) {
    const totalMinutes = Math.round(hours * 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const remMinutes = totalMinutes % 60;
    if (totalHours === 0) return formatMinutesLabel(remMinutes);
    if (remMinutes === 0) return formatHoursLabel(totalHours);
    return `${formatHoursLabel(totalHours)} y ${formatMinutesLabel(remMinutes)}`;
  }

  // Respaldo si `duracion` es texto libre (ej. "90 min").
  return extractText(rawHours);
}

/**
 * Resuelve el Asset del icono desde el Entry referenciado (`iconos`) o
 * directamente si fuera un Asset.
 */
function resolveIconEntry(raw: unknown): {
  iconUrl: string;
  iconKey: ServiceIconKey;
} {
  if (raw && typeof raw === "object") {
    const entry = raw as { fields?: Record<string, unknown> };
    if (entry.fields) {
      const iconSpec = CONTENTFUL_SCHEMA.icon.fields;
      const asset = pickField(entry.fields, iconSpec.asset);
      const iconUrl = resolveAssetUrl(asset, { width: 200 });
      const iconName = pickField(entry.fields, iconSpec.name);
      return {
        iconUrl,
        iconKey: normalizeServiceIcon(iconName),
      };
    }
  }
  return {
    iconUrl: "",
    iconKey: normalizeServiceIcon(raw),
  };
}

/**
 * Combina la configuración fija del sitio con los campos variables del
 * Content Type `inicio` (`descripcionInicio`, `sobreMi`, `foto`).
 * Los títulos de sección, subtítulos, bloque de turnos y reseñas quedan fijos.
 */
export function mapSiteConfig(
  homeEntry: RawEntry | undefined,
  contact: ContactInfo,
): SiteConfigData {
  const fb = FALLBACK_SITE_DATA.config;
  if (!homeEntry) {
    return {
      ...fb,
      bookingUrl: contact.whatsappUrl || fb.bookingUrl,
    };
  }

  const f = homeEntry.fields;
  const spec = CONTENTFUL_SCHEMA.home.fields;

  const aboutPhotoUrl = resolveAssetUrl(pickField(f, spec.aboutPhoto), {
    width: 600,
    quality: 85,
  });

  return {
    ...fb,
    heroDescription:
      extractText(pickField(f, spec.heroDescription)) || fb.heroDescription,
    aboutBio: extractText(pickField(f, spec.aboutBio)) || fb.aboutBio,
    aboutPhoto: aboutPhotoUrl || fb.aboutPhoto,
    bookingUrl: contact.whatsappUrl || fb.bookingUrl,
  };
}

export function mapServices(items: RawEntry[]): MassageService[] {
  const spec = CONTENTFUL_SCHEMA.service.fields;

  const mapped = items
    .map((item, idx): MassageService | null => {
      const f = item.fields;
      const name = extractText(pickField(f, spec.name));
      if (!name) return null;

      const price = Number(pickField(f, spec.price)) || 0;
      const duration = formatDuration(
        pickField(f, spec.duration),
        pickField(f, spec.durationMinutes),
      );
      const { iconUrl, iconKey } = resolveIconEntry(pickField(f, spec.icon));

      return {
        id: item.sys.id,
        name,
        description: extractText(pickField(f, spec.description)),
        price,
        priceFormatted: formatCurrency(price),
        duration,
        icon: iconKey,
        ...(iconUrl ? { customIconUrl: iconUrl } : {}),
        variant: idx % 4 === 0 || idx % 4 === 3 ? "violet" : "light",
      };
    })
    .filter((item): item is MassageService => item !== null);

  return mapped.length > 0 ? mapped : FALLBACK_SITE_DATA.services;
}

export function mapPacks(items: RawEntry[]): MassagePack[] {
  const spec = CONTENTFUL_SCHEMA.pack.fields;

  const mapped = items
    .map((item): MassagePack | null => {
      const f = item.fields;
      const name = extractText(pickField(f, spec.name));
      if (!name) return null;

      const price = Number(pickField(f, spec.price)) || 0;
      const rawImage = pickField(f, spec.image);
      const image = resolveAssetUrl(rawImage, { width: 900, quality: 82 });
      const imageFull = resolveAssetUrl(rawImage, { width: 1600, quality: 88 });
      const featuredRaw = pickField(f, spec.featured);

      return {
        id: item.sys.id,
        name,
        description: extractText(pickField(f, spec.description)),
        price,
        priceFormatted: formatCurrency(price),
        duration: formatDuration(
          pickField(f, spec.duration),
          pickField(f, spec.durationMinutes),
        ),
        image: image || FALLBACK_SITE_DATA.packs[0].image,
        imageFull: imageFull || FALLBACK_SITE_DATA.packs[0].imageFull,
        imageAlt: name,
        ...(typeof featuredRaw === "boolean" ? { featured: featuredRaw } : {}),
      };
    })
    .filter((item): item is MassagePack => item !== null);

  return mapped.length > 0 ? mapped : FALLBACK_SITE_DATA.packs;
}

function getAssetTitle(raw: unknown): string {
  if (!raw || typeof raw !== "object") return "";
  const asset = raw as { fields?: { title?: unknown } };
  return extractText(asset.fields?.title);
}

export function mapProducts(items: RawEntry[]): StoreProduct[] {
  const spec = CONTENTFUL_SCHEMA.product.fields;

  const mapped = items
    .map((item): StoreProduct | null => {
      const f = item.fields;
      const name = extractText(pickField(f, spec.name));
      if (!name) return null;

      const price = Number(pickField(f, spec.price)) || 0;
      const rawImages = pickField(f, spec.images);
      const assetList = Array.isArray(rawImages)
        ? rawImages
        : rawImages
          ? [rawImages]
          : [];

      const images: ProductImage[] = assetList
        .map((asset, index): ProductImage | null => {
          const src = resolveAssetUrl(asset, { width: 800, quality: 82 });
          if (!src) return null;
          const full = resolveAssetUrl(asset, { width: 1600, quality: 88 });
          const assetTitle = getAssetTitle(asset);
          return {
            src,
            full: full || src,
            alt: assetTitle ? `${name} — ${assetTitle}` : `${name} (${index + 1})`,
          };
        })
        .filter((img): img is ProductImage => img !== null);

      const fallbackImg = FALLBACK_SITE_DATA.products[0];
      const finalImages: ProductImage[] =
        images.length > 0
          ? images
          : [
              {
                src: fallbackImg.image,
                full: fallbackImg.imageFull,
                alt: name,
              },
            ];

      return {
        id: item.sys.id,
        name,
        description: extractText(pickField(f, spec.description)),
        price,
        priceFormatted: formatCurrency(price),
        image: finalImages[0].src,
        imageFull: finalImages[0].full,
        imageAlt: finalImages[0].alt,
        images: finalImages,
      };
    })
    .filter((item): item is StoreProduct => item !== null);

  return mapped.length > 0 ? mapped : FALLBACK_SITE_DATA.products;
}

export function mapContact(entry: RawEntry | undefined): ContactInfo {
  const fb = FALLBACK_SITE_DATA.contact;
  if (!entry) return fb;

  const f = entry.fields;
  const spec = CONTENTFUL_SCHEMA.contact.fields;

  const rawWhatsapp =
    extractText(pickField(f, spec.whatsapp)) || fb.whatsappDisplay;
  const address = extractText(pickField(f, spec.address)) || fb.address;

  const socialLinks: SocialLink[] = [];
  const ig = normalizeSocialUrl(
    "instagram",
    extractText(pickField(f, spec.instagram)),
  );
  if (ig) {
    socialLinks.push({ platform: "instagram", label: "Instagram", href: ig });
  }
  const tt = normalizeSocialUrl(
    "tiktok",
    extractText(pickField(f, spec.tiktok)),
  );
  if (tt) {
    socialLinks.push({ platform: "tiktok", label: "TikTok", href: tt });
  }

  return {
    whatsappPhone: normalizePhoneDigits(rawWhatsapp) || fb.whatsappPhone,
    whatsappDisplay: rawWhatsapp,
    whatsappUrl: buildWhatsAppUrl(rawWhatsapp, DEFAULT_WHATSAPP_MESSAGE),
    address,
    addressMapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    socialLinks: socialLinks.length > 0 ? socialLinks : fb.socialLinks,
  };
}
