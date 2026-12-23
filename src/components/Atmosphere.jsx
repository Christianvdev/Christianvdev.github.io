import { useEffect, useRef } from "react";
import { FINE_POINTER, REDUCED_MOTION, useMediaQuery, useScrollVar } from "../hooks";

// A soft light that trails the mouse. It moves the element directly (no React
// re-renders) and stops its animation loop once it has caught up.
function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let last = 0;

    const place = () => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const tick = (now) => {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      const ease = 1 - Math.exp(-dt / 140); // same speed on any screen refresh rate
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      place();
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!el.classList.contains("visible")) {
        x = targetX;
        y = targetY;
        place();
        el.classList.add("visible");
      }
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => el.classList.remove("visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

// Decorative lighting behind and around the page. Nothing here can be clicked.
export default function Atmosphere() {
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const finePointer = useMediaQuery(FINE_POINTER);
  const desktop = finePointer && !reducedMotion;
  const ambientRef = useScrollVar(desktop);

  return (
    <>
      <div ref={ambientRef} className="ambient" aria-hidden="true">
        <div className="ambient-light ambient-emerald" />
        <div className="ambient-light ambient-ice" />
        <div className="ambient-light ambient-low" />
      </div>
      {desktop && <CursorGlow />}
    </>
  );
}
