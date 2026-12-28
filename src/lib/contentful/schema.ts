/**
 * Mapeo centralizado de Contentful (IDs de content_type y nombres de campos).
 *
 * Refleja los 6 Content Types reales del espacio:
 * `inicio`, `masajes`, `packsMasajes`, `productos`, `contacto` e `iconos`
 * (referenciado desde `masajes.icono`).
 *
 * Todo lo que no existe en Contentful (títulos de sección, subtítulos,
 * banner de turnos y reseñas) se mantiene fijo desde `FALLBACK_SITE_DATA`.
 */

export const CONTENTFUL_SCHEMA = {
  home: {
    contentType: "inicio",
    fields: {
      sectionTitle: ["tituloSeccion"],
      heroDescription: ["descripcionInicio"],
      aboutBio: ["sobreMi"],
      aboutPhoto: ["foto"],
    },
  },
  service: {
    contentType: "masajes",
    fields: {
      name: ["nombre", "titulo"],
      description: ["descripcion"],
      price: ["precio"],
      duration: ["duracion"],
      durationMinutes: ["duracionEnMinutos"],
      icon: ["icono"],
    },
  },
  icon: {
    contentType: "iconos",
    fields: {
      name: ["nombre"],
      asset: ["icono"],
    },
  },
  pack: {
    contentType: "packsMasajes",
    fields: {
      name: ["nombre", "titulo"],
      description: ["descripcion"],
      price: ["precio"],
      duration: ["duracion"],
      durationMinutes: ["duracionEnMinutos"],
      image: ["imagen"],
      featured: ["destacada", "destacado", "anchoCompleto"],
    },
  },
  product: {
    contentType: "productos",
    fields: {
      name: ["nombre"],
      description: ["descripcion"],
      price: ["precio"],
      images: ["imagenes"],
    },
  },
  contact: {
    contentType: "contacto",
    fields: {
      sectionTitle: ["tituloSeccion"],
      whatsapp: ["whatsApp", "whatsapp"],
      address: ["direccion"],
      instagram: ["instagram"],
      tiktok: ["tikTok", "tiktok"],
    },
  },
} as const;
