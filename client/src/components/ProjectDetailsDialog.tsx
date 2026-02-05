import { ExternalLink, Github, Layers, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  category: "React" | "Vue" | "Full-Stack";
  highlights: string[];
  links: { label: string; href: string; kind: "github" | "live" }[];
};

export function ProjectDetailsDialog({
  open,
  onOpenChange,
  project,
  "data-testid": testId,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  project: Project | null;
  "data-testid": string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[920px] overflow-hidden rounded-2xl border border-border/60 bg-background/55 p-0 shadow-2xl backdrop-blur-xl"
        data-testid={testId}
      >
        {project ? (
          <div className="mesh-bg">
            <div className="p-6 sm:p-7">
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <DialogTitle className="text-2xl sm:text-3xl">{project.title}</DialogTitle>
                    <p className="mt-2 text-sm sm:text-base text-muted-foreground">{project.tagline}</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2">
                    <Badge variant="secondary" className="rounded-full">
                      <Layers className="h-3.5 w-3.5 mr-1.5" />
                      {project.category}
                    </Badge>
                    <Badge className="rounded-full bg-primary text-primary-foreground">
                      <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                      Featured
                    </Badge>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                  <div className="glass-panel rounded-2xl p-5">
                    <h3 className="text-sm font-semibold tracking-wide text-foreground/90">
                      What I shipped
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                        Highlights
                      </div>
                      <ul className="mt-3 space-y-2">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm text-foreground/90">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/80 shadow-[0_0_0_4px_hsl(var(--primary)/.10)]" />
                            <span className="text-muted-foreground">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="glass-panel rounded-2xl p-5">
                    <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                      Stack
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="rounded-full bg-secondary/60 backdrop-blur-md"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-2">
                      {project.links.map((l) => (
                        <Button
                          key={l.href}
                          type="button"
                          onClick={() => window.open(l.href, "_blank", "noopener,noreferrer")}
                          data-testid={`${testId}-link-${project.id}-${l.kind}`}
                          className="group justify-between rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                        >
                          <span className="inline-flex items-center gap-2">
                            {l.kind === "github" ? (
                              <Github className="h-4 w-4" />
                            ) : (
                              <ExternalLink className="h-4 w-4" />
                            )}
                            {l.label}
                          </span>
                          <span className="opacity-80 transition-transform duration-300 group-hover:translate-x-0.5">
                            ↗
                          </span>
                        </Button>
                      ))}

                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => onOpenChange(false)}
                        data-testid={`${testId}-close`}
                        className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:bg-background/55"
                      >
                        Close
                      </Button>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-border/60 bg-background/30 p-4 backdrop-blur-md">
                    <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                      Note
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Links are placeholders. In a real resume, these would point to a live demo and repo.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-border/80 to-transparent" />
            <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="text-xs text-muted-foreground">
                Press <span className="font-mono text-foreground/80">Esc</span> to close.
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="rounded-full">
                  {project.category}
                </Badge>
                <Badge className="rounded-full bg-primary text-primary-foreground">Glass UI</Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <DialogHeader>
              <DialogTitle>Project</DialogTitle>
            </DialogHeader>
            <p className="mt-2 text-sm text-muted-foreground">No project selected.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
