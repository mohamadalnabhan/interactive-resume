import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { TiltCard } from "@/components/TiltCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

export default function StyleGuide() {
  const [open, setOpen] = useState(false);

  const palette = useMemo(
    () => [
      { name: "Background", var: "--background" },
      { name: "Card", var: "--card" },
      { name: "Border", var: "--border" },
      { name: "Primary", var: "--primary" },
      { name: "Accent", var: "--accent" },
      { name: "Destructive", var: "--destructive" },
    ],
    [],
  );

  return (
    <div className="min-h-screen mesh-bg py-10" data-testid="styleguide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-muted-foreground">
              Internal
            </div>
            <h1 className="mt-2 text-3xl sm:text-4xl">UI Style Guide</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              A quick page to verify glassmorphism, typography, and motion tokens.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle data-testid="styleguide-theme" />
            <Link
              href="/"
              className="rounded-xl border border-border/60 bg-background/35 px-4 py-2 text-sm font-semibold text-foreground/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
              data-testid="styleguide-home-link"
            >
              Back to resume
            </Link>
          </div>
        </header>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6">
              <div className="text-sm font-semibold">Buttons</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button data-testid="sg-btn-primary" className="rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30">
                  Primary
                </Button>
                <Button data-testid="sg-btn-secondary" variant="secondary" className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md">
                  Secondary
                </Button>
                <Button data-testid="sg-btn-disabled" disabled className="rounded-xl">
                  Disabled
                </Button>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="text-sm font-semibold">Inputs</div>
              <div className="mt-4 space-y-3">
                <Input data-testid="sg-input" placeholder="Beautiful input…" className="h-12 rounded-2xl bg-background/35 border-2 border-border/60 backdrop-blur-md px-4 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200" />
                <Textarea data-testid="sg-textarea" placeholder="Textarea…" className="min-h-[120px] rounded-2xl bg-background/35 border-2 border-border/60 backdrop-blur-md px-4 py-4 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200" />
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="text-sm font-semibold">Dialog</div>
              <div className="mt-4">
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="sg-dialog-open" variant="secondary" className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md">
                      Open dialog
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-2xl border border-border/60 bg-background/55 backdrop-blur-xl shadow-2xl">
                    <DialogHeader>
                      <DialogTitle>Glass Dialog</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-muted-foreground">
                      This is a sanity check for backdrop blur and borders.
                    </p>
                    <div className="mt-4 flex justify-end">
                      <Button data-testid="sg-dialog-close" onClick={() => setOpen(false)} className="rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25">
                        Close
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <TiltCard data-testid="sg-tilt" className="overflow-hidden">
              <div className="mesh-bg p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold tracking-[0.22em] uppercase text-muted-foreground">
                      Tilt card
                    </div>
                    <div className="mt-2 text-2xl sm:text-3xl">Depth + glare</div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Hover to see subtle 3D tilt and light glare (reduced-motion aware).
                    </p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-background/35">
                    <Sparkles className="h-5 w-5 text-foreground/85" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Glass", "Violet", "Blur", "Depth", "Motion"].map((t) => (
                    <Badge
                      key={t}
                      className={cn(
                        "rounded-full",
                        t === "Violet"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary/60 text-secondary-foreground",
                      )}
                      data-testid={`sg-badge-${t}`}
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </TiltCard>

            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="text-sm font-semibold">Palette</div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {palette.map((p) => (
                  <div
                    key={p.var}
                    className="rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md"
                    data-testid={`sg-color-${p.name}`}
                  >
                    <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                      {p.name}
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-2xl border border-border/60"
                        style={{ background: `hsl(var(${p.var}))` }}
                      />
                      <div className="text-xs text-muted-foreground">{p.var}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 bg-background/25 p-6 backdrop-blur-md">
              <div className="text-sm font-semibold">Route</div>
              <p className="mt-2 text-sm text-muted-foreground">
                This page exists mainly for QA and future iterations. Keep it in the app as a private route.
              </p>
              <div className="mt-4">
                <Link
                  href="/"
                  className="inline-flex rounded-xl bg-gradient-to-r from-primary to-primary/80 px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                  data-testid="sg-back"
                >
                  Return to resume
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
