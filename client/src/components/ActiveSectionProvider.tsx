import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

export type ResumeSectionId = "home" | "skills" | "experience" | "projects" | "contact";

type Ctx = {
  active: ResumeSectionId;
  progress: number; // 0..1
  registerSection: (id: ResumeSectionId, el: HTMLElement | null) => void;
  scrollTo: (id: ResumeSectionId) => void;
};

const ActiveSectionContext = createContext<Ctx | null>(null);

export function useActiveSection() {
  const ctx = useContext(ActiveSectionContext);
  if (!ctx) throw new Error("useActiveSection must be used within ActiveSectionProvider");
  return ctx;
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export function ActiveSectionProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<ResumeSectionId>("home");
  const [progress, setProgress] = useState(0);

  const sectionsRef = useRef<Record<ResumeSectionId, HTMLElement | null>>({
    home: null,
    skills: null,
    experience: null,
    projects: null,
    contact: null,
  });

  const registerSection = (id: ResumeSectionId, el: HTMLElement | null) => {
    sectionsRef.current[id] = el;
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const ids: ResumeSectionId[] = ["home", "skills", "experience", "projects", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target) {
          const found = ids.find((id) => sectionsRef.current[id] === visible.target);
          if (found) setActive(found);
        }
      },
      {
        root: null,
        threshold: prefersReduced ? 0.2 : [0.2, 0.35, 0.5, 0.65, 0.8],
        rootMargin: "-20% 0px -55% 0px",
      },
    );

    ids.forEach((id) => {
      const el = sectionsRef.current[id];
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop || 0;
      const scrollHeight = doc.scrollHeight || document.body.scrollHeight || 0;
      const clientHeight = doc.clientHeight || window.innerHeight || 1;
      const max = Math.max(1, scrollHeight - clientHeight);
      setProgress(clamp(scrollTop / max, 0, 1));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: ResumeSectionId) => {
    const el = sectionsRef.current[id];
    if (!el) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  };

  const value = useMemo(
    () => ({ active, progress, registerSection, scrollTo }),
    [active, progress],
  );

  return <ActiveSectionContext.Provider value={value}>{children}</ActiveSectionContext.Provider>;
}
