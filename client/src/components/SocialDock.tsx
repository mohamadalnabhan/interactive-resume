import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: Github,
    accent: "from-primary/20 to-accent/15",
    testId: "social-github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin,
    accent: "from-accent/18 to-primary/14",
    testId: "social-linkedin",
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/",
    icon: Twitter,
    accent: "from-primary/16 to-accent/18",
    testId: "social-twitter",
  },
  {
    label: "Email",
    href: "#contact",
    icon: Mail,
    accent: "from-accent/18 to-primary/18",
    testId: "social-email",
  },
];

export function SocialDock({ className, onJumpToContact }: { className?: string; onJumpToContact: () => void }) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label="Social links">
      {socials.map((s) => {
        const Icon = s.icon;
        const isContact = s.href === "#contact";
        return (
          <button
            key={s.label}
            type="button"
            onClick={() => {
              if (isContact) onJumpToContact();
              else window.open(s.href, "_blank", "noopener,noreferrer");
            }}
            data-testid={s.testId}
            className={cn(
              "group relative grid h-11 w-11 place-items-center rounded-2xl border border-border/60",
              "bg-background/35 backdrop-blur-xl shadow-sm transition-all duration-300",
              "hover:-translate-y-1 hover:shadow-md hover:bg-background/55 active:translate-y-0",
              "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15",
            )}
            aria-label={s.label}
            title={s.label}
          >
            <span
              className={cn(
                "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                "bg-gradient-to-br",
                s.accent,
              )}
            />
            <Icon className="relative h-5 w-5 text-foreground/90 transition-transform duration-300 group-hover:-rotate-6" />
          </button>
        );
      })}
    </div>
  );
}
