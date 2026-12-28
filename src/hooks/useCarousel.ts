import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export const DESKTOP_VISIBLE_PRODUCTS = 3;
export const INFINITE_REPEAT_COUNT = 7;
export const INFINITE_CENTER_SET = 3;

export function shouldAutoPlayCarousel(
  itemCount: number,
  desktopVisibleCount = DESKTOP_VISIBLE_PRODUCTS,
): boolean {
  return itemCount > desktopVisibleCount;
}

export function shouldEnableInfiniteCarousel(
  itemCount: number,
  isDesktop: boolean,
  desktopVisibleCount = DESKTOP_VISIBLE_PRODUCTS,
): boolean {
  return isDesktop ? itemCount > desktopVisibleCount : itemCount > 1;
}

export function wrapCarouselIndex(index: number, itemCount: number): number {
  if (itemCount <= 0) return 0;
  return ((index % itemCount) + itemCount) % itemCount;
}

export function getShortestCircularDelta(
  currentRealIndex: number,
  targetRealIndex: number,
  itemCount: number,
  direction: "next" | "prev" | "nearest" = "nearest",
): number {
  if (itemCount <= 1) return 0;
  const current = wrapCarouselIndex(currentRealIndex, itemCount);
  const target = wrapCarouselIndex(targetRealIndex, itemCount);
  const forward = wrapCarouselIndex(target - current, itemCount);
  const backward = wrapCarouselIndex(current - target, itemCount);

  if (direction === "next") {
    return forward === 0 ? 1 : forward;
  }
  if (direction === "prev") {
    return -(backward === 0 ? 1 : backward);
  }
  return forward <= backward ? forward : -backward;
}

export function getRecenterSetDelta(
  domIndex: number,
  itemCount: number,
  mode: "emergency" | "stationary",
  repeatCount = INFINITE_REPEAT_COUNT,
  centerSet = INFINITE_CENTER_SET,
): number {
  if (itemCount <= 1 || domIndex < 0) return 0;
  const currentSet = Math.floor(domIndex / itemCount);

  if (mode === "emergency") {
    return currentSet <= 0 || currentSet >= repeatCount - 1
      ? centerSet - currentSet
      : 0;
  }

  return currentSet !== centerSet ? centerSet - currentSet : 0;
}

