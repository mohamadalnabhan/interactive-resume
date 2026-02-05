import { useMemo } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { useActiveSection, type ResumeSectionId } from "@/components/ActiveSectionProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Download, Sparkles } from "lucide-react";

const sections: { id: ResumeSectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function StickyResumeNav({ "data-testid": testId }: { "data-testid": string }) {
  const { active, scrollTo } = useActiveSection();

  const cv = useMemo(() => {
    // Minimal CV plaintext to satisfy “download CV button” without backend.
    return `Alex Morgan — Senior Frontend Developer

Summary
- 10+ years building design-forward, high-performance web apps.
- React/TypeScript specialist with strong UI systems + motion.
- Obsessed with accessibility, micro-interactions, and DX.

Core Skills
- React, TypeScript, Vite, TanStack Query
- CSS architecture, Tailwind, design systems
- Motion, performance profiling, component APIs
- Testing mindset, UI resiliency

Experience Highlights
- Led migrations to modern stacks, cut bundle size and improved Core Web Vitals
- Built component libraries, patterns, and guidelines adopted org-wide

Contact
- alex.morgan@example.com
- +1 (555) 012-4820
- Remote / NYC
`;
  }, []);

  const onDownload = () => downloadTextFile("Alex-Morgan-CV.txt", cv);

  return (
    <div
      className="fixed left-0 right-0 top-0 z-40"
      data-testid={testId}
      aria-label="Sticky navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <div className="glass-panel mesh-bg rounded-2xl px-3 py-3 sm:px-4 sm:py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="relative grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35 shadow-sm backdrop-blur-xl">
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/28 via-transparent to-accent/18" />
                <Sparkles className="relative h-5 w-5 text-foreground/90" />
              </div>

              <div className="hidden sm:block">
                <div className="text-sm font-semibold leading-none">Alex Morgan</div>
                <div className="mt-1 text-xs text-muted-foreground">Senior Frontend Developer</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
              {sections.map((s) => {
                const isActive = s.id === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollTo(s.id)}
                    data-testid={`${testId}-link-${s.id}`}
                    className={cn(
                      "relative rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-300",
                      "hover:-translate-y-0.5 hover:bg-background/45 hover:shadow-sm",
                      "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 focus-visible:border-primary/40 border border-transparent",
                      isActive
                        ? "text-foreground border-border/60 bg-background/45 shadow-sm"
                        : "text-muted-foreground",
                    )}
                  >
                    {isActive ? (
                      <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
                    ) : null}
                    {s.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="hidden"
                data-testid={`${testId}-hidden-home-link`}
              >
                Home
              </Link>

              <Button
                type="button"
                variant="secondary"
                onClick={onDownload}
                data-testid={`${testId}-download`}
                className="hidden sm:inline-flex group rounded-xl border border-border/60 bg-background/40 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
              >
                <Download className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:translate-y-[-1px]" />
                Download CV
              </Button>

              <ThemeToggle data-testid={`${testId}-theme`} />

              <div className="md:hidden">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    // On mobile, cycle to next section for quick navigation.
                    const idx = sections.findIndex((s) => s.id === active);
                    const next = sections[(idx + 1) % sections.length]!;
                    scrollTo(next.id);
                  }}
                  data-testid={`${testId}-mobile-next`}
                  className="rounded-xl border border-border/60 bg-background/40 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-3 md:hidden flex items-center gap-2 overflow-x-auto scrollbar-none">
            {sections.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  data-testid={`${testId}-chip-${s.id}`}
                  className={cn(
                    "shrink-0 glass-chip rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300",
                    "hover:-translate-y-0.5 hover:shadow-sm",
                    isActive ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.label}
                </button>
              );
            })}

            <Button
              type="button"
              variant="secondary"
              onClick={onDownload}
              data-testid={`${testId}-download-mobile`}
              className="shrink-0 rounded-xl border border-border/60 bg-background/40 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
            >
              <Download className="h-4 w-4 mr-2" />
              CV
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
