import aboutValentinaImg from "@assets/images/about-valentina.png";
import bookingBannerImg from "@assets/images/booking-banner.png";
import pack1Img from "@assets/images/pack-1.png";
import pack2Img from "@assets/images/pack-2.png";
import productSkincareImg from "@assets/images/product-skincare.png";
import type { SiteData } from "./types";
import { buildWhatsAppUrl, formatCurrency } from "./contact";

const DEFAULT_WHATSAPP_DISPLAY = "11 6445-3643";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hola Valentina! Quería consultar por un turno en Nanai.";

export const FALLBACK_SITE_DATA: SiteData = {
  config: {
    heroDescription:
      "Un espacio para recibir lo que tu cuerpo necesita.\nNo esperes más a recibir ese trato que tanto te mereces.",
    aboutTitle: "Sobre mí",
    aboutBio:
      "Empecé en el mundo de los masajes por mi amor al bienestar y por descubrir lo lindo que es poder ayudar a alguien a sentirse mejor.\nCreo que todas necesitamos un momento para desconectarnos y volver a nosotras mismas.\nEsto representa “Nanai”, una caricia tierna con la que se calma un dolor o una pena.",
    aboutPhoto: aboutValentinaImg,
    aboutPhotoAlt: "Valentina, terapeuta manual de Nanai",
    servicesTitle: "Masajes para cada momento",
    servicesSubtitle:
      "El 99% de nuestras experiencias se disfrutan de a dos: pareja, amigas, familia.",
    packsTitle: "Packs que no te los podés perder",
    packsSubtitle:
      "Sorprendé con un día de masajes para compartir. Vos comprás hoy y la persona lo disfruta cuando quiera, dentro de los 4 meses.",
    productsTitle: "Productos que ofrecemos",
    productsSubtitle:
      "Además de brindar masajes estamos ampliando nuestro catálogo de productos, ¿qué estás esperando? Obtené tus nuevos productos para darte ese mimo que te merecés.",
    bookingTitle: "¿Qué estás esperando?, ¡Reservá tu turno!",
    bookingDescription:
      "Regalá o regalate un momento único de relajación profunda en nuestro estudio de Villa Tesei.",
    bookingBenefits: [
      "Podés regalarle esta experiencia a una familiar o amiga.",
      "Programás el día que vos elijas.",
      "Voucher válido por 4 meses.",
      "Ideal para cumpleaños, aniversarios o Día de la Madre.",
    ],
    bookingImage: bookingBannerImg,
    bookingImageAlt: "Dos personas disfrutando una sesión de relajación en Nanai",
    bookingUrl: buildWhatsAppUrl(
      DEFAULT_WHATSAPP_DISPLAY,
      DEFAULT_WHATSAPP_MESSAGE,
    ),
    reviewsTitle: "La experiencia de nuestros clientes",
  },
  services: [
    {
      id: "srv-relajante",
      name: "Masajes relajantes",
      description:
        "Estos masajes permiten que tu cuerpo se sienta como nuevo.",
      price: 40000,
      priceFormatted: formatCurrency(40000),
      duration: "2 horas",
      icon: "relajante",
      variant: "violet",
    },
    {
      id: "srv-descontracturante",
      name: "Masajes descontracturantes",
      description:
        "Estos masajes permiten que tu cuerpo se sienta como nuevo.",
      price: 80000,
      priceFormatted: formatCurrency(80000),
      duration: "2 horas",
      icon: "descontracturante",
      variant: "light",
    },
    {
      id: "srv-cuerpo-completo",
      name: "Masajes cuerpo completo",
      description:
        "Estos masajes permiten que tu cuerpo se sienta como nuevo.",
      price: 80000,
      priceFormatted: formatCurrency(80000),
      duration: "2 horas",
      icon: "cuerpoCompleto",
      variant: "light",
    },
    {
      id: "srv-hombros",
      name: "Masajes en los hombros",
      description:
        "Estos masajes permiten que tu cuerpo se sienta como nuevo.",
      price: 30000,
      priceFormatted: formatCurrency(30000),
      duration: "1 hora",
      icon: "relajante",
      variant: "violet",
    },
  ],
  packs: [
    {
      id: "pack-1",
      name: "Masajes 2x1",
      description:
        "Dos personas al precio de una. Lo más recomendado para estas fiestas.",
      price: 60000,
      priceFormatted: formatCurrency(60000),
      duration: "2 horas",
      image: pack1Img,
      imageFull: pack1Img,
      imageAlt: "Sesión de masajes 2x1 para compartir en Nanai",
    },
    {
      id: "pack-2",
      name: "Masajes 2x1",
      description:
        "Dos personas al precio de una. Lo más recomendado para estas fiestas.",
      price: 60000,
      priceFormatted: formatCurrency(60000),
      duration: "2 horas",
      image: pack2Img,
      imageFull: pack2Img,
      imageAlt: "Masaje relajante de espalda en camilla",
    },
    {
      id: "pack-3",
      name: "Masajes 2x1",
      description:
        "Dos personas al precio de una. Lo más recomendado para estas fiestas.",
      price: 60000,
      priceFormatted: formatCurrency(60000),
      duration: "1 hora",
      image: pack1Img,
      imageFull: pack1Img,
      imageAlt: "Pack regalo de masajes en Nanai",
    },
    {
      id: "pack-3",
      name: "Masajes 2x1",
      description:
        "Dos personas al precio de una. Lo más recomendado para estas fiestas.",
      price: 60000,
      priceFormatted: formatCurrency(60000),
      duration: "1 hora",
      image: pack1Img,
      imageFull: pack1Img,
      imageAlt: "Pack regalo de masajes en Nanai",
    },
  ],
  products: [
    {
      id: "prod-1",
      name: "Productos para skin care",
      description: "Incluye 2 aceites y una crema.",
      price: 15000,
      priceFormatted: formatCurrency(15000),
      image: productSkincareImg,
      imageFull: productSkincareImg,
      imageAlt: "Kit de aceites esenciales, crema y toallas para skin care",
      images: [
        {
          src: productSkincareImg,
          full: productSkincareImg,
          alt: "Kit de aceites esenciales, crema y toallas para skin care",
        },
      ],
    },
    {
      id: "prod-2",
      name: "Kit Relax Aromático",
      description: "Aceite corporal de lavanda y vela aromática artesanal.",
      price: 18500,
      priceFormatted: formatCurrency(18500),
      image: pack2Img,
      imageFull: pack2Img,
      imageAlt: "Kit relax aromático con aceite corporal",
      images: [
        {
          src: pack2Img,
          full: pack2Img,
          alt: "Kit relax aromático con aceite corporal",
        },
      ],
    },
    {
      id: "prod-3",
      name: "Box Bienestar Completo",
      description: "Bálsamo muscular, aceite tibio y bruma relajante.",
      price: 24000,
      priceFormatted: formatCurrency(24000),
      image: pack1Img,
      imageFull: pack1Img,
      imageAlt: "Box bienestar completo de Nanai",
      images: [
        {
          src: pack1Img,
          full: pack1Img,
          alt: "Box bienestar completo de Nanai",
        },
      ],
    },
    {
      id: "prod-4",
      name: "Kit Relax Aromático",
      description: "Aceite corporal de lavanda y vela aromática artesanal.",
      price: 18500,
      priceFormatted: formatCurrency(18500),
      image: pack2Img,
      imageFull: pack2Img,
      imageAlt: "Kit relax aromático con aceite corporal",
      images: [
        {
          src: pack2Img,
          full: pack2Img,
          alt: "Kit relax aromático con aceite corporal",
        },
      ],
    },
    {
      id: "prod-5",
      name: "Box Bienestar Completo",
      description: "Bálsamo muscular, aceite tibio y bruma relajante.",
      price: 24000,
      priceFormatted: formatCurrency(24000),
      image: pack1Img,
      imageFull: pack1Img,
      imageAlt: "Box bienestar completo de Nanai",
      images: [
        {
          src: pack1Img,
          full: pack1Img,
          alt: "Box bienestar completo de Nanai",
        },
      ],
    },
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Jazmin Ghibaudo",
      source: "Google",
      rating: 5,
      comment:
        "Gracias Valentina x los hermosos masajes!! Estoy muy contenta y ya es la tercera vez que vuelvo porque me encanta y me hace muy bien. Muchas gracias",
      avatarKey: "flordeLoto",
    },
    {
      id: "rev-2",
      author: "Camila Fernández",
      source: "Google",
      rating: 5,
      comment:
        "Excelente los masajes y el lugar super cálido y relajante. Lo mejor en la zona.!!!!",
      avatarKey: "flordeLoto",
    },
    {
      id: "rev-3",
      author: "Sol Gerantonio",
      source: "Google",
      rating: 5,
      comment:
        "Muy buen servicio, fui contracturada y Valen supo como mejorar mi espalda.\nGracias! Estoy hecha un flan",
      avatarKey: "flordeLoto",
    },
    {
      id: "rev-4",
      author: "Lucia Noda",
      source: "Google",
      rating: 5,
      comment: "Amooo!! buenos masajes y muy relajante",
      avatarKey: "flordeLoto",
    },
  ],
  contact: {
    whatsappPhone: "5491164453643",
    whatsappDisplay: DEFAULT_WHATSAPP_DISPLAY,
    whatsappUrl: buildWhatsAppUrl(
      DEFAULT_WHATSAPP_DISPLAY,
      DEFAULT_WHATSAPP_MESSAGE,
    ),
    address: "Pedro Martinez 39 - Villa Tesei",
    addressMapUrl:
      "https://www.google.com/maps/search/?api=1&query=Pedro+Martinez+39+Villa+Tesei",
    socialLinks: [
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/",
      },
      {
        platform: "tiktok",
        label: "TikTok",
        href: "https://www.tiktok.com/",
      },
    ],
  },
};
