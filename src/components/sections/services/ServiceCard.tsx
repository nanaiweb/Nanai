import iconCuerpoCompleto from "@assets/icons/service-cuerpo-completo.svg";
import iconDescontracturante from "@assets/icons/service-descontracturante.svg";
import iconRelajante from "@assets/icons/service-relajante.svg";
import type { MassageService, ServiceIconKey } from "@data/types";
import { DurationPriceRow } from "@components/ui/DurationPriceRow";

const SERVICE_ICON_MAP: Record<ServiceIconKey, string> = {
  relajante: iconRelajante.src,
  descontracturante: iconDescontracturante.src,
  cuerpoCompleto: iconCuerpoCompleto.src,
};

const GRADIENT_ICONS = new Set<ServiceIconKey>([
  "descontracturante",
  "cuerpoCompleto",
]);

interface ServiceCardProps {
  service: MassageService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const iconSrc = service.customIconUrl || SERVICE_ICON_MAP[service.icon];
  const isCustomRasterIcon = Boolean(
    service.customIconUrl && !/\.svg(\?|$)/i.test(service.customIconUrl),
  );
  const hasGradient = !service.customIconUrl && GRADIENT_ICONS.has(service.icon);

  return (
    <article className="nanai-card nanai-service-card flex h-full flex-col items-center rounded-card px-6 lg:px-4 xl:px-6 py-7 text-center">
      <div className="flex h-24 shrink-0 items-center justify-center">
        {isCustomRasterIcon ? (
          <img
            src={iconSrc}
            alt=""
            aria-hidden="true"
            width={92}
            height={92}
            loading="lazy"
            decoding="async"
            className="nanai-service-custom-icon size-20 md:size-24 object-contain"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`nanai-service-icon size-20 md:size-24 shrink-0${hasGradient ? " nanai-service-icon--gradient" : ""
              }`}
            style={{
              WebkitMaskImage: `url("${iconSrc}")`,
              maskImage: `url("${iconSrc}")`,
            }}
          />
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col items-center gap-3">
        <h3 className="font-sans text-base md:text-xl font-medium tracking-[0.014em]">
          {service.name}
        </h3>
        <p className="font-sans text-sm md:text-base font-regular leading-relaxed tracking-[0.014em] opacity-90">
          {service.description}
        </p>
        <DurationPriceRow
          price={service.priceFormatted}
          duration={service.duration}
          className="mt-auto pt-1"
        />
      </div>
    </article>
  );
}
