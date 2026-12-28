import type { SiteData } from "@data/types";
import { FALLBACK_SITE_DATA } from "@data/fallback";
import { getContentfulClient, isContentfulConfigured } from "./client";
import {
  mapContact,
  mapPacks,
  mapProducts,
  mapServices,
  mapSiteConfig,
  type RawEntry,
} from "./mappers";
import { CONTENTFUL_SCHEMA } from "./schema";

async function safeGetEntries(
  contentType: string,
  limit: number,
): Promise<RawEntry[]> {
  try {
    const client = getContentfulClient();
    const res = await client.getEntries({
      content_type: contentType,
      include: 2,
      limit,
    });
    return res.items as unknown as RawEntry[];
  } catch (error) {
    console.warn(
      `[contentful] No se pudo obtener "${contentType}"; usando respaldo local.`,
      error instanceof Error ? error.message : error,
    );
    return [];
  }
}

/**
 * Obtiene el contenido variable desde Contentful (`inicio`, `masajes`,
 * `packsMasajes`, `productos` y `contacto`).
 * Todo lo que no existe en Contentful (títulos/subtítulos de sección,
 * banner de turnos y reseñas) permanece fijo desde `FALLBACK_SITE_DATA`.
 */
export async function fetchSiteDataFromContentful(): Promise<SiteData> {
  if (!isContentfulConfigured()) {
    console.info(
      "[contentful] Credenciales no configuradas; usando datos de respaldo locales.",
    );
    return FALLBACK_SITE_DATA;
  }

  const [homeItems, serviceItems, packItems, productItems, contactItems] =
    await Promise.all([
      safeGetEntries(CONTENTFUL_SCHEMA.home.contentType, 1),
      safeGetEntries(CONTENTFUL_SCHEMA.service.contentType, 50),
      safeGetEntries(CONTENTFUL_SCHEMA.pack.contentType, 50),
      safeGetEntries(CONTENTFUL_SCHEMA.product.contentType, 50),
      safeGetEntries(CONTENTFUL_SCHEMA.contact.contentType, 1),
    ]);

  const contact = mapContact(contactItems[0]);
  const config = mapSiteConfig(homeItems[0], contact);

  return {
    config,
    services: mapServices(serviceItems),
    packs: mapPacks(packItems),
    products: mapProducts(productItems),
    reviews: FALLBACK_SITE_DATA.reviews,
    contact,
  };
}
