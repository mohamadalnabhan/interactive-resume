import { cn } from "@/lib/utils";

export function FloatingShapes({ className, "data-testid": testId }: { className?: string; "data-testid": string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} data-testid={testId} aria-hidden="true">
      <div className="absolute -top-24 -left-28 h-72 w-72 rounded-full bg-primary/18 blur-3xl animate-[float_12s_ease-in-out_infinite]" />
      <div className="absolute top-24 -right-32 h-80 w-80 rounded-full bg-accent/14 blur-3xl animate-[float_14s_ease-in-out_infinite] [animation-delay:-4s]" />
      <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[hsl(330_82%_60%_/_0.12)] blur-3xl animate-[float_16s_ease-in-out_infinite] [animation-delay:-9s]" />

      <div className="absolute top-28 left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-[42%] bg-gradient-to-br from-primary/10 via-transparent to-accent/10 blur-2xl animate-[morph_18s_ease-in-out_infinite]" />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(0, 18px, 0) scale(1.04); }
        }
        @keyframes morph {
          0%, 100% { border-radius: 42% 58% 56% 44% / 46% 44% 56% 54%; }
          50% { border-radius: 56% 44% 42% 58% / 56% 60% 40% 44%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[float_12s_ease-in-out_infinite\\],
          .animate-\\[float_14s_ease-in-out_infinite\\],
          .animate-\\[float_16s_ease-in-out_infinite\\],
          .animate-\\[morph_18s_ease-in-out_infinite\\] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
