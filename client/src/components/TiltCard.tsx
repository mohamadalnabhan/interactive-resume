import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function usePrefersReducedMotion() {
  return useMemo(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false,
    [],
  );
}

export function TiltCard({
  children,
  className,
  glare = true,
  "data-testid": testId,
}: {
  children: React.ReactNode;
  className?: string;
  glare?: boolean;
  "data-testid": string;
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const onMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;

    const rotY = (px - 0.5) * 12;
    const rotX = -(py - 0.5) * 10;

    const gx = px * 100;
    const gy = py * 100;

    setStyle({
      transform: `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`,
      transition: "transform 120ms ease-out",
      ...(glare
        ? ({
            ["--gx" as any]: `${gx}%`,
            ["--gy" as any]: `${gy}%`,
          } as React.CSSProperties)
        : null),
    });
  };

  const onLeave = () => {
    if (reduced) return;
    setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)", transition: "transform 260ms ease-out" });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
      data-testid={testId}
      className={cn(
        "relative rounded-2xl border border-border/60 bg-background/35 backdrop-blur-xl shadow-lg transition-shadow duration-300",
        "hover:shadow-xl",
        className,
      )}
    >
      {glare ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px 240px at var(--gx, 30%) var(--gy, 30%), rgba(255,255,255,.16), transparent 60%)",
          }}
        />
      ) : null}
      <div className="relative">{children}</div>
    </div>
  );
}
