import type { MassagePack } from "@data/types";

/**
 * Regla de grilla dinámica definida en Figma (#2050538794):
 * - Fila de 3 cards en desktop (`lg:grid-cols-3`).
 * - Con 4 cards: la 4ta ocupa el ancho de 2 (`lg:col-span-2`).
 * - Con 5 cards: la 4ta vuelve a ancho normal (`lg:col-span-1`) y la 5ta ocupa 2 (`lg:col-span-2`).
 * - Con 6 cards: todas tienen el mismo ancho (`lg:col-span-1`).
 * - Y así sucesivamente para cualquier cantidad >= 4.
 */
export function getPackColSpanClass(index: number, total: number): string {
  if (total < 4) return "lg:col-span-1";
  const isLast = index === total - 1;
  const hasRemainder = total % 3 !== 0;
  return isLast && hasRemainder ? "lg:col-span-2" : "lg:col-span-1";
}

/**
 * Si hay más de 3 packs y existe una card ancha (`lg:col-span-2`, en la última
 * posición cuando `total % 3 !== 0`), mueve el primer pack destacado (`featured`)
 * a esa posición. Si hay más de un destacado, toma el primero. Si no hay ninguno,
 * conserva el orden original (por lo que el último pack ocupa el lugar grande).
 */
export function orderPacksForLayout(packs: MassagePack[]): MassagePack[] {
  if (packs.length < 4 || packs.length % 3 === 0) return packs;

  const featuredIndex = packs.findIndex((pack) => Boolean(pack.featured));
  if (featuredIndex === -1 || featuredIndex === packs.length - 1) {
    return packs;
  }

  const featuredPack = packs[featuredIndex];
  return [
    ...packs.slice(0, featuredIndex),
    ...packs.slice(featuredIndex + 1),
    featuredPack,
  ];
}
