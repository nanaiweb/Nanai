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
