import { buildTravelingWaveFrames } from "./blobWave";

export type BlobVariant =
  | "desktop-1"
  | "desktop-2"
  | "mobile-lilac"
  | "desktop-mint"
  | "mobile-services"
  | "turnos";

interface BlobSpec {
  width: number;
  height: number;
  d: string;
  fill: string;
  fillOpacity?: number;
  seed: number;
}

const DESKTOP_1_PATH =
  "M662.259 445.712C673.956 484.243 686.685 533.094 700.446 592.266C714.207 651.438 692.189 684.12 634.393 690.313C576.597 696.505 531.53 718.522 499.192 756.365C466.854 794.208 426.603 817.257 378.44 825.514C330.277 833.77 281.081 834.114 230.854 826.546C180.627 818.977 154.137 779.415 151.385 707.858C148.632 636.301 129.711 592.266 94.6208 575.753C59.5304 559.24 32.0085 533.782 12.0552 499.38C-7.8982 464.977 -3.08188 430.231 26.5041 395.141C56.0901 360.05 72.6033 326.336 76.0435 293.998C79.4837 261.659 72.2592 212.12 54.37 145.38C36.4808 78.639 51.6178 37.0122 99.7811 20.499C147.944 3.98593 195.42 -2.55052 242.207 0.889716C288.994 4.32995 329.589 22.5632 363.991 55.5894C398.393 88.6157 444.492 89.9918 502.288 59.7177C560.084 29.4437 599.303 36.6681 619.944 81.3912C640.586 126.114 663.979 166.365 690.125 202.143C716.271 237.922 715.239 277.829 687.029 321.864C658.819 365.899 650.563 407.181 662.259 445.712Z";

const DESKTOP_2_PATH =
  "M659.511 462.89C671.658 502.905 673.24 538.638 687.531 600.091C701.822 661.543 660.702 693.547 600.678 699.978C540.655 706.409 460.084 670.788 426.499 710.089C392.914 749.39 411.692 819.027 361.673 827.601C311.653 836.176 290.625 826.612 238.461 818.751C186.298 810.891 165.538 740.685 162.68 666.37C159.822 592.055 140.651 559.299 104.208 542.149C67.7657 525 37.1138 510.821 16.3914 475.093C-4.33095 439.365 -8.52159 431.537 22.2047 395.094C52.9309 358.651 47.1289 338.913 50.7017 305.328C54.2745 271.744 46.7716 220.295 28.1929 150.983C9.61426 81.6698 25.3347 38.4386 75.3542 21.2891C125.374 4.13955 174.679 -2.64882 223.269 0.924006C271.859 4.49683 314.019 23.4328 349.747 57.7319C385.475 92.031 433.351 93.4601 493.375 62.0193C553.398 30.5784 594.128 38.0814 615.565 84.528C637.002 130.975 661.297 172.777 688.451 209.934C715.604 247.091 714.532 288.536 685.235 334.268C655.938 380 647.363 422.874 659.511 462.89Z";

const TURNOS_PATH =
  "M367.044 245.692C373.813 266.932 374.694 285.898 382.657 318.516C390.621 351.133 367.708 368.12 334.262 371.534C300.816 374.947 255.921 356.04 237.207 376.9C218.493 397.76 229.07 439.01 201.199 443.561C173.327 448.113 173.982 469.665 144.807 456.768C121.65 443.263 107.021 427.494 105.429 388.05C103.836 348.605 81.91 338.848 67.5783 321.329C51.5177 305.427 20.2363 271.133 8.68958 252.169C-2.85717 233.206 -0.848509 224.337 3.07684 195.516C11.108 169.711 19.9795 167.338 21.9703 149.512C23.9611 131.686 15.4185 105.421 5.06626 68.6311C-5.286 31.8413 13.6729 20.4024 41.5444 11.2998C69.4159 2.19718 96.8893 -1.40594 123.964 0.490443C151.04 2.38682 174.531 12.4376 194.44 30.6429C214.348 48.8481 241.025 49.6067 274.471 32.9185C307.917 16.2304 330.612 20.2128 342.557 44.8657C354.502 69.5186 368.04 91.7063 383.17 111.429C398.3 131.151 397.703 153.149 381.378 177.423C365.053 201.696 360.275 224.453 367.044 245.692Z";

const BLOB_SPECS: Record<BlobVariant, BlobSpec> = {
  "desktop-1": {
    width: 708.99,
    height: 831.975,
    d: DESKTOP_1_PATH,
    fill: "#D0BADD",
    fillOpacity: 0.85,
    seed: 0.4,
  },
  "desktop-2": {
    width: 708.042,
    height: 830.973,
    d: DESKTOP_2_PATH,
    fill: "#D0BADD",
    fillOpacity: 0.85,
    seed: 1.9,
  },
  "mobile-lilac": {
    width: 708.042,
    height: 830.973,
    d: DESKTOP_2_PATH,
    fill: "#D0BADD",
    seed: 2.7,
  },
  "desktop-mint": {
    width: 708.99,
    height: 831.975,
    d: DESKTOP_1_PATH,
    fill: "#91B5B5",
    seed: 3.8,
  },
  "mobile-services": {
    width: 708.99,
    height: 831.975,
    d: DESKTOP_1_PATH,
    fill: "#675B82",
    seed: 4.5,
  },
  turnos: {
    width: 394.087,
    height: 460.828,
    d: TURNOS_PATH,
    fill: "#554071",
    seed: 5.3,
  },
};

export interface OrganicBlobProps {
  variant: BlobVariant;
  className?: string;
  durationSeconds?: number;
  delaySeconds?: number;
  direction?: 1 | -1;
  phaseOffset?: number;
  waveHeight?: number;
  waveCount?: number;
}

export function OrganicBlob({
  variant,
  className = "",
  durationSeconds = 14,
  delaySeconds,
  direction = 1,
  phaseOffset = 0,
  waveHeight = 1,
  waveCount = 3,
}: OrganicBlobProps) {
  const spec = BLOB_SPECS[variant];
  const frames = buildTravelingWaveFrames(spec.width, spec.height, {
    frames: 16,
    direction,
    phaseOffset,
    seed: spec.seed,
    waveHeight,
    waveCount,
  });
  const morphValues = [...frames, frames[0]].join(";");

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`block h-auto ${className}`.trim()}
    >
      <path
        className="nanai-blob-path-animated"
        d={frames[0]}
        fill={spec.fill}
        fillOpacity={spec.fillOpacity}
      >
        <animate
          attributeName="d"
          dur={`${durationSeconds}s`}
          begin={delaySeconds !== undefined ? `${delaySeconds}s` : undefined}
          repeatCount="indefinite"
          calcMode="linear"
          values={morphValues}
        />
      </path>
      <path
        className="nanai-blob-path-static"
        d={spec.d}
        fill={spec.fill}
        fillOpacity={spec.fillOpacity}
      />
    </svg>
  );
}
