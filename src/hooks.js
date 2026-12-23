import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export function useMediaQuery(query) {
  const subscribe = useCallback((onChange) => {
    const list = window.matchMedia(query);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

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

export function useSnowPreference() {
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem(SNOW_KEY);
    } catch {
      return null;
    }
  });

  const enabled = reducedMotion ? choice === "on-reduced" : choice !== "off";

  const toggle = () => {
    const next = enabled ? "off" : reducedMotion ? "on-reduced" : "on";
    setChoice(next);
    try {
      localStorage.setItem(SNOW_KEY, next);
    } catch {
      // storage can be blocked
    }
  };

  return [enabled, toggle];
}
