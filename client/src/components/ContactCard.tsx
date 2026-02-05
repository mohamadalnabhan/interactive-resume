import { useMemo, useState } from "react";
import { Copy, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

function copyText(text: string) {
  return navigator.clipboard.writeText(text);
}

export function ContactCard({ "data-testid": testId }: { "data-testid": string }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState<string | null>(null);

  const items = useMemo(
    () => [
      { label: "Email", value: "alex.morgan@example.com", icon: Mail },
      { label: "Phone", value: "+1 (555) 012-4820", icon: Phone },
      { label: "Location", value: "Remote • NYC", icon: MapPin },
    ],
    [],
  );

  const onCopy = async (value: string, label: string) => {
    try {
      setBusy(label);
      await copyText(value);
      toast({
        title: "Copied",
        description: `${label} copied to clipboard.`,
      });
    } catch {
      toast({
        title: "Copy failed",
        description: "Clipboard permission was denied.",
        variant: "destructive",
      });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6" data-testid={testId}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Quick contact</div>
          <div className="mt-1 text-xs text-muted-foreground">
            Tap to copy. No spam—just signal.
          </div>
        </div>
        <div className="h-10 w-10 rounded-2xl border border-border/60 bg-background/35 backdrop-blur-md grid place-items-center">
          <span className="h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_0_6px_hsl(var(--primary)/.12)]" />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {items.map((it) => {
          const Icon = it.icon;
          const isBusy = busy === it.label;
          return (
            <div
              key={it.label}
              className={cn(
                "group flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/30 px-4 py-3 backdrop-blur-md",
                "transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/45 hover:shadow-sm",
              )}
              data-testid={`${testId}-${it.label.toLowerCase()}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-border/60 bg-background/35">
                  <Icon className="h-4 w-4 text-foreground/85" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold tracking-[0.20em] uppercase text-muted-foreground">
                    {it.label}
                  </div>
                  <div className="mt-0.5 truncate text-sm font-semibold text-foreground/90">
                    {it.value}
                  </div>
                </div>
              </div>

              <Button
                type="button"
                variant="secondary"
                onClick={() => onCopy(it.value, it.label)}
                data-testid={`${testId}-copy-${it.label.toLowerCase()}`}
                disabled={!!busy}
                className="shrink-0 rounded-xl border border-border/60 bg-background/40 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background/55 hover:shadow-md disabled:opacity-60"
              >
                <Copy className={cn("h-4 w-4", isBusy ? "animate-pulse" : "")} />
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
