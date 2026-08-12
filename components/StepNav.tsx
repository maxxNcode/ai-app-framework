"use client";

import { useEffect, useState } from "react";
import { steps } from "@/lib/roadmap";

export default function StepNav() {
  const [active, setActive] = useState<string>(steps[0]?.id ?? "");

  useEffect(() => {
    const ids = steps.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Process steps" className="hidden lg:block">
      <div className="sticky top-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          On this page
        </p>
        <ol className="mt-4">
          {steps.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`flex items-baseline gap-3 border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                    isActive
                      ? "border-accent text-ink"
                      : "border-line text-ink/55 hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-xs">{s.number}</span>
                  <span className="leading-snug">{s.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
