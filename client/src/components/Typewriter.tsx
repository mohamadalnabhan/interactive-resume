import { useEffect, useMemo, useState } from "react";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

export function Typewriter({
  lines,
  speedMs = 22,
  pauseMs = 900,
  className,
  "data-testid": testId,
}: {
  lines: string[];
  speedMs?: number;
  pauseMs?: number;
  className?: string;
  "data-testid": string;
}) {
  const reduced = usePrefersReducedMotion();
  const full = useMemo(() => lines.join("\n"), [lines]);

  const [text, setText] = useState(reduced ? full : "");
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (reduced) return;

    let mounted = true;
    let i = 0;

    const tick = () => {
      if (!mounted) return;
      i += 1;
      setText(full.slice(0, i));
      if (i >= full.length) {
        setDone(true);
        return;
      }
      window.setTimeout(tick, speedMs);
    };

    const start = window.setTimeout(tick, 280);
    return () => {
      mounted = false;
      window.clearTimeout(start);
    };
  }, [full, reduced, speedMs]);

  return (
    <div className={className} data-testid={testId} aria-label="Typewriter intro">
      <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed text-muted-foreground">
        <span className="text-foreground/90 font-semibold">{text}</span>
        {!done ? (
          <span className="inline-block w-[0.6ch] translate-y-[1px] animate-[blink_1s_steps(1,end)_infinite] text-primary">
            |
          </span>
        ) : null}
      </pre>

      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>

      {!done ? (
        <div className="sr-only" aria-live="polite">
          Typing…
        </div>
      ) : (
        <div className="sr-only" aria-live="polite">
          Intro loaded.
        </div>
      )}

      {done ? (
        <div
          className="mt-3 text-xs text-muted-foreground/80"
          data-testid={`${testId}-hint`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1.5 backdrop-blur-md">
            Tip: press <span className="font-mono text-foreground/90">Tab</span> to explore.
          </span>
        </div>
      ) : (
        <div className="sr-only" aria-live="off">
          {/* keep layout stable */}
        </div>
      )}

      {!reduced ? (
        <div className="mt-0.5 h-0" aria-hidden="true">
          {/* pauseMs used for future expansions */}
          <span style={{ display: "none" }}>{pauseMs}</span>
        </div>
      ) : null}
    </div>
  );
}
