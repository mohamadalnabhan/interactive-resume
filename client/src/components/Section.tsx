import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useActiveSection, type ResumeSectionId } from "@/components/ActiveSectionProvider";

export function Section({
  id,
  title,
  kicker,
  className,
  children,
  "data-testid": testId,
}: {
  id: ResumeSectionId;
  title: string;
  kicker?: string;
  className?: string;
  children: React.ReactNode;
  "data-testid": string;
}) {
  const { registerSection } = useActiveSection();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (ref.current) registerSection(id, ref.current);
    return () => registerSection(id, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id={id}
      ref={ref as any}
      className={cn("scroll-mt-28", className)}
      data-testid={testId}
      aria-label={title}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8 md:mb-10">
          {kicker ? (
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-muted-foreground">
              {kicker}
            </p>
          ) : null}
          <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl leading-[1.02] text-balance">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
