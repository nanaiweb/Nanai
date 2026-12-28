import type { ContactInfo } from "@data/types";
import { DecorativeDivider } from "@components/ui/DecorativeDivider";
import {
  InstagramIcon,
  LocationIcon,
  TikTokIcon,
  WhatsAppOutlineIcon,
} from "@components/ui/Icons";

interface FooterProps {
  contact: ContactInfo;
}

export function Footer({ contact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contacto"
      className="scroll-mt-14 md:scroll-mt-20 bg-surface-brand px-4 pt-9 pb-8 md:px-12 lg:px-24 md:pt-12 md:pb-9 text-ink-inverse"
    >
      <div className="mx-auto flex max-w-310 flex-col items-center gap-9 md:gap-12">
        <DecorativeDivider variant="loto-blanco" />

        <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-9 md:gap-12 text-center">
          {/* Contactos */}
          <div className="flex flex-col items-center gap-3 md:gap-6">
            <h3 className="font-sans text-sm md:text-2xl font-medium tracking-[0.014em]">
              Contactos
            </h3>
            <div className="flex flex-col items-center gap-3 md:gap-5 font-sans text-xs md:text-xl font-regular tracking-[0.014em]">
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-nanai-mint-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-mint-300 rounded"
              >
                <WhatsAppOutlineIcon className="size-4 md:size-6 shrink-0" />
                <span>WhatsApp: {contact.whatsappDisplay}</span>
              </a>

              {contact.addressMapUrl ? (
                <a
                  href={contact.addressMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-nanai-mint-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-mint-300 rounded"
                >
                  <LocationIcon className="size-4 md:size-6 shrink-0" />
                  <span>{contact.address}</span>
                </a>
              ) : (
                <p className="inline-flex items-center gap-2">
                  <LocationIcon className="size-4 md:size-6 shrink-0" />
                  <span>{contact.address}</span>
                </p>
              )}
            </div>
          </div>

          {/* Redes Sociales */}
          <div className="flex flex-col items-center gap-3 md:gap-6">
            <h3 className="font-sans text-sm md:text-2xl font-medium tracking-[0.014em]">
              Redes Sociales
            </h3>
            <div className="flex flex-row md:flex-col items-center justify-center gap-4 md:gap-5 font-sans text-xs md:text-xl font-regular tracking-[0.014em]">
              {contact.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-nanai-mint-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-mint-300 rounded"
                >
                  {social.platform === "instagram" ? (
                    <InstagramIcon className="size-4 md:size-6 shrink-0" />
                  ) : (
                    <TikTokIcon className="size-4 md:size-6 shrink-0" />
                  )}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="font-sans text-xs font-regular tracking-[0.014em] text-ink-inverse/80">
          © {currentYear} Nanai · Terapia Manual
        </p>
      </div>
    </footer>
  );
}
