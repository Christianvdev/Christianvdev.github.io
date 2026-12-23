import { useEffect, useRef } from "react";

// A full-screen canvas of falling snow in three depth layers.
// It is fixed to the window, so it looks the same however far you scroll.
// "area" is how many square pixels of screen each flake gets; "max" caps the total.
const LAYERS = [
  // background: small, faint, slow
  { area: 9000, max: 170, size: [2, 3.5], speed: [14, 30], sway: [3, 10], alpha: [0.25, 0.5], wind: 0.4, soft: 0.45 },
  // middle: medium, drifting sideways
  { area: 26000, max: 65, size: [4.5, 7.5], speed: [30, 55], sway: [14, 32], alpha: [0.4, 0.75], wind: 1, soft: 0.3 },
  // foreground: a few large, blurred, faster flakes
  { area: 110000, max: 14, size: [12, 24], speed: [60, 95], sway: [18, 40], alpha: [0.18, 0.36], wind: 1.6, soft: 0 },
];

const TINTS = ["255,255,255", "214,236,255", "175,216,255"];

const between = ([min, max]) => min + Math.random() * (max - min);

// Draw each kind of flake once, then stamp copies of it. Far cheaper than
// building gradients (or using a blur filter) on every frame.
function makeSprite(tint, soft) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `rgba(${tint},1)`);
  gradient.addColorStop(soft, `rgba(${tint},${soft ? 0.95 : 1})`);
  gradient.addColorStop(soft ? soft + 0.25 : 0.45, `rgba(${tint},0.45)`);
  gradient.addColorStop(1, `rgba(${tint},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = LAYERS.map((layer) => TINTS.map((tint) => makeSprite(tint, layer.soft)));
    const flakes = LAYERS.map(() => []);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;

    const createFlake = (layer, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: between(layer.size),
      speed: between(layer.speed),
      sway: between(layer.sway),
      rate: between([0.3, 1.1]), // how quickly it rocks side to side
      phase: Math.random() * Math.PI * 2,
      alpha: between(layer.alpha),
      sprite: sprites[index][Math.floor(Math.random() * TINTS.length)],
    });

    const resize = () => {
      const oldWidth = width;
      const oldHeight = height;
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      LAYERS.forEach((layer, index) => {
        const list = flakes[index];
        // Keep existing flakes in place (mobile toolbars resize the window often).
        if (oldWidth && oldHeight) {
          for (const flake of list) {
            flake.x *= width / oldWidth;
            flake.y *= height / oldHeight;
          }
        }
        const count = Math.min(layer.max, Math.round((width * height) / layer.area));
        while (list.length < count) list.push(createFlake(layer, index));
        list.length = count;
      });

      draw(0);
    };

    // Move every flake forward by "dt" seconds and paint it.
    const draw = (dt) => {
      time += dt;
      // Two slow waves added together give gusts that do not visibly repeat.
      const wind = Math.sin(time * 0.11) * 9 + Math.sin(time * 0.037 + 2) * 7;

      ctx.clearRect(0, 0, width, height);
      LAYERS.forEach((layer, index) => {
        for (const flake of flakes[index]) {
          const { size } = flake;
          flake.y += flake.speed * dt;
          flake.x += wind * layer.wind * dt;

          if (flake.y - size > height) {
            flake.y = -size - Math.random() * 40;
            flake.x = Math.random() * width;
          }
          if (flake.x < -size) flake.x += width + size * 2;
          else if (flake.x > width + size) flake.x -= width + size * 2;

          const x = flake.x + Math.sin(time * flake.rate + flake.phase) * flake.sway;
          ctx.globalAlpha = flake.alpha;
          ctx.drawImage(flake.sprite, x - size / 2, flake.y - size / 2, size, size);
        }
      });
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      // Cap the step so flakes do not jump after a stall.
      draw(last ? Math.min((now - last) / 1000, 0.05) : 0);
      last = now;
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
