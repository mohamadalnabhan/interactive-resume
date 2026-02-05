import { useMemo, useRef, useState } from "react";
import { ActiveSectionProvider, useActiveSection } from "@/components/ActiveSectionProvider";
import { StickyResumeNav } from "@/components/StickyResumeNav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Section } from "@/components/Section";
import { Typewriter } from "@/components/Typewriter";
import { SocialDock } from "@/components/SocialDock";
import { ParticleHero } from "@/components/ParticleHero";
import { FloatingShapes } from "@/components/FloatingShapes";
import { TiltCard } from "@/components/TiltCard";
import { ProjectDetailsDialog, type Project } from "@/components/ProjectDetailsDialog";
import { ContactCard } from "@/components/ContactCard";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import {
  ArrowDown,
  CheckCircle2,
  Code2,
  Cpu,
  Sparkles,
  Swords,
  Timer,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useContactResume } from "@/hooks/use-resume";

type Skill = {
  name: string;
  group: "Core" | "UI" | "Performance" | "Tooling";
  level: number; // 0..100
};

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

function Radial({
  value,
  label,
  sub,
  "data-testid": testId,
}: {
  value: number;
  label: string;
  sub: string;
  "data-testid": string;
}) {
  const pct = clamp(value, 0, 100);
  return (
    <div
      className="glass-panel rounded-2xl p-5 sm:p-6"
      data-testid={testId}
      aria-label={label}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">{label}</div>
          <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
        </div>
        <div className="h-10 w-10 rounded-2xl border border-border/60 bg-background/35 backdrop-blur-md grid place-items-center">
          <Sparkles className="h-4 w-4 text-foreground/85" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative h-20 w-20">
          <svg viewBox="0 0 120 120" className="h-20 w-20 -rotate-90">
            <defs>
              <linearGradient id={`grad-${testId}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="1" />
                <stop offset="60%" stopColor="hsl(var(--accent))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="46"
              stroke="hsl(var(--border) / 0.7)"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="60"
              cy="60"
              r="46"
              stroke={`url(#grad-${testId})`}
              strokeWidth="10"
              strokeLinecap="round"
              fill="transparent"
              strokeDasharray={`${(pct / 100) * 289} 289`}
              className="drop-shadow-[0_10px_26px_hsl(var(--primary)/.25)]"
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-lg font-extrabold">{pct}%</div>
          </div>
        </div>

        <div className="flex-1">
          <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
            Signal
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-border/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary/70 transition-all duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            Consistent delivery under design constraints.
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({
  year,
  title,
  company,
  bullets,
  tags,
  icon,
  "data-testid": testId,
}: {
  year: string;
  title: string;
  company: string;
  bullets: string[];
  tags: string[];
  icon: React.ReactNode;
  "data-testid": string;
}) {
  return (
    <div className="relative" data-testid={testId}>
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-muted-foreground">
              {year}
            </div>
            <div className="mt-2 text-xl sm:text-2xl">{title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{company}</div>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-background/35 backdrop-blur-md">
            {icon}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {bullets.map((b) => (
            <div key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/80 shadow-[0_0_0_4px_hsl(var(--primary)/.10)]" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="rounded-full bg-secondary/55 backdrop-blur-md"
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCarousel({
  projects,
  onOpen,
  "data-testid": testId,
}: {
  projects: Project[];
  onOpen: (p: Project) => void;
  "data-testid": string;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (dx: number) => {
    const el = rowRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    el.scrollBy({ left: dx, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div data-testid={testId}>
      <div className="flex items-center justify-between gap-2">
        <div className="text-sm font-semibold">Swipeable deck</div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => scrollBy(-340)}
            data-testid={`${testId}-prev`}
            className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:bg-background/55"
          >
            Prev
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => scrollBy(340)}
            data-testid={`${testId}-next`}
            className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:bg-background/55"
          >
            Next
          </Button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="mt-4 flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory"
        data-testid={`${testId}-row`}
      >
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpen(p)}
            data-testid={`${testId}-card-${p.id}`}
            className="snap-start text-left"
          >
            <TiltCard data-testid={`${testId}-tilt-${p.id}`} className="w-[82vw] max-w-[360px] overflow-hidden">
              <div className="mesh-bg p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-lg font-bold">{p.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{p.tagline}</div>
                  </div>
                  <Badge className="rounded-full bg-primary text-primary-foreground">{p.category}</Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.slice(0, 4).map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="rounded-full bg-secondary/60 backdrop-blur-md"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="mt-5 text-xs text-muted-foreground">
                  Tap for details →
                </div>
              </div>
            </TiltCard>
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const { scrollTo } = useActiveSection();

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32" data-testid="hero">
      <div className="absolute inset-0">
        <FloatingShapes data-testid="hero-shapes" />
        <ParticleHero data-testid="hero-particles" className="absolute inset-0 opacity-70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="animate-in">
              <Badge
                variant="secondary"
                className="glass-chip rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.22em] uppercase"
                data-testid="hero-badge"
              >
                Glass UI • Bold Violet • Motion
              </Badge>

              <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl leading-[0.98] text-balance">
                Alex Morgan
                <span className="block mt-2 bg-gradient-to-r from-primary via-accent to-primary/70 bg-clip-text text-transparent">
                  Senior Frontend Developer
                </span>
              </h1>

              <div className="mt-6">
                <Typewriter
                  data-testid="hero-typewriter"
                  lines={[
                    "I design & build premium interfaces that feel effortless.",
                    "TypeScript + React + motion, with an obsession for detail.",
                    "Here’s a single-page resume you can actually interact with.",
                  ]}
                />
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
                <Button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  data-testid="hero-cta-projects"
                  className="group rounded-xl px-6 py-6 sm:py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  View featured projects
                  <span className="ml-2 opacity-85 transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => scrollTo("contact")}
                  data-testid="hero-cta-contact"
                  className="rounded-xl px-6 py-6 sm:py-3 border border-border/60 bg-background/35 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
                >
                  Let’s talk
                </Button>

                <div className="pt-1 sm:pt-0 sm:ml-auto">
                  <SocialDock onJumpToContact={() => scrollTo("contact")} />
                </div>
              </div>

              <div className="mt-10 hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
                <div className="h-px flex-1 bg-gradient-to-r from-border/20 via-border/80 to-border/20" />
                <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/30 px-3 py-1.5 backdrop-blur-md">
                  Scroll
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-border/20 via-border/80 to-border/20" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <div className="animate-in stagger-2">
              <div className="glass-panel rounded-3xl p-6 sm:p-7 mesh-bg">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold tracking-[0.22em] uppercase text-muted-foreground">
                      Snapshot
                    </div>
                    <div className="mt-2 text-2xl sm:text-3xl leading-[1.05]">
                      Craft, speed, and calm under pressure.
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">
                      I’m the person you call when the UI has to ship, look stunning, and still be accessible.
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { label: "Design systems", icon: <Wand2 className="h-4 w-4" /> },
                    { label: "Motion polish", icon: <Sparkles className="h-4 w-4" /> },
                    { label: "Perf tuning", icon: <Timer className="h-4 w-4" /> },
                    { label: "DX empathy", icon: <Cpu className="h-4 w-4" /> },
                  ].map((it) => (
                    <div
                      key={it.label}
                      className="group rounded-2xl border border-border/60 bg-background/30 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-background/45 hover:shadow-md"
                      data-testid={`hero-snapshot-${it.label.replace(/\s/g, "-")}`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground/90">
                        <span className="grid h-9 w-9 place-items-center rounded-2xl border border-border/60 bg-background/35 transition-all duration-300 group-hover:border-primary/30">
                          {it.icon}
                        </span>
                        <span className="leading-tight">{it.label}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <div className="relative mx-auto h-44 w-44">
                    <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-primary via-accent to-primary/70 blur-[10px] opacity-40" />
                    <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-primary/60 via-transparent to-accent/60 animate-[spin_12s_linear_infinite]" />
                    <div className="absolute inset-[10px] rounded-[26px] border border-border/60 bg-background/35 backdrop-blur-xl shadow-xl grid place-items-center">
                      <div className="text-center">
                        <div className="text-3xl font-extrabold">AM</div>
                        <div className="mt-1 text-xs text-muted-foreground">Avatar</div>
                      </div>
                    </div>
                    <style>{`
                      @keyframes spin { to { transform: rotate(360deg); } }
                      @media (prefers-reduced-motion: reduce) {
                        .animate-\\[spin_12s_linear_infinite\\] { animation: none !important; }
                      }
                    `}</style>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_6px_hsl(var(--accent)/.10)]" />
                  <div className="text-xs text-muted-foreground">
                    Open to impactful roles (frontend lead / staff).
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    onClick={() => scrollTo("experience")}
                    data-testid="hero-jump-experience"
                    className="rounded-xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                  >
                    Explore experience
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => scrollTo("skills")}
                    data-testid="hero-jump-skills"
                    className="rounded-xl border border-border/60 bg-background/35 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
                  >
                    Skills matrix
                  </Button>
                </div>
              </div>

              <div className="mt-4 text-center sm:hidden">
                <button
                  type="button"
                  onClick={() => scrollTo("skills")}
                  data-testid="hero-scroll-cue-mobile"
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/30 px-4 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-md transition-all duration-300 hover:bg-background/45"
                >
                  Scroll
                  <ArrowDown className="h-4 w-4 animate-bounce" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-border/80 to-transparent" />
      </div>
    </section>
  );
}

function Skills() {
  const skills: Skill[] = useMemo(
    () => [
      { name: "React", group: "Core", level: 95 },
      { name: "TypeScript", group: "Core", level: 92 },
      { name: "CSS Architecture", group: "UI", level: 93 },
      { name: "Motion & Micro-interactions", group: "UI", level: 88 },
      { name: "Performance (CWV)", group: "Performance", level: 86 },
      { name: "Accessibility", group: "UI", level: 90 },
      { name: "TanStack Query", group: "Tooling", level: 84 },
      { name: "Testing mindset", group: "Tooling", level: 78 },
      { name: "Node/Express", group: "Core", level: 72 },
      { name: "Vue", group: "Core", level: 70 },
      { name: "Design systems", group: "UI", level: 91 },
      { name: "Build tooling", group: "Tooling", level: 80 },
    ],
    [],
  );

  const groups = useMemo(() => {
    const m = new Map<string, Skill[]>();
    skills.forEach((s) => {
      const k = s.group;
      m.set(k, [...(m.get(k) ?? []), s]);
    });
    return Array.from(m.entries());
  }, [skills]);

  return (
    <Section
      id="skills"
      title="Skills that ship"
      kicker="Capabilities"
      className="py-14 sm:py-18"
      data-testid="skills"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Radial value={94} label="UI Craft" sub="Design-forward components" data-testid="skills-radial-ui" />
            <Radial value={88} label="System Thinking" sub="Reusable patterns & APIs" data-testid="skills-radial-system" />
            <Radial value={86} label="Performance" sub="Vite + profiling + budgets" data-testid="skills-radial-perf" />
            <Radial value={90} label="Accessibility" sub="Keyboard-first + ARIA" data-testid="skills-radial-a11y" />
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Proficiency matrix</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  A quick heatmap of focus areas.
                </div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Code2 className="h-4 w-4 text-foreground/85" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skills.slice(0, 8).map((s) => (
                <div
                  key={s.name}
                  className="rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md transition-all duration-300 hover:bg-background/40 hover:shadow-sm"
                  data-testid={`skills-matrix-${s.name}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">{s.name}</div>
                    <Badge className="rounded-full bg-primary/15 text-foreground border border-primary/20">
                      {s.level}%
                    </Badge>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-border/60">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary/70 transition-all duration-500 ease-out"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">{s.group}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Tag cloud</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Tools I reach for when building premium experiences.
                </div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Swords className="h-4 w-4 text-foreground/85" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s.name}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold",
                    "border border-border/60 bg-background/25 backdrop-blur-md",
                    "transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/40 hover:shadow-sm",
                  )}
                  style={{
                    boxShadow: `0 0 0 1px hsl(var(--primary) / ${(s.level / 100) * 0.10}) inset`,
                  }}
                  data-testid={`skills-tag-${s.name}`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="text-sm font-semibold">Signal by category</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Where I tend to drive impact.
            </div>

            <div className="mt-4 space-y-3">
              {groups.map(([group, list]) => {
                const avg =
                  list.reduce((acc, s) => acc + s.level, 0) / Math.max(1, list.length);
                return (
                  <div
                    key={group}
                    className="rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md"
                    data-testid={`skills-group-${group}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-semibold">{group}</div>
                      <Badge className="rounded-full bg-primary text-primary-foreground">
                        {Math.round(avg)}%
                      </Badge>
                    </div>
                    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-border/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary/70 transition-all duration-500 ease-out"
                        style={{ width: `${avg}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Alert className="rounded-2xl border border-border/60 bg-background/30 backdrop-blur-md" data-testid="skills-alert">
            <AlertTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              How I work
            </AlertTitle>
            <AlertDescription className="mt-2 text-sm text-muted-foreground">
              I start with a strong visual direction, then enforce consistency with tokens and reusable components.
              Motion is intentional, performance is budgeted, and accessibility is non-negotiable.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  const items = useMemo(
    () => [
      {
        year: "2023 — Now",
        title: "Staff Frontend Engineer",
        company: "Nebula Commerce",
        bullets: [
          "Shipped a new glassmorphism UI system and component kit used across 6 teams.",
          "Improved Core Web Vitals (LCP -27%, INP -38%) via code-splitting, image policy, and memoization.",
          "Introduced motion guidelines + reduced-motion fallbacks to unify product feel.",
        ],
        tags: ["React", "TypeScript", "Design System", "Perf"],
        icon: <Sparkles className="h-5 w-5 text-foreground/85" />,
      },
      {
        year: "2020 — 2023",
        title: "Senior Frontend Developer",
        company: "Aurora Studio",
        bullets: [
          "Led a SPA redesign from legacy CSS to Tailwind, cutting UI bugs by ~40%.",
          "Built a rich forms framework (validation, field-level errors, autosave patterns).",
          "Mentored engineers on component architecture, accessibility, and testing strategy.",
        ],
        tags: ["UI Architecture", "Tailwind", "A11y", "Mentorship"],
        icon: <Code2 className="h-5 w-5 text-foreground/85" />,
      },
      {
        year: "2017 — 2020",
        title: "Frontend Engineer",
        company: "Pulse Analytics",
        bullets: [
          "Built dashboards with data visualization patterns and UX for dense workflows.",
          "Implemented query caching + optimistic UI for snappy interactions.",
          "Created an internal playground for components, docs, and usage examples.",
        ],
        tags: ["Dashboards", "Caching", "Docs"],
        icon: <Cpu className="h-5 w-5 text-foreground/85" />,
      },
    ],
    [],
  );

  return (
    <Section
      id="experience"
      title="Experience timeline"
      kicker="Impact"
      className="py-14 sm:py-18"
      data-testid="experience"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Story in one paragraph</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  I’ve spent the last decade building UI surfaces where craft matters:
                  design systems, product experiences, and performance-sensitive apps.
                  I’m comfortable owning the full frontend—from tokens and components to data flows and instrumentation.
                </p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Timer className="h-4 w-4 text-foreground/85" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { k: "Design", v: "Token-driven" },
                { k: "Motion", v: "Intentional" },
                { k: "A11y", v: "Keyboard-first" },
                { k: "Perf", v: "Budgeted" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md"
                  data-testid={`experience-metric-${m.k}`}
                >
                  <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                    {m.k}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{m.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="text-sm font-semibold">Mobile timeline</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Swipe horizontally on small screens.
            </div>

            <div className="mt-4 flex gap-4 overflow-x-auto scrollbar-none snap-x snap-mandatory md:hidden">
              {items.map((it) => (
                <div key={it.year} className="snap-start w-[86vw] max-w-[420px]">
                  <TimelineItem
                    {...it}
                    data-testid={`experience-mobile-${it.year}`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 hidden md:block">
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-border/70 to-transparent" />
                <div className="space-y-5">
                  {items.map((it) => (
                    <div key={it.year} className="relative pl-14">
                      <div className="absolute left-[18px] top-7 h-4 w-4 rounded-full bg-primary shadow-[0_0_0_6px_hsl(var(--primary)/.12)]" />
                      <TimelineItem
                        {...it}
                        data-testid={`experience-desktop-${it.year}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Principles</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  The rules I refuse to break.
                </div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Wand2 className="h-4 w-4 text-foreground/85" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  title: "Micro-interactions everywhere",
                  body: "Every hover, focus, and state change communicates.",
                },
                {
                  title: "Accessible by default",
                  body: "Keyboard paths are a first-class citizen.",
                },
                {
                  title: "Performance is a feature",
                  body: "Animations don’t ship if they cost the UX.",
                },
                {
                  title: "Design systems over one-offs",
                  body: "Consistency is speed, and speed is quality.",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border/60 bg-background/25 p-5 backdrop-blur-md transition-all duration-300 hover:bg-background/40 hover:shadow-sm"
                  data-testid={`experience-principle-${p.title}`}
                >
                  <div className="text-base font-bold">{p.title}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{p.body}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="text-sm font-semibold">What teams say</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Fictional endorsements, real vibe.
            </div>

            <div className="mt-4 space-y-3">
              {[
                {
                  quote:
                    "Alex makes interfaces feel inevitable—like they’ve always existed.",
                  who: "Product Design Lead",
                },
                {
                  quote:
                    "We shipped faster because the component APIs were predictable and documented.",
                  who: "Engineering Manager",
                },
                {
                  quote:
                    "The performance wins were invisible… which is the point.",
                  who: "Platform Engineer",
                },
              ].map((t, idx) => (
                <TiltCard
                  key={t.who}
                  data-testid={`experience-testimonial-${idx}`}
                  className="overflow-hidden"
                >
                  <div className="mesh-bg p-5 sm:p-6">
                    <div className="text-sm leading-relaxed text-muted-foreground">
                      “{t.quote}”
                    </div>
                    <div className="mt-3 text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                      {t.who}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<"All" | "React" | "Vue" | "Full-Stack">("All");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const projects: Project[] = useMemo(
    () => [
      {
        id: "violet-ui",
        title: "Violet UI Kit",
        tagline: "A glassmorphism component library with motion guidelines.",
        description:
          "Built a token-driven UI kit with consistent spacing rhythm, interactive states, and reduced-motion fallbacks. Included a visual regression harness and documentation patterns that made adoption frictionless across teams.",
        stack: ["React", "TypeScript", "Tailwind", "Radix", "Storybook"],
        category: "React",
        highlights: [
          "Designed component APIs with composability + accessibility in mind.",
          "Created motion primitives and state transitions with 300ms ease defaults.",
          "Established token strategy (color, elevation, radii, typography).",
        ],
        links: [
          { label: "View repository", href: "https://github.com/", kind: "github" },
          { label: "Live preview", href: "https://example.com/", kind: "live" },
        ],
      },
      {
        id: "insight-dash",
        title: "Insight Dashboard",
        tagline: "Dense analytics, calm UI, fast navigation.",
        description:
          "A dashboard designed for high-frequency workflows: instant filtering, saved views, and an information hierarchy that keeps cognitive load low. Implemented caching, query prefetching, and skeleton strategies for perceived performance.",
        stack: ["React", "TanStack Query", "Recharts", "Vite", "A11y"],
        category: "Full-Stack",
        highlights: [
          "Built caching + invalidation patterns for real-time-ish feel.",
          "Introduced keyboard-first navigation and focus management.",
          "Reduced bundle size with route-based chunking and perf budgets.",
        ],
        links: [
          { label: "View repository", href: "https://github.com/", kind: "github" },
          { label: "Case study", href: "https://example.com/", kind: "live" },
        ],
      },
      {
        id: "motion-landing",
        title: "Motion Landing",
        tagline: "High-impact hero, subtle depth, no gimmicks.",
        description:
          "A marketing surface with scroll-triggered reveals and micro-interactions that feel premium. Balanced motion and readability, and shipped a reduced-motion mode that retains hierarchy without animation.",
        stack: ["Vue", "Vite", "CSS", "Motion", "SEO"],
        category: "Vue",
        highlights: [
          "Designed animation staging and staggered reveals for delight.",
          "Implemented gradients + noise textures for depth without images.",
          "Optimized LCP by avoiding heavy hero media and using vector details.",
        ],
        links: [
          { label: "View repository", href: "https://github.com/", kind: "github" },
          { label: "Live preview", href: "https://example.com/", kind: "live" },
        ],
      },
      {
        id: "forms-foundry",
        title: "Forms Foundry",
        tagline: "A form system that scales with your product.",
        description:
          "A composable form layer that standardizes validation, inline errors, async submit states, and autosave behaviors. Designed to reduce bugs and speed up feature delivery with consistent UX patterns.",
        stack: ["React", "react-hook-form", "Zod", "UX patterns"],
        category: "React",
        highlights: [
          "Unified field components with consistent spacing and error messaging.",
          "Introduced async state patterns and optimistic UI guidance.",
          "Created templates for complex flows (wizards, drafts, confirm modals).",
        ],
        links: [
          { label: "View repository", href: "https://github.com/", kind: "github" },
          { label: "Docs preview", href: "https://example.com/", kind: "live" },
        ],
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter, projects]);

  const onOpen = (p: Project) => {
    setSelected(p);
    setOpen(true);
  };

  return (
    <Section
      id="projects"
      title="Featured projects"
      kicker="Work"
      className="py-14 sm:py-18"
      data-testid="projects"
    >
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-sm font-semibold">Filter</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Choose a slice of work (cards tilt on hover).
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", "React", "Vue", "Full-Stack"] as const).map((f) => {
              const active = f === filter;
              return (
                <Button
                  key={f}
                  type="button"
                  variant={active ? "default" : "secondary"}
                  onClick={() => setFilter(f)}
                  data-testid={`projects-filter-${f}`}
                  className={cn(
                    "rounded-xl transition-all duration-300",
                    active
                      ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                      : "border border-border/60 bg-background/35 backdrop-blur-md hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md",
                  )}
                >
                  {f}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpen(p)}
              data-testid={`projects-card-${p.id}`}
              className="text-left"
            >
              <TiltCard data-testid={`projects-tilt-${p.id}`} className="h-full overflow-hidden">
                <div className="mesh-bg p-5 sm:p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xl font-bold">{p.title}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{p.tagline}</div>
                    </div>
                    <Badge className="rounded-full bg-primary/15 text-foreground border border-primary/20">
                      {p.category}
                    </Badge>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.slice(0, 3).map((t) => (
                      <Badge key={t} variant="secondary" className="rounded-full bg-secondary/60 backdrop-blur-md">
                        {t}
                      </Badge>
                    ))}
                    {p.stack.length > 3 ? (
                      <Badge variant="secondary" className="rounded-full bg-secondary/60 backdrop-blur-md">
                        +{p.stack.length - 3}
                      </Badge>
                    ) : null}
                  </div>

                  <div className="mt-5 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {p.description}
                  </div>

                  <div className="mt-auto pt-5 flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">Open details</div>
                    <span className="text-xs font-semibold text-primary">↗</span>
                  </div>
                </div>
              </TiltCard>
            </button>
          ))}
        </div>

        <div className="mt-7 md:hidden">
          <ProjectCarousel projects={filtered} onOpen={onOpen} data-testid="projects-carousel" />
        </div>
      </div>

      <ProjectDetailsDialog
        open={open}
        onOpenChange={setOpen}
        project={selected}
        data-testid="projects-modal"
      />
    </Section>
  );
}

function Contact() {
  const contact = useContactResume();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    if (form.message.trim().length > 0 && form.message.trim().length < 10)
      e.message = "Add a touch more detail (10+ chars).";
    return e;
  }, [form]);

  const canSubmit = Object.keys(errors).length === 0 && !contact.isPending;

  const setField = (key: keyof typeof form, value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
  };

  const submit = async () => {
    setTouched({ name: true, email: true, company: true, message: true });
    if (Object.keys(errors).length) return;

    contact.mutate(
      {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() ? form.company.trim() : undefined,
        message: form.message.trim(),
      },
      {
        onSuccess: () => {
          setForm({ name: "", email: "", company: "", message: "" });
          setTouched({});
        },
      },
    );
  };

  const Field = ({
    label,
    value,
    onChange,
    error,
    textarea,
    name,
    testId,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
    textarea?: boolean;
    name: string;
    testId: string;
  }) => {
    const isTouched = !!touched[name];
    const showError = isTouched && !!error;
    return (
      <div className="relative" data-testid={testId}>
        <div className="relative">
          {textarea ? (
            <Textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, [name]: true }))}
              className={cn(
                "min-h-[140px] resize-none rounded-2xl bg-background/35 border-2 border-border/60 backdrop-blur-md px-4 py-4",
                "text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200",
                showError ? "border-destructive focus:border-destructive focus:ring-destructive/10" : "",
              )}
              placeholder={label}
              data-testid={`${testId}-input`}
            />
          ) : (
            <Input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, [name]: true }))}
              className={cn(
                "h-12 rounded-2xl bg-background/35 border-2 border-border/60 backdrop-blur-md px-4",
                "text-sm text-foreground placeholder:text-transparent focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200",
                showError ? "border-destructive focus:border-destructive focus:ring-destructive/10" : "",
              )}
              placeholder={label}
              data-testid={`${testId}-input`}
            />
          )}

          <label
            className={cn(
              "pointer-events-none absolute left-4 transition-all duration-200",
              "text-xs font-semibold tracking-[0.20em] uppercase",
              value
                ? "top-2 text-muted-foreground"
                : textarea
                  ? "top-4 text-muted-foreground/70"
                  : "top-1/2 -translate-y-1/2 text-muted-foreground/70",
            )}
          >
            {label}
          </label>
        </div>

        <div className="mt-2 min-h-5">
          {showError ? (
            <div className="text-xs font-semibold text-destructive" data-testid={`${testId}-error`}>
              {error}
            </div>
          ) : (
            <div className="text-xs text-muted-foreground/70" data-testid={`${testId}-hint`}>
              &nbsp;
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <Section
      id="contact"
      title="Contact"
      kicker="Let’s build something"
      className="py-14 sm:py-18 pb-24"
      data-testid="contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-2xl p-5 sm:p-6 mesh-bg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Send a message</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Real-time validation, polished loading state. Submits to the API.
                </div>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Wand2 className="h-4 w-4 text-foreground/85" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Your name"
                value={form.name}
                onChange={(v) => setField("name", v)}
                error={errors.name}
                name="name"
                testId="contact-name"
              />
              <Field
                label="Email"
                value={form.email}
                onChange={(v) => setField("email", v)}
                error={errors.email}
                name="email"
                testId="contact-email"
              />
            </div>

            <div className="mt-1">
              <Field
                label="Company (optional)"
                value={form.company}
                onChange={(v) => setField("company", v)}
                name="company"
                testId="contact-company"
              />
            </div>

            <div className="mt-1">
              <Field
                label="Message"
                value={form.message}
                onChange={(v) => setField("message", v)}
                error={errors.message}
                textarea
                name="message"
                testId="contact-message"
              />
            </div>

            {contact.isError ? (
              <Alert
                variant="destructive"
                className="mt-3 rounded-2xl"
                data-testid="contact-error"
              >
                <AlertTitle>Submission failed</AlertTitle>
                <AlertDescription className="mt-1">
                  {String((contact.error as any)?.message ?? "Unknown error")}
                </AlertDescription>
              </Alert>
            ) : null}

            {contact.isSuccess ? (
              <Alert className="mt-3 rounded-2xl border border-border/60 bg-background/30 backdrop-blur-md" data-testid="contact-success">
                <AlertTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> Message sent
                </AlertTitle>
                <AlertDescription className="mt-1 text-sm text-muted-foreground">
                  Thanks—I'll get back to you soon.
                </AlertDescription>
              </Alert>
            ) : null}

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                onClick={submit}
                disabled={!canSubmit}
                data-testid="contact-submit"
                className={cn(
                  "group rounded-xl px-6 py-6 sm:py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300",
                  "hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0",
                  "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
                )}
              >
                {contact.isPending ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
                    Sending…
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    Send message
                    <span className="opacity-80 transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                )}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setForm({ name: "", email: "", company: "", message: "" });
                  setTouched({});
                }}
                data-testid="contact-clear"
                className="rounded-xl px-6 py-6 sm:py-3 border border-border/60 bg-background/35 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
              >
                Clear
              </Button>
            </div>

            <div className="mt-4 text-xs text-muted-foreground">
              By submitting, you agree to a friendly, human response.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <ContactCard data-testid="contact-card" />

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="text-sm font-semibold">Availability</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Current focus + preferences.
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                { k: "Timezone", v: "ET (flexible)" },
                { k: "Work mode", v: "Remote / Hybrid" },
                { k: "Role", v: "Senior / Staff" },
                { k: "Stack", v: "React + TS" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md transition-all duration-300 hover:bg-background/40 hover:shadow-sm"
                  data-testid={`contact-meta-${m.k}`}
                >
                  <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                    {m.k}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{m.v}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-border/60 bg-background/25 p-4 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                  <Cpu className="h-4 w-4 text-foreground/85" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Bonus: reduced-motion support</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Animations automatically calm down if your OS prefers it.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-background/25 p-5 backdrop-blur-md">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                <Sparkles className="h-4 w-4 text-foreground/85" />
              </div>
              <div>
                <div className="text-sm font-semibold">Want a PDF?</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  The nav includes a “Download CV” button. It generates a clean text version instantly.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">Alex Morgan</div>
              <div className="mt-1 text-xs text-muted-foreground">
                Built as an interactive single-page resume (React + Tailwind).
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} • Crafted with glass + violet accents.
            </div>
          </div>
        </div>
      </footer>
    </Section>
  );
}

function ResumeInner() {
  return (
    <div className="min-h-screen mesh-bg">
      <ScrollProgress data-testid="scroll-progress" />
      <StickyResumeNav data-testid="sticky-nav" />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <BackToTopButton data-testid="back-to-top" />
    </div>
  );
}

export default function ResumePage() {
  return (
    <ActiveSectionProvider>
      <ResumeInner />
    </ActiveSectionProvider>
  );
}
