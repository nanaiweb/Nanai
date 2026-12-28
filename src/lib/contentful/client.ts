import { createClient, type ContentfulClientApi } from "contentful";

let cachedClient: ContentfulClientApi<undefined> | null = null;

export function isContentfulConfigured(): boolean {
  return Boolean(
    import.meta.env.CONTENTFUL_SPACE_ID?.trim() &&
      import.meta.env.CONTENTFUL_DELIVERY_TOKEN?.trim(),
  );
}

export function getContentfulClient(): ContentfulClientApi<undefined> {
  if (cachedClient) return cachedClient;

  const space = import.meta.env.CONTENTFUL_SPACE_ID?.trim();
  const accessToken = import.meta.env.CONTENTFUL_DELIVERY_TOKEN?.trim();
  const environment = import.meta.env.CONTENTFUL_ENVIRONMENT?.trim() || "master";

  if (!space || !accessToken) {
    throw new Error(
      "Faltan CONTENTFUL_SPACE_ID y/o CONTENTFUL_DELIVERY_TOKEN.",
    );
  }

  cachedClient = createClient({
    space,
    accessToken,
    environment,
  });

  return cachedClient;
}

/**
 * Lee el primer campo no vacío siguiendo la lista de alias configurada en `schema.ts`.
 */
export function pickField<T = unknown>(
  fields: Record<string, unknown> | undefined,
  aliases: readonly string[],
): T | undefined {
  if (!fields) return undefined;
  for (const key of aliases) {
    const val = fields[key];
    if (val !== undefined && val !== null && val !== "") {
      return val as T;
    }
  }
  return undefined;
}

interface RichTextNode {
  nodeType?: string;
  value?: string;
  content?: RichTextNode[];
}

/**
 * Extrae texto plano tanto de un campo Short/Long Text como de un documento Rich Text
 * de Contentful, evitando que el frontend se rompa si el backend cambia el tipo de campo.
 */
export function extractText(raw: unknown): string {
  if (typeof raw === "string") return raw.trim();
  if (!raw || typeof raw !== "object") return "";

  const doc = raw as RichTextNode;
  if (!Array.isArray(doc.content)) return "";

  const paragraphs = doc.content.map((node) => collectNodeText(node).trim());
  return paragraphs.filter(Boolean).join("\n");
}

function collectNodeText(node: RichTextNode): string {
  if (typeof node.value === "string") return node.value;
  if (!Array.isArray(node.content)) return "";
  return node.content.map(collectNodeText).join("");
}

/**
 * Extrae una lista de strings desde un campo List, texto multilínea o Rich Text ul/ol.
 */
export function extractStringList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => extractText(item)).filter(Boolean);
  }
  const text = extractText(raw);
  if (!text) return [];
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

interface AssetLike {
  fields?: {
    file?: {
      url?: string;
    };
  };
}

/**
 * Resuelve la URL de un Asset de Contentful con optimización WebP.
 */
export function resolveAssetUrl(
  raw: unknown,
  options: { width?: number; quality?: number } = {},
): string {
  const asset = raw as AssetLike | undefined;
  const rawUrl = asset?.fields?.file?.url;
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return "";

  const normalized = rawUrl.startsWith("http") ? rawUrl : `https:${rawUrl}`;
  const isSvg = /\.svg(\?|$)/i.test(normalized);
  if (isSvg) return normalized;

  const width = options.width ?? 800;
  const quality = options.quality ?? 80;
  const separator = normalized.includes("?") ? "&" : "?";
  return `${normalized}${separator}fm=webp&w=${width}&q=${quality}`;
}
