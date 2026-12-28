import estrellaBorde from "@assets/icons/deco-estrella-borde.svg";
import estrellaSolida from "@assets/icons/deco-estrella-solida.svg";

interface SparkleClusterProps {
  className?: string;
  size?: "sm" | "md";
}

export function SparkleCluster({
  className = "",
  size = "md",
}: SparkleClusterProps) {
  const isSm = size === "sm";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none relative ${isSm ? "w-9 h-7" : "w-14 h-16"} ${className}`}
    >
      <img
        src={estrellaSolida.src}
        alt=""
        style={{ "--twinkle-delay": "0ms" } as React.CSSProperties}
        className={`nanai-twinkle absolute top-0 right-1 ${isSm ? "size-3.5" : "size-6"}`}
      />
      <img
        src={estrellaBorde.src}
        alt=""
        style={{ "--twinkle-delay": "900ms" } as React.CSSProperties}
        className={`nanai-twinkle absolute ${isSm ? "bottom-0 left-0 size-2.5" : "top-4 left-0 size-6"}`}
      />
      {!isSm ? (
        <img
          src={estrellaSolida.src}
          alt=""
          style={{ "--twinkle-delay": "1800ms" } as React.CSSProperties}
          className="nanai-twinkle hidden lg:block absolute bottom-0 right-1 size-5"
        />
      ) : null}
    </div>
  );
}
