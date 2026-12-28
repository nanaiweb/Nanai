import {
  INFINITE_CENTER_SET,
  INFINITE_REPEAT_COUNT,
  getRecenterSetDelta,
  getShortestCircularDelta,
  shouldAutoPlayCarousel,
  shouldEnableInfiniteCarousel,
  wrapCarouselIndex,
} from "../src/hooks/useCarousel";
import { describe, expect, it } from "vitest";
import {
  getPackColSpanClass,
  orderPacksForLayout,
} from "../src/components/sections/packs/packsLayout";
import type { MassagePack } from "../src/data/types";
import {
  buildTravelingWaveFrames,
  buildTravelingWaveValues,
} from "../src/components/ui/blobWave";
import {
  buildWhatsAppUrl,
  formatCurrency,
  normalizeSocialUrl,
} from "../src/data/contact";
import { extractStringList, extractText } from "../src/lib/contentful/client";
import {
  formatDuration,
  mapContact,
  mapPacks,
  mapProducts,
  mapServices,
  mapSiteConfig,
} from "../src/lib/contentful/mappers";

describe("getPackColSpanClass (regla de grilla dinámica de Figma #2050538794)", () => {
  it("mantiene 1 columna para 1, 2 o 3 packs", () => {
    expect([0, 1, 2].map((i) => getPackColSpanClass(i, 3))).toEqual([
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-1",
    ]);
  });

  it("con 4 packs, el 4to ocupa el ancho de 2 columnas", () => {
    expect([0, 1, 2, 3].map((i) => getPackColSpanClass(i, 4))).toEqual([
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-2",
    ]);
  });

  it("con 5 packs, el 4to vuelve a 1 columna y el 5to ocupa 2 columnas", () => {
    expect([0, 1, 2, 3, 4].map((i) => getPackColSpanClass(i, 5))).toEqual([
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-1",
      "lg:col-span-2",
    ]);
  });

  it("con 6 packs, todos ocupan 1 columna", () => {
    expect(
      [0, 1, 2, 3, 4, 5].map((i) => getPackColSpanClass(i, 6)),
    ).toEqual(Array(6).fill("lg:col-span-1"));
  });
});

describe("orderPacksForLayout (pack destacado en el slot más grande)", () => {
  const makePack = (id: string, featured = false): MassagePack => ({
    id,
    name: `Pack ${id}`,
    description: "",
    price: 1000,
    priceFormatted: "$1.000",
    duration: "1 hora",
    image: "/img.png",
    imageFull: "/img.png",
    imageAlt: `Pack ${id}`,
    featured,
  });

  it("no reordena si hay 3 o menos packs", () => {
    const packs = [makePack("1", true), makePack("2"), makePack("3")];
    expect(orderPacksForLayout(packs).map((p) => p.id)).toEqual(["1", "2", "3"]);
  });

  it("no reordena si hay 6 packs (ninguno es más grande)", () => {
    const packs = [
      makePack("1", true),
      makePack("2"),
      makePack("3"),
      makePack("4"),
      makePack("5"),
      makePack("6"),
    ];
    expect(orderPacksForLayout(packs).map((p) => p.id)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ]);
  });

  it("con más de 3 packs y un destacado, lo mueve al último lugar (lg:col-span-2)", () => {
    const packs = [
      makePack("1"),
      makePack("2", true),
      makePack("3"),
      makePack("4"),
    ];
    expect(orderPacksForLayout(packs).map((p) => p.id)).toEqual([
      "1",
      "3",
      "4",
      "2",
    ]);
  });

  it("si hay más de un destacado, mueve solo el primero al último lugar", () => {
    const packs = [
      makePack("1", true),
      makePack("2"),
      makePack("3", true),
      makePack("4"),
      makePack("5"),
    ];
    expect(orderPacksForLayout(packs).map((p) => p.id)).toEqual([
      "2",
      "3",
      "4",
      "5",
      "1",
    ]);
  });

  it("si no hay ninguno destacado, mantiene el orden original", () => {
    const packs = [makePack("1"), makePack("2"), makePack("3"), makePack("4")];
    expect(orderPacksForLayout(packs).map((p) => p.id)).toEqual([
      "1",
      "2",
      "3",
      "4",
    ]);
  });
});

