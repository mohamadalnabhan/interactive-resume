import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BackToTopButton({ "data-testid": testId }: { "data-testid": string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onClick = () => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-5 z-40 sm:bottom-8 sm:right-8" data-testid={testId}>
      <Button
        type="button"
        onClick={onClick}
        className={cn(
          "group relative h-12 w-12 rounded-2xl border border-border/60 bg-background/45 p-0 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-background/60 hover:shadow-xl active:translate-y-0",
          visible ? "opacity-100" : "pointer-events-none opacity-0 translate-y-2",
        )}
        aria-label="Back to top"
        data-testid={`${testId}-button`}
      >
        <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/18 via-transparent to-accent/14 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <ArrowUp className="relative h-5 w-5 text-foreground/90 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </Button>
    </div>
  );
}
