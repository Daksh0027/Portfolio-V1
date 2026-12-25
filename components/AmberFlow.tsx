"use client";

import { useEffect, useRef } from "react";

const baseColor = "#a72310";

// The opposing phases let crests grow, merge and recede independently.
// Heights are in a 640-unit band centered on the horizon.
function surface(x: number, time: number) {
  const phase = Math.PI * x;
  return 324
    + 36 * Math.sin(time * 0.56)
    + 53 * Math.cos(phase - time * 0.48)
    + 65 * Math.cos(2 * phase + time * 0.53)
    - 25 * Math.cos(3 * phase - time * 0.65)
    - 29 * Math.cos(4 * phase + time * 0.71)
    + 8 * Math.cos(6 * phase - time * 0.77)
    + 7 * Math.cos(7 * phase + time * 0.62);
}

function paintWave(ctx: CanvasRenderingContext2D, time: number) {
  ctx.setTransform(1, 0, 0, 0.5, 0, 0);
  ctx.clearRect(0, 0, 640, 640);
  ctx.beginPath();
  ctx.moveTo(0, 640);
  for (let x = 0; x <= 640; x += 4) {
    ctx.lineTo(x, surface(x / 640, time));
  }
  ctx.lineTo(640, 640);
  ctx.fillStyle = baseColor;
  ctx.fill();

  // Light moves more slowly than the surface and stays inside its silhouette.
  ctx.save();
  ctx.clip();
  const reflection = ctx.createRadialGradient(600, 350, 0, 600, 350, 265);
  reflection.addColorStop(0, "#b46430");
  reflection.addColorStop(1, "#a7231000");
  ctx.globalAlpha = 0.45 - 0.45 * Math.cos(time * 0.64);
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, 640, 640);

  ctx.globalAlpha = 0.8 + 0.2 * Math.cos(time * 0.55);
  ctx.translate(103 + 104 * Math.sin(time * 0.44), 403 + 65 * Math.sin(time * 0.56));
  ctx.transform(0.93, 0, -0.58, 1.25, 0, 0);
  const amber = ctx.createRadialGradient(0, 0, 0, 0, 0, 175);
  amber.addColorStop(0, "#ab641f");
  amber.addColorStop(0.35, "#aa5619");
  amber.addColorStop(1, "#a7231000");
  ctx.fillStyle = amber;
  ctx.fillRect(-175, -175, 350, 350);
  ctx.restore();
}

export default function AmberFlow() {
  const wave = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = wave.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let visible = false;

    const tick = (now: number) => {
      elapsed += (now - last) / 1000;
      last = now;
      paintWave(ctx, elapsed);
      frame = requestAnimationFrame(tick);
    };

    function sync() {
      cancelAnimationFrame(frame);
      if (visible && motion.matches && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    paintWave(ctx, 0);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="amber-flow" data-testid="amber-flow" aria-hidden="true">
      <div className="amber-surface">
        <canvas ref={wave} className="amber-wave" width={640} height={320} />
      </div>
      <div className="amber-light" />
    </div>
  );
}
