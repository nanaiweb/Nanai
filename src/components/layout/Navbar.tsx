import { useId, useRef } from "react";
import wordmarkNanai from "@assets/icons/wordmark-nanai.svg";
import { MenuIcon } from "@components/ui/Icons";
import { useScrolled } from "@hooks/useScrolled";

interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Masajes", href: "#servicios" },
  { label: "Packs", href: "#packs" },
  { label: "Productos", href: "#productos" },
  { label: "Reservá tu turno", href: "#turnos" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Contacto", href: "#contacto" },
];

interface NavbarProps {
  items?: NavItem[];
  showBrandOnMobile?: boolean;
}

export function Navbar({
  items = DEFAULT_NAV_ITEMS,
  showBrandOnMobile = true,
}: NavbarProps) {
  const isScrolled = useScrolled(24);
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const menuId = `nanai-nav-menu-${safeId}`;
  const anchorName = `--nanai-menu-${safeId}`;
  const popoverRef = useRef<HTMLDivElement>(null);

  const handleLinkClick = () => {
    popoverRef.current?.hidePopover?.();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled
        ? "bg-surface-brand/80 backdrop-blur-md shadow-sm"
        : "bg-surface-brand"
        }`}
    >
      <div className="mx-auto flex h-14 md:h-20 md:px-11 items-center justify-between px-4 ">
        <a
          href="#inicio"
          aria-label="Nanai · Terapia Manual - Inicio"
          className={`inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nanai-mint-300 rounded-md ${showBrandOnMobile ? "opacity-100" : "opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto"
            }`}
        >
          <img
            src={wordmarkNanai.src}
            alt="Nanai"
            width={141}
            height={38}
            className="h-6 w-auto md:h-9"
          />
        </a>

        <button
          type="button"
          popoverTarget={menuId}
          aria-label="Abrir menú de navegación"
          aria-controls={menuId}
          style={{ anchorName } as React.CSSProperties}
          className="nanai-control inline-flex size-11 md:size-13 items-center justify-center rounded-xl text-ink-inverse hover:bg-white/10 active:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-mint-300 cursor-pointer"
        >
          <MenuIcon className="size-6 md:size-9" />
        </button>

        <nav
          id={menuId}
          ref={popoverRef}
          popover="auto"
          aria-label="Navegación principal"
          style={{ "--nanai-menu-anchor": anchorName } as React.CSSProperties}
          className="nanai-nav-popover w-60 rounded-card border border-nanai-white-50/15 bg-surface-brand/95 p-2 text-ink-inverse shadow-xl backdrop-blur-md"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-xl px-4 py-2.5 font-sans text-sm md:text-base font-medium text-ink-inverse hover:bg-white/12 hover:text-nanai-mint-300 transition-colors focus-visible:outline-2 focus-visible:outline-nanai-mint-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
