import { useEffect, useRef } from "react";

/**
 * Smooth canvas-based December snowfall overlay with soft glowing snowballs.
 * Non-interactive (pointer-events-none) and respects prefers-reduced-motion.
 */
export default function Snowfall({ count = 48 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const createFlake = (randomY = false) => {
      const radius = 1.6 + Math.random() * 3.4;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -radius * 2,
        r: radius,
        speedY: 22 + radius * 11 + Math.random() * 14,
        driftAmp: 8 + Math.random() * 18,
        driftFreq: 0.4 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.28 + (radius / 5) * 0.45,
      };
    };

    const flakes = Array.from({ length: count }, () => createFlake(true));

    const drawFlake = (f, drawX) => {
      const grad = ctx.createRadialGradient(drawX, f.y, 0, drawX, f.y, f.r * 1.6);
      grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
      grad.addColorStop(0.55, `rgba(224, 242, 254, ${f.opacity * 0.65})`);
      grad.addColorStop(1, "rgba(224, 242, 254, 0)");

      ctx.beginPath();
      ctx.arc(drawX, f.y, f.r * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    };

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((f) => drawFlake(f, f.x));
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const drawX =
          f.x + Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp;

        if (f.y - f.r * 2 > height) {
          flakes[i] = createFlake(false);
        } else {
          drawFlake(f, drawX);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
