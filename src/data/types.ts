/**
 * Contrato estable de datos que consumen todos los componentes de la UI.
 * Ningún componente conoce la estructura interna de Contentful; cualquier
 * cambio del modelo de datos en el backend se resuelve únicamente en
 * `src/lib/contentful/`.
 */

export type ImageSource = string | { src: string };

export type ServiceIconKey =
  | "relajante"
  | "descontracturante"
  | "cuerpoCompleto";

export type ServiceCardVariant = "light" | "violet" | "transparent";

export type ReviewAvatarKey =
  | "flordeLoto"
  | "planta"
  | "estrella"
  | "perfil";

export interface MassageService {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  duration: string;
  icon: ServiceIconKey;
  customIconUrl?: string;
  variant?: ServiceCardVariant;
}

export interface MassagePack {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  duration: string;
  image: ImageSource;
  imageFull: ImageSource;
  imageAlt: string;
  featured?: boolean;
}

export interface ProductImage {
  src: ImageSource;
  full: ImageSource;
  alt: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
  image: ImageSource;
  imageFull: ImageSource;
  imageAlt: string;
  images: ProductImage[];
}

export interface ClientReview {
  id: string;
  author: string;
  source: string;
  rating: number;
  comment: string;
  avatarKey: ReviewAvatarKey;
  avatarUrl?: string;
}

export interface SocialLink {
  platform: "instagram" | "tiktok";
  label: string;
  href: string;
}

export interface ContactInfo {
  whatsappPhone: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  address: string;
  addressMapUrl?: string;
  socialLinks: SocialLink[];
}

export interface SiteConfigData {
  heroDescription: string;
  aboutTitle: string;
  aboutBio: string;
  aboutPhoto: ImageSource;
  aboutPhotoAlt: string;
  servicesTitle: string;
  servicesSubtitle: string;
  packsTitle: string;
  packsSubtitle: string;
  productsTitle: string;
  productsSubtitle: string;
  bookingTitle: string;
  bookingDescription: string;
  bookingBenefits: string[];
  bookingImage: ImageSource;
  bookingImageAlt: string;
  bookingUrl: string;
  reviewsTitle: string;
}

export interface SiteData {
  config: SiteConfigData;
  services: MassageService[];
  packs: MassagePack[];
  products: StoreProduct[];
  reviews: ClientReview[];
  contact: ContactInfo;
}
