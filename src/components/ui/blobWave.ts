export interface TravelingWaveOptions {
  frames?: number;
  points?: number;
  direction?: 1 | -1;
  phaseOffset?: number;
  seed?: number;
  /** Multiplier for peak height and valley depth (`0` = flat ellipse, `1` = default, `> 1` = taller peaks and deeper valleys). */
  waveHeight?: number;
  /** Number of primary waves/lobes around the perimeter (default `3`, minimum `1`). */
  waveCount?: number;
}

interface Point {
  x: number;
  y: number;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function buildRingPoints(
  width: number,
  height: number,
  points: number,
  dir: 1 | -1,
  phase: number,
  seed: number,
  waveHeight: number,
  lobes: number,
): Point[] {
  const cx = width / 2;
  const cy = height / 2;
  const rx = width * 0.425;
  const ry = height * 0.425;
  const waveScale = Math.max(0, waveHeight);
  const ring: Point[] = [];

  for (let i = 0; i < points; i += 1) {
    const theta = (2 * Math.PI * i) / points;
    const waveDelta =
      0.085 * Math.cos(lobes * theta - dir * phase + seed) +
      0.06 * Math.cos((lobes + 2) * theta - dir * 2 * phase + seed * 1.7 + 1.1) +
      0.032 * Math.cos(lobes * 2 * theta - dir * 2 * phase + seed * 2.3 + 2.4) +
      0.022 * Math.cos(Math.max(1, lobes - 1) * theta - dir * phase + seed * 0.6 + 0.5);
    const rScale = 1 + waveDelta * waveScale;

    ring.push({
      x: cx + rx * rScale * Math.cos(theta),
      y: cy + ry * rScale * Math.sin(theta),
    });
  }

  return ring;
}

function ringToClosedBezierPath(ring: Point[]): string {
  const count = ring.length;
  if (count === 0) return "";

  const start = ring[0];
  const segments: string[] = [`M${round1(start.x)} ${round1(start.y)}`];

  for (let i = 0; i < count; i += 1) {
    const pPrev = ring[(i - 1 + count) % count];
    const pCurr = ring[i];
    const pNext = ring[(i + 1) % count];
    const pNext2 = ring[(i + 2) % count];

    const cp1x = round1(pCurr.x + (pNext.x - pPrev.x) / 6);
    const cp1y = round1(pCurr.y + (pNext.y - pPrev.y) / 6);
    const cp2x = round1(pNext.x - (pNext2.x - pCurr.x) / 6);
    const cp2y = round1(pNext.y - (pNext2.y - pCurr.y) / 6);
    const endX = round1(pNext.x);
    const endY = round1(pNext.y);

    segments.push(`C${cp1x} ${cp1y} ${cp2x} ${cp2y} ${endX} ${endY}`);
  }

  return `${segments.join(" ")}Z`;
}

/**
 * Generates closed cubic-Bézier frames forming a dispersive one-directional
 * traveling wave around a blob perimeter so valleys rise into mountains smoothly.
 */
export function buildTravelingWaveFrames(
  width: number,
  height: number,
  options?: TravelingWaveOptions,
): string[] {
  const framesCount = options?.frames ?? 16;
  const lobes = Math.max(1, Math.round(options?.waveCount ?? 3));
  const points = options?.points ?? Math.max(18, lobes * 6);
  const dir: 1 | -1 = options?.direction ?? 1;
  const phaseOffset = options?.phaseOffset ?? 0;
  const seed = options?.seed ?? 0;
  const waveHeight = options?.waveHeight ?? 1;

  const frames: string[] = [];

  for (let f = 0; f < framesCount; f += 1) {
    const phase = phaseOffset + (2 * Math.PI * f) / framesCount;
    const ring = buildRingPoints(
      width,
      height,
      points,
      dir,
      phase,
      seed,
      waveHeight,
      lobes,
    );
    frames.push(ringToClosedBezierPath(ring));
  }

  return frames;
}

export function buildTravelingWaveValues(
  width: number,
  height: number,
  options?: TravelingWaveOptions,
): string {
  const frames = buildTravelingWaveFrames(width, height, options);
  return [...frames, frames[0]].join(";");
}
