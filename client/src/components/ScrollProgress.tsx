import { useActiveSection } from "@/components/ActiveSectionProvider";

export function ScrollProgress({ "data-testid": testId }: { "data-testid": string }) {
  const { progress } = useActiveSection();

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
      data-testid={testId}
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-primary via-accent to-primary/60 shadow-[0_8px_30px_-12px_hsl(var(--primary)/.65)] transition-[transform] duration-200 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
