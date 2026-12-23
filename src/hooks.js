import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
// A real mouse or trackpad, so touch screens are excluded.
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

// True while a CSS media query matches, and updates if that changes.
export function useMediaQuery(query) {
  const subscribe = useCallback((onChange) => {
    const list = window.matchMedia(query);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

// Fades an element up the first time it scrolls into view (see [data-reveal] in index.css).
// The element is only hidden once we know it can be revealed again, so content stays
// visible if IntersectionObserver is missing or the visitor prefers reduced motion.
export function useReveal() {
  const ref = useRef(null);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  useLayoutEffect(() => {
    const el = ref.current;
    if (reducedMotion || !("IntersectionObserver" in window) || el.dataset.reveal === "in") return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.dataset.reveal = "in";
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (el.dataset.reveal === "hidden") delete el.dataset.reveal;
    };
  }, [reducedMotion]);

  return ref;
}

// Writes the scroll position to a CSS variable (--scroll) on one element,
// at most once per frame, without re-rendering React.
export function useScrollVar(active) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty("--scroll", window.scrollY.toFixed(0));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      el.style.removeProperty("--scroll");
    };
  }, [active]);

  return ref;
}

const SNOW_KEY = "snowfall";

// Snow is on by default. With reduced motion it is off, and only turns on if the
// visitor presses the toggle while that setting is active ("on-reduced").
export function useSnowPreference() {
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem(SNOW_KEY);
    } catch {
      return null; // storage can be blocked
    }
  });

  const enabled = reducedMotion ? choice === "on-reduced" : choice !== "off";

  const toggle = () => {
    const next = enabled ? "off" : reducedMotion ? "on-reduced" : "on";
    setChoice(next);
    try {
      localStorage.setItem(SNOW_KEY, next);
    } catch {
      // The toggle still works for this visit.
    }
  };

  return [enabled, toggle];
}