export interface UseCarouselOptions {
  itemCount: number;
  autoPlayMs?: number;
  infinite?: boolean;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getChildScrollLeft(track: HTMLElement, child: HTMLElement): number {
  const anchorLeft = track.getBoundingClientRect().left + track.clientLeft;
  return track.scrollLeft + (child.getBoundingClientRect().left - anchorLeft);
}

function findClosestDomIndex(
  track: HTMLElement,
  children: HTMLElement[],
): number {
  if (children.length === 0) return 0;
  const anchorLeft = track.getBoundingClientRect().left + track.clientLeft;
  let bestIdx = 0;
  let bestDist = Infinity;

  for (let i = 0; i < children.length; i += 1) {
    const dist = Math.abs(children[i].getBoundingClientRect().left - anchorLeft);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }

  return bestIdx;
}

export function useCarousel({
  itemCount,
  autoPlayMs = 0,
  infinite = false,
}: UseCarouselOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const silentExpectedScrollLeftRef = useRef<number | null>(null);
  const stationaryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const clearStationaryTimer = useCallback(() => {
    if (stationaryTimerRef.current !== null) {
      window.clearTimeout(stationaryTimerRef.current);
      stationaryTimerRef.current = null;
    }
  }, []);

  const performSilentShift = useCallback(
    (
      track: HTMLDivElement,
      children: HTMLElement[],
      fromDomIdx: number,
      setDelta: number,
    ): boolean => {
      const targetDomIdx = fromDomIdx + setDelta * itemCount;
      const fromChild = children[fromDomIdx];
      const toChild = children[targetDomIdx];
      if (!fromChild || !toChild) return false;

      const shift =
        toChild.getBoundingClientRect().left -
        fromChild.getBoundingClientRect().left;
      if (Math.abs(shift) < 0.5) return false;

      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      track.scrollLeft += shift;
      void track.offsetWidth;
      track.style.scrollSnapType = prevSnap;
      silentExpectedScrollLeftRef.current = track.scrollLeft;

      if (
        typeof document !== "undefined" &&
        document.activeElement === fromChild
      ) {
        toChild.focus({ preventScroll: true });
      }
      return true;
    },
    [itemCount],
  );

  const scheduleStationaryCheck = useCallback(() => {
    clearStationaryTimer();
    stationaryTimerRef.current = window.setTimeout(() => {
      stationaryTimerRef.current = null;
      if (isPointerDownRef.current) return;

      isProgrammaticScrollRef.current = false;

      const track = trackRef.current;
      if (!track || !infinite || itemCount <= 1) return;

      const children = Array.from(track.children) as HTMLElement[];
      if (children.length < itemCount * INFINITE_REPEAT_COUNT) return;

      const bestDomIdx = findClosestDomIndex(track, children);
      const realIndex = wrapCarouselIndex(bestDomIdx, itemCount);
      if (activeIndexRef.current !== realIndex) {
        activeIndexRef.current = realIndex;
        setActiveIndex(realIndex);
      }

      const setDelta = getRecenterSetDelta(bestDomIdx, itemCount, "stationary");
      if (setDelta !== 0) {
        performSilentShift(track, children, bestDomIdx, setDelta);
      }
    }, 240);
  }, [clearStationaryTimer, infinite, itemCount, performSilentShift]);

  // Posiciona en el set central al activar el modo infinito o resetea al desactivarlo
  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    clearStationaryTimer();
    isProgrammaticScrollRef.current = false;
    silentExpectedScrollLeftRef.current = null;

    track.style.scrollSnapType = "none";
    if (
      infinite &&
      itemCount > 1 &&
      track.children.length >= itemCount * INFINITE_REPEAT_COUNT
    ) {
      const centerFirst = track.children[
        INFINITE_CENTER_SET * itemCount
      ] as HTMLElement;
      track.scrollLeft = getChildScrollLeft(track, centerFirst);
    } else {
      track.scrollLeft = 0;
    }
    void track.offsetWidth;
    track.style.scrollSnapType = "";
    silentExpectedScrollLeftRef.current = track.scrollLeft;

    activeIndexRef.current = 0;
    setActiveIndex(0);
  }, [infinite, itemCount, clearStationaryTimer]);

  // Re-alinea la posición si cambia el ancho del track en modo infinito
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !infinite || itemCount <= 1) return;

    let lastWidth = track.clientWidth;
    const realign = () => {
      if (isProgrammaticScrollRef.current || isPointerDownRef.current) return;
      const currentWidth = track.clientWidth;
      if (Math.abs(currentWidth - lastWidth) < 1) return;
      lastWidth = currentWidth;

      const children = Array.from(track.children) as HTMLElement[];
      if (children.length < itemCount * INFINITE_REPEAT_COUNT) return;
      const target =
        children[INFINITE_CENTER_SET * itemCount + activeIndexRef.current];
      if (!target) return;

      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      track.scrollLeft = getChildScrollLeft(track, target);
      void track.offsetWidth;
      track.style.scrollSnapType = prevSnap;
      silentExpectedScrollLeftRef.current = track.scrollLeft;
    };

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(realign);
      observer.observe(track);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", realign);
    return () => window.removeEventListener("resize", realign);
  }, [infinite, itemCount]);

  const navigateTo = useCallback(
    (targetIndex: number, direction: "next" | "prev" | "nearest") => {
      const track = trackRef.current;
      if (!track || itemCount <= 0) return;

      const clamped = wrapCarouselIndex(targetIndex, itemCount);
      const reducedMotion = prefersReducedMotion();
      const children = Array.from(track.children) as HTMLElement[];

      if (
        infinite &&
        itemCount > 1 &&
        children.length >= itemCount * INFINITE_REPEAT_COUNT
      ) {
        let currentDomIdx = findClosestDomIndex(track, children);
        const emergencyDelta = getRecenterSetDelta(
          currentDomIdx,
          itemCount,
          "emergency",
        );
        if (emergencyDelta !== 0) {
          if (performSilentShift(track, children, currentDomIdx, emergencyDelta)) {
            currentDomIdx += emergencyDelta * itemCount;
          }
        }

        const currentRealIdx = wrapCarouselIndex(currentDomIdx, itemCount);
        const delta = getShortestCircularDelta(
          currentRealIdx,
          clamped,
          itemCount,
          direction,
        );
        const targetChild = children[currentDomIdx + delta];
        if (!targetChild) return;

        const targetLeft = getChildScrollLeft(track, targetChild);
        activeIndexRef.current = clamped;
        setActiveIndex(clamped);

        if (reducedMotion) {
          const prevSnap = track.style.scrollSnapType;
          track.style.scrollSnapType = "none";
          track.scrollLeft = targetLeft;
          void track.offsetWidth;
          track.style.scrollSnapType = prevSnap;
          silentExpectedScrollLeftRef.current = track.scrollLeft;
          return;
        }

        isProgrammaticScrollRef.current = true;
        track.scrollTo({ left: targetLeft, behavior: "smooth" });
        scheduleStationaryCheck();
        return;
      }

      const target = children[clamped];
      if (!target) return;

      const targetLeft = getChildScrollLeft(track, target);
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      if (reducedMotion) {
        const prevSnap = track.style.scrollSnapType;
        track.style.scrollSnapType = "none";
        track.scrollLeft = targetLeft;
        void track.offsetWidth;
        track.style.scrollSnapType = prevSnap;
        silentExpectedScrollLeftRef.current = track.scrollLeft;
        return;
      }

      isProgrammaticScrollRef.current = true;
      track.scrollTo({ left: targetLeft, behavior: "smooth" });
      scheduleStationaryCheck();
    },
    [infinite, itemCount, performSilentShift, scheduleStationaryCheck],
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      navigateTo(index, "nearest");
    },
    [navigateTo],
  );

  const next = useCallback(() => {
    navigateTo(activeIndexRef.current + 1, "next");
  }, [navigateTo]);

  const prev = useCallback(() => {
    navigateTo(activeIndexRef.current - 1, "prev");
  }, [navigateTo]);

  // Sincroniza índice activo, protege gestos manuales y recentra solo en reposo o emergencia
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;

    const onScroll = () => {
      if (
        silentExpectedScrollLeftRef.current !== null &&
        Math.abs(track.scrollLeft - silentExpectedScrollLeftRef.current) < 2
      ) {
        silentExpectedScrollLeftRef.current = null;
        return;
      }
      silentExpectedScrollLeftRef.current = null;
      scheduleStationaryCheck();

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (isProgrammaticScrollRef.current) return;

        const children = Array.from(track.children) as HTMLElement[];
        if (children.length === 0) return;

        let bestDomIdx = findClosestDomIndex(track, children);
        if (
          infinite &&
          itemCount > 1 &&
          !isPointerDownRef.current &&
          children.length >= itemCount * INFINITE_REPEAT_COUNT
        ) {
          const emergencyDelta = getRecenterSetDelta(
            bestDomIdx,
            itemCount,
            "emergency",
          );
          if (emergencyDelta !== 0) {
            if (performSilentShift(track, children, bestDomIdx, emergencyDelta)) {
              bestDomIdx += emergencyDelta * itemCount;
            }
          }
        }

        const realIndex = infinite
          ? wrapCarouselIndex(bestDomIdx, itemCount)
          : bestDomIdx;
        if (activeIndexRef.current !== realIndex) {
          activeIndexRef.current = realIndex;
          setActiveIndex(realIndex);
        }
      });
    };

    const onPointerDown = () => {
      isPointerDownRef.current = true;
      isProgrammaticScrollRef.current = false;
    };

    const onPointerRelease = () => {
      if (isPointerDownRef.current) {
        isPointerDownRef.current = false;
        scheduleStationaryCheck();
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        (event.shiftKey && event.deltaY !== 0)
      ) {
        isProgrammaticScrollRef.current = false;
        scheduleStationaryCheck();
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", onPointerDown, { passive: true });
    track.addEventListener("touchstart", onPointerDown, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerup", onPointerRelease, { passive: true });
    window.addEventListener("pointercancel", onPointerRelease, {
      passive: true,
    });
    window.addEventListener("touchend", onPointerRelease, { passive: true });
    window.addEventListener("touchcancel", onPointerRelease, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearStationaryTimer();
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onPointerDown);
      track.removeEventListener("touchstart", onPointerDown);
      track.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onPointerRelease);
      window.removeEventListener("pointercancel", onPointerRelease);
      window.removeEventListener("touchend", onPointerRelease);
      window.removeEventListener("touchcancel", onPointerRelease);
    };
  }, [
    infinite,
    itemCount,
    performSilentShift,
    scheduleStationaryCheck,
    clearStationaryTimer,
  ]);

  // Auto-avance pausable que respeta prefers-reduced-motion
  useEffect(() => {
    if (!autoPlayMs || itemCount <= 1 || isPaused) return;
    if (prefersReducedMotion()) return;

    const id = window.setInterval(() => {
      next();
    }, autoPlayMs);

    return () => window.clearInterval(id);
  }, [autoPlayMs, isPaused, itemCount, next]);

  return {
    trackRef,
    activeIndex,
    scrollToIndex,
    next,
    prev,
    pauseProps: {
      onMouseEnter: () => setIsPaused(true),
      onMouseLeave: () => setIsPaused(false),
      onFocusCapture: () => setIsPaused(true),
      onBlurCapture: () => setIsPaused(false),
      onTouchStart: () => setIsPaused(true),
      onTouchEnd: () => setIsPaused(false),
      onTouchCancel: () => setIsPaused(false),
    },
  };
}
