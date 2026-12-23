import { useEffect, useRef, useState } from "react";
import { REDUCED_MOTION, useMediaQuery } from "../hooks";

// Counts from 0 up to "target" (over 1.5 seconds) when it scrolls into view.
export default function Counter({ target }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  const canObserve = "IntersectionObserver" in window;

  useEffect(() => {
    if (!canObserve || reducedMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1500, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - progress, 3)))); // ease-out
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, canObserve, reducedMotion]);

  return <b ref={ref}>{reducedMotion || !canObserve ? target : value}</b>;
}
