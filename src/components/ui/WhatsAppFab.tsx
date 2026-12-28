import { WhatsAppOutlineIcon } from "./Icons";

interface WhatsAppFabProps {
  href: string;
}

export function WhatsAppFab({ href }: WhatsAppFabProps) {
  return (
    <div className="fixed bottom-5 right-5 z-30">
      <span
        aria-hidden="true"
        className="nanai-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-nanai-whatsapp/50"
      />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="nanai-control relative inline-flex size-16 md:size-16 items-center justify-center rounded-full bg-nanai-whatsapp text-white shadow-fab hover:bg-nanai-whatsapp-hover hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-violet-700"
      >
        <WhatsAppOutlineIcon className="size-9 md:size-10" />
      </a>
    </div>
  );
}