describe("Utilidades de contacto y moneda", () => {
  it("formatea precios en ARS sin decimales", () => {
    expect(formatCurrency(40000)).toBe("$40.000");
    expect(formatCurrency(15000)).toBe("$15.000");
  });

  it("normaliza teléfonos argentinos para WhatsApp", () => {
    expect(buildWhatsAppUrl("11 6445-3643")).toBe(
      "https://wa.me/5491164453643",
    );
  });

  it("normaliza handles y URLs de redes sociales", () => {
    expect(normalizeSocialUrl("instagram", "@nanai.masajes")).toBe(
      "https://www.instagram.com/nanai.masajes",
    );
    expect(normalizeSocialUrl("tiktok", "https://www.tiktok.com/@nanai")).toBe(
      "https://www.tiktok.com/@nanai",
    );
  });
});

describe("Adaptador de Contentful (modelo real de Nanai)", () => {
  it("extrae texto tanto de string plano como de Rich Text", () => {
    expect(extractText("Hola Nanai")).toBe("Hola Nanai");
    expect(
      extractText({
        nodeType: "document",
        content: [
          {
            nodeType: "paragraph",
            content: [{ nodeType: "text", value: "Primer párrafo" }],
          },
          {
            nodeType: "paragraph",
            content: [{ nodeType: "text", value: "Segundo párrafo" }],
          },
        ],
      }),
    ).toBe("Primer párrafo\nSegundo párrafo");
  });

  it("extrae listas desde texto multilínea o arrays", () => {
    expect(extractStringList("- Item 1\n• Item 2")).toEqual([
      "Item 1",
      "Item 2",
    ]);
  });

  it("formatea duraciones combinando horas y minutos", () => {
    expect(formatDuration(1)).toBe("1 hora");
    expect(formatDuration(2)).toBe("2 horas");
    expect(formatDuration(0.5)).toBe("30 minutos");
    expect(formatDuration(1.5)).toBe("1 hora y 30 minutos");
    expect(formatDuration(undefined, 45)).toBe("45 minutos");
    expect(formatDuration(undefined, 1)).toBe("1 minuto");
    expect(formatDuration(undefined, 90)).toBe("90 minutos");
    expect(formatDuration(1, 30)).toBe("1 hora y 30 minutos");
    expect(formatDuration(1, 90)).toBe("2 horas y 30 minutos");
    expect(formatDuration(1, 60)).toBe("2 horas");
    expect(formatDuration(undefined, undefined)).toBe("");
    expect(formatDuration("90 min")).toBe("90 min");
  });

  it("mapea masajes resolviendo el icono referenciado y duración numérica", () => {
    const services = mapServices([
      {
        sys: { id: "s1" },
        fields: {
          nombre: "Masajes relajantes",
          descripcion: "Alivio profundo",
          precio: 33000,
          duracion: 1,
          icono: {
            fields: {
              nombre: "Mano",
              icono: {
                fields: { file: { url: "//images.ctfassets.net/mano.svg" } },
              },
            },
          },
        },
      },
    ]);
    expect(services[0]).toMatchObject({
      id: "s1",
      name: "Masajes relajantes",
      priceFormatted: "$33.000",
      duration: "1 hora",
      customIconUrl: "https://images.ctfassets.net/mano.svg",
    });
  });

  it("mapea packsMasajes con duración numérica y destacada", () => {
    const packs = mapPacks([
      {
        sys: { id: "pk1" },
        fields: {
          nombre: "Combo Relax",
          descripcion: "Descontracturante + masaje facial",
          precio: 38000,
          duracion: 1,
          destacada: true,
          imagen: { fields: { file: { url: "//images.ctfassets.net/pack.jpg" } } },
        },
      },
    ]);
    expect(packs[0]).toMatchObject({
      id: "pk1",
      name: "Combo Relax",
      priceFormatted: "$38.000",
      duration: "1 hora",
      featured: true,
      image: "https://images.ctfassets.net/pack.jpg?fm=webp&w=900&q=82",
    });
  });

  it("mapea inicio y contacto manteniendo fijos los campos ausentes en Contentful", () => {
    const contact = mapContact({
      sys: { id: "c1" },
      fields: {
        whatsApp: "11 6445-3643",
        direccion: "Pedro Martinez 39 - Villa Tesei",
        instagram: "https://www.instagram.com/nanai_terapiamanual/",
        tikTok: "https://www.tiktok.com/@nanaiterapiamanual?_r=1",
      },
    });
    const config = mapSiteConfig(
      {
        sys: { id: "inicio-1" },
        fields: {
          tituloSeccion: "Descripción de inicio y Sobre mí",
          descripcionInicio: "Texto custom",
          sobreMi: "Bio custom",
          foto: {
            fields: { file: { url: "//images.ctfassets.net/valentina.webp" } },
          },
        },
      },
      contact,
    );
    expect(config.heroDescription).toBe("Texto custom");
    expect(config.aboutBio).toBe("Bio custom");
    expect(config.aboutPhoto).toBe(
      "https://images.ctfassets.net/valentina.webp?fm=webp&w=600&q=85",
    );
    expect(config.aboutTitle).toBe("Sobre mí");
    expect(config.servicesTitle).toBe("Masajes para cada momento");
    expect(config.bookingUrl).toBe(contact.whatsappUrl);
    expect(contact.socialLinks).toHaveLength(2);
  });

  it("mapea productos con múltiples imágenes optimizadas", () => {
    const products = mapProducts([
      {
        sys: { id: "p1" },
        fields: {
          nombre: "Box momento relax",
          descripcion: "Una propuesta de bienestar",
          precio: 26000,
          imagenes: [
            {
              fields: {
                title: "Producto",
                file: { url: "//images.ctfassets.net/test-1.webp" },
              },
            },
            {
              fields: {
                title: "Contenido",
                file: { url: "//images.ctfassets.net/test-2.webp" },
              },
            },
          ],
        },
      },
    ]);
    expect(products[0].image).toBe(
      "https://images.ctfassets.net/test-1.webp?fm=webp&w=800&q=82",
    );
    expect(products[0].imageFull).toBe(
      "https://images.ctfassets.net/test-1.webp?fm=webp&w=1600&q=88",
    );
    expect(products[0].images).toHaveLength(2);
    expect(products[0].images[1].src).toBe(
      "https://images.ctfassets.net/test-2.webp?fm=webp&w=800&q=82",
    );
  });
});

