import { useEffect, useRef } from "react";
import type { ImageSource } from "@data/types";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

export interface LightboxItem {
  id: string;
  title: string;
  description?: string;
  price?: string;
  duration?: string;
  image: ImageSource;
  imageAlt: string;
}

interface GalleryLightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function resolveImageSrc(src: ImageSource): string {
  return typeof src === "string" ? src : src.src;
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = activeIndex !== null && items.length > 0;
  const safeIndex =
    activeIndex !== null && items.length > 0
      ? ((activeIndex % items.length) + items.length) % items.length
      : 0;
  const current = items[safeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (items.length <= 1) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onChangeIndex((safeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onChangeIndex((safeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, items.length, onChangeIndex, safeIndex]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-label={current ? current.title : "Vista ampliada"}
      className="nanai-dialog m-auto max-h-[92dvh] w-[min(94vw,56rem)] overflow-visible bg-transparent p-0 text-ink-inverse backdrop:cursor-pointer"
    >
      {current ? (
        <div className="relative flex flex-col items-center gap-4 rounded-card bg-nanai-violet-900/95 p-4 md:p-6 shadow-2xl border border-nanai-white-50/15">
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar imagen"
            className="nanai-control absolute top-3 right-3 z-20 inline-flex size-10 items-center justify-center rounded-full bg-nanai-violet-700/90 text-ink-inverse hover:bg-nanai-violet-700 focus-visible:outline-2 focus-visible:outline-nanai-mint-400 cursor-pointer transition-colors"
          >
            <CloseIcon className="size-5" />
          </button>

          {/* Contenedor imagen + flechas laterales */}
          <div className="relative flex w-full items-center justify-center">
            {items.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((safeIndex - 1 + items.length) % items.length)
                }
                aria-label="Imagen anterior"
                className="nanai-control absolute left-1 md:left-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-nanai-violet-900/80 text-ink-inverse hover:bg-nanai-violet-700 focus-visible:outline-2 focus-visible:outline-nanai-mint-400 cursor-pointer transition-all shadow-md"
              >
                <ChevronLeftIcon className="size-6" />
              </button>
            ) : null}

            <img
              src={resolveImageSrc(current.image)}
              alt={current.imageAlt}
              className="max-h-[65dvh] w-auto max-w-full rounded-2xl object-contain select-none"
            />

            {items.length > 1 ? (
              <button
                type="button"
                onClick={() => onChangeIndex((safeIndex + 1) % items.length)}
                aria-label="Imagen siguiente"
                className="nanai-control absolute right-1 md:right-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-nanai-violet-900/80 text-ink-inverse hover:bg-nanai-violet-700 focus-visible:outline-2 focus-visible:outline-nanai-mint-400 cursor-pointer transition-all shadow-md"
              >
                <ChevronRightIcon className="size-6" />
              </button>
            ) : null}
          </div>

          {/* Información */}
          <div className="flex w-full flex-col items-center gap-1.5 text-center px-2">
            <h3 className="font-card-title text-lg md:text-xl text-ink-inverse">
              {current.title}
            </h3>
            {current.description ? (
              <p className="font-sans text-sm md:text-base text-ink-inverse/85 max-w-xl">
                {current.description}
              </p>
            ) : null}
            {current.price ? (
              <p className="font-sans text-base font-semibold text-nanai-mint-300 mt-1">
                {current.price}
                {current.duration ? ` · ${current.duration}` : ""}
              </p>
            ) : null}
            {items.length > 1 ? (
              <p className="font-sans text-xs text-ink-inverse/60 mt-1">
                {safeIndex + 1} / {items.length}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
