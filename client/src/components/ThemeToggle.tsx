import { useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "resume.theme";

function getSystemTheme(): Exclude<Theme, "system"> {
  const isDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;
  return isDark ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const resolved = theme === "system" ? getSystemTheme() : theme;
  root.classList.toggle("dark", resolved === "dark");
  root.setAttribute("data-theme", resolved);
}

export function ThemeToggle({ "data-testid": testId }: { "data-testid": string }) {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const saved = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? "system";
    setTheme(saved);
    applyTheme(saved);

    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;

    const onChange = () => {
      const current = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? "system";
      if (current === "system") applyTheme("system");
    };

    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const resolved = useMemo(() => (theme === "system" ? getSystemTheme() : theme), [theme]);

  const cycle = () => {
    const next: Theme = theme === "system" ? "dark" : theme === "dark" ? "light" : "system";
    setTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  };

  const label =
    theme === "system" ? `System (${resolved})` : theme === "dark" ? "Dark" : "Light";

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={cycle}
      className="group relative h-10 w-10 rounded-xl border border-border/60 bg-background/40 p-0 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md"
      data-testid={testId}
      aria-label={`Theme toggle: ${label}`}
      title={`Theme: ${label}`}
    >
      <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/15 via-transparent to-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative grid place-items-center">
        {resolved === "dark" ? (
          <Moon className="h-4 w-4 text-foreground/90 transition-transform duration-300 group-hover:-rotate-6" />
        ) : (
          <Sun className="h-4 w-4 text-foreground/90 transition-transform duration-300 group-hover:rotate-6" />
        )}
      </span>
    </Button>
  );
}
