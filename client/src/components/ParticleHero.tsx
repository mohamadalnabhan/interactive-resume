import { useEffect, useMemo, useRef } from "react";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function ParticleHero({
  className,
  "data-testid": testId,
}: {
  className?: string;
  "data-testid": string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const prefersReduced = useMemo(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false,
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (prefersReduced) {
      // Draw a subtle static sprinkle.
      const dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < 70; i++) {
        const x = rand(0, width);
        const y = rand(0, height);
        ctx.fillStyle = `rgba(186, 98, 255, ${rand(0.06, 0.18)})`;
        ctx.beginPath();
        ctx.arc(x, y, rand(0.6, 1.4), 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    let raf = 0;
    const particles = Array.from({ length: 90 }).map(() => ({
      x: rand(0, 1),
      y: rand(0, 1),
      r: rand(0.6, 2.2),
      vx: rand(-0.05, 0.05),
      vy: rand(-0.04, 0.04),
      a: rand(0.10, 0.26),
      hue: Math.random() > 0.75 ? 196 : 268,
    }));

    const resize = () => {
      const dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const step = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx / 100;
        p.y += p.vy / 100;

        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;
        if (p.y < -0.05) p.y = 1.05;
        if (p.y > 1.05) p.y = -0.05;

        const x = p.x * width;
        const y = p.y * height;

        ctx.fillStyle = `hsla(${p.hue}, 92%, 62%, ${p.a})`;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle connecting lines (rare)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]!;
          const b = particles[j]!;
          const dx = (a.x - b.x) * width;
          const dy = (a.y - b.y) * height;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 95) {
            ctx.strokeStyle = `rgba(186, 98, 255, ${0.06 * (1 - dist / 95)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x * width, a.y * height);
            ctx.lineTo(b.x * width, b.y * height);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(step);
    };

    resize();
    step();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      data-testid={testId}
      aria-hidden="true"
    />
  );
}
