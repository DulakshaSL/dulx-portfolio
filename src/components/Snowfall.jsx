import { useEffect, useRef } from "react";

/**
 * Smooth canvas-based December snowfall overlay using a pre-rendered snowball
 * sprite for zero per-frame gradient allocations and 60fps performance.
 */
export default function Snowfall({ count = 34 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Pre-render one soft snowball sprite once to avoid creating gradients every frame
    const spriteSize = 24;
    const halfSprite = spriteSize / 2;
    const sprite = document.createElement("canvas");
    sprite.width = spriteSize;
    sprite.height = spriteSize;
    const sCtx = sprite.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(
        halfSprite,
        halfSprite,
        0,
        halfSprite,
        halfSprite,
        halfSprite
      );
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.55, "rgba(224, 242, 254, 0.65)");
      grad.addColorStop(1, "rgba(224, 242, 254, 0)");
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(halfSprite, halfSprite, halfSprite, 0, Math.PI * 2);
      sCtx.fill();
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resetFlake = (f, randomY = false) => {
      const radius = 2.4 + Math.random() * 4.4;
      f.x = Math.random() * width;
      f.y = randomY ? Math.random() * height : -radius * 2;
      f.size = radius * 2;
      f.speedY = 24 + radius * 10 + Math.random() * 12;
      f.driftAmp = 8 + Math.random() * 16;
      f.driftFreq = 0.45 + Math.random() * 0.65;
      f.phase = Math.random() * Math.PI * 2;
      f.opacity = 0.25 + (radius / 6.8) * 0.48;
      return f;
    };

    const flakes = Array.from({ length: count }, () => resetFlake({}, true));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        ctx.globalAlpha = f.opacity;
        ctx.drawImage(
          sprite,
          f.x - f.size * 0.5,
          f.y - f.size * 0.5,
          f.size,
          f.size
        );
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawStatic();
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * dt;

        if (f.y - f.size > height) {
          resetFlake(f, false);
        } else {
          const drawX =
            f.x + Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp;
          ctx.globalAlpha = f.opacity;
          ctx.drawImage(
            sprite,
            drawX - f.size * 0.5,
            f.y - f.size * 0.5,
            f.size,
            f.size
          );
        }
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize, { passive: true });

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