describe("Animación SVG tipo ola para blobs orgánicos", () => {
  const width = 708.99;
  const height = 831.975;

  it("genera 16 frames cerrados con 1 M, 18 C y 1 Z sin NaN ni Infinity", () => {
    const frames = buildTravelingWaveFrames(width, height, {
      frames: 16,
      points: 18,
      direction: 1,
      phaseOffset: 0,
      seed: 0.4,
    });

    expect(frames).toHaveLength(16);
    for (const frame of frames) {
      expect(frame).not.toMatch(/NaN|Infinity/i);
      expect(frame.match(/M/g)).toHaveLength(1);
      expect(frame.match(/C/g)).toHaveLength(18);
      expect(frame.match(/Z/g)).toHaveLength(1);
    }
  });

  it("genera 17 paths separados por ';' cerrando el bucle exactamente", () => {
    const values = buildTravelingWaveValues(width, height, {
      frames: 16,
      points: 18,
      direction: -1,
      phaseOffset: 0.5,
      seed: 1.9,
    });
    const parts = values.split(";");

    expect(parts).toHaveLength(17);
    expect(parts[parts.length - 1]).toBe(parts[0]);
  });

  it("convierte valles en montañas en un ángulo fijo a lo largo del ciclo", () => {
    const frames = buildTravelingWaveFrames(width, height, {
      frames: 16,
      points: 18,
      direction: 1,
      phaseOffset: 0,
      seed: 0,
    });
    const cx = width / 2;
    const baseRadiusX = width * 0.425;

    // El primer punto (M x y) corresponde a theta = 0; su radio horizontal es x - cx
    const radiiAtTheta0 = frames.map((frame) => {
      const match = frame.match(/^M(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/);
      expect(match).not.toBeNull();
      return Number(match![1]) - cx;
    });

    const minRadius = Math.min(...radiiAtTheta0);
    const maxRadius = Math.max(...radiiAtTheta0);

    expect(minRadius).toBeLessThan(baseRadiusX);
    expect(maxRadius).toBeGreaterThan(baseRadiusX);
  });

  it("escala la amplitud entre picos y valles según waveHeight y la anula en 0", () => {
    const cx = width / 2;
    const getSpan = (waveHeight: number) => {
      const frames = buildTravelingWaveFrames(width, height, {
        frames: 16,
        points: 18,
        direction: 1,
        phaseOffset: 0,
        seed: 0,
        waveHeight,
      });
      const radii = frames.map((frame) => {
        const match = frame.match(/^M(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/);
        expect(match).not.toBeNull();
        return Number(match![1]) - cx;
      });
      return Math.max(...radii) - Math.min(...radii);
    };

    const flatSpan = getSpan(0);
    const defaultSpan = getSpan(1);
    const tallSpan = getSpan(1.8);

    expect(flatSpan).toBe(0);
    expect(defaultSpan).toBeGreaterThan(0);
    expect(tallSpan).toBeGreaterThan(defaultSpan);
  });

  it("ajusta la cantidad de olas y auto-escala los segmentos con waveCount", () => {
    const defaultFrames = buildTravelingWaveFrames(width, height, {
      frames: 4,
      waveCount: 3,
      seed: 0.4,
    });
    const denseFrames = buildTravelingWaveFrames(width, height, {
      frames: 4,
      waveCount: 6,
      seed: 0.4,
    });

    expect(defaultFrames[0].match(/C/g)).toHaveLength(18);
    expect(denseFrames[0].match(/C/g)).toHaveLength(36);
    expect(denseFrames[0]).not.toBe(defaultFrames[0]);
  });
});

describe("Carrusel infinito de productos", () => {
  it("activa autoplay solo cuando hay más de 3 productos", () => {
    expect([0, 1, 2, 3].map((count) => shouldAutoPlayCarousel(count))).toEqual([
      false,
      false,
      false,
      false,
    ]);
    expect([4, 5].map((count) => shouldAutoPlayCarousel(count))).toEqual([
      true,
      true,
    ]);
  });

  it("habilita el loop infinito según breakpoint y cantidad de productos", () => {
    expect(
      [0, 1, 2, 3, 4].map((count) =>
        shouldEnableInfiniteCarousel(count, true),
      ),
    ).toEqual([false, false, false, false, true]);

    expect(
      [0, 1, 2, 3, 4].map((count) =>
        shouldEnableInfiniteCarousel(count, false),
      ),
    ).toEqual([false, false, true, true, true]);
  });

  it("envuelve índices negativos y fuera de rango", () => {
    expect(wrapCarouselIndex(3, 3)).toBe(0);
    expect(wrapCarouselIndex(-1, 3)).toBe(2);
    expect(wrapCarouselIndex(4, 3)).toBe(1);
    expect(wrapCarouselIndex(2, 0)).toBe(0);
  });

  it("calcula el delta circular más corto y direccional", () => {
    expect(getShortestCircularDelta(3, 0, 4)).toBe(1);
    expect(getShortestCircularDelta(0, 3, 4)).toBe(-1);
    expect(getShortestCircularDelta(1, 2, 4)).toBe(1);
    expect(getShortestCircularDelta(2, 1, 4)).toBe(-1);
    expect(getShortestCircularDelta(0, 2, 5)).toBe(2);
    expect(getShortestCircularDelta(0, 3, 5)).toBe(-2);
    expect(getShortestCircularDelta(3, 0, 4, "next")).toBe(1);
    expect(getShortestCircularDelta(0, 0, 4, "next")).toBe(1);
    expect(getShortestCircularDelta(0, 3, 4, "prev")).toBe(-1);
    expect(getShortestCircularDelta(0, 0, 4, "prev")).toBe(-1);
    expect(getShortestCircularDelta(0, 0, 1)).toBe(0);
  });

  it("recentra con histéresis de 7 sets en modo emergency y stationary", () => {
    const itemCount = 3;
    expect(INFINITE_REPEAT_COUNT).toBe(7);
    expect(INFINITE_CENTER_SET).toBe(3);

    for (let set = 1; set <= 5; set += 1) {
      expect(getRecenterSetDelta(set * itemCount, itemCount, "emergency")).toBe(
        0,
      );
    }
    expect(getRecenterSetDelta(0, itemCount, "emergency")).toBe(3);
    expect(getRecenterSetDelta(2, itemCount, "emergency")).toBe(3);
    expect(getRecenterSetDelta(6 * itemCount, itemCount, "emergency")).toBe(-3);

    expect(getRecenterSetDelta(9, itemCount, "stationary")).toBe(0);
    expect(getRecenterSetDelta(10, itemCount, "stationary")).toBe(0);
    expect(getRecenterSetDelta(11, itemCount, "stationary")).toBe(0);
    expect(getRecenterSetDelta(6, itemCount, "stationary")).toBe(1);
    expect(getRecenterSetDelta(12, itemCount, "stationary")).toBe(-1);
    expect(getRecenterSetDelta(1, itemCount, "stationary")).toBe(3);
    expect(getRecenterSetDelta(18, itemCount, "stationary")).toBe(-3);
  });
});
