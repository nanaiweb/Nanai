import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "primary-bold" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-nanai-mint-400 text-ink-inverse font-cta hover:bg-nanai-mint-500 active:bg-nanai-mint-600 hover:-translate-y-0.5 hover:shadow-card",
  "primary-bold":
    "bg-nanai-mint-400 text-ink-inverse-warm font-sans font-bold hover:bg-nanai-mint-500 active:bg-nanai-mint-600 hover:-translate-y-0.5 hover:shadow-card",
  outline:
    "border-2 border-border-brand text-ink-brand font-cta bg-transparent hover:bg-nanai-violet-700/8 active:bg-nanai-violet-700/14",
  ghost:
    "bg-transparent text-current hover:bg-black/5 active:bg-black/10",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-12 px-4 text-sm md:h-14.5 md:px-6 md:text-xl",
  lg: "h-12 px-6 text-sm md:h-14 md:px-7 md:text-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const baseClasses = [
    "nanai-control group inline-flex items-center justify-center gap-2 rounded-card tracking-[0.014em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-mint-500 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    const isExternal = /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={baseClasses}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
