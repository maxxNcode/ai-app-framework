"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { checklistItems } from "@/lib/roadmap";

const STORAGE_KEY = "aab-checklist";

export default function Checklist() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return checklistItems.map(() => false);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === checklistItems.length) {
          return parsed;
        }
      }
    } catch {}
    return checklistItems.map(() => false);
  });

  const toggle = (i: number) => {
    const next = checked.map((v, idx) => (idx === i ? !v : v));
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const done = checked.filter(Boolean).length;
  const pct = Math.round((done / checklistItems.length) * 100);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between text-sm">
        <span className="text-muted">
          <span className="font-semibold text-ink">{done}</span> of{" "}
          {checklistItems.length} done
        </span>
        <span className="font-mono text-xs text-accent">{pct}%</span>
      </div>
      <div className="mb-6 h-1 overflow-hidden rounded-full bg-line">
        <div
          className="h-full bg-accent transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {checklistItems.map((item, i) => {
          const isChecked = checked[i];
          return (
            <li key={i}>
              <button
                onClick={() => toggle(i)}
                className="group flex w-full cursor-pointer items-start gap-3 py-3 text-left"
              >
                <span
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                    isChecked
                      ? "border-accent bg-accent text-paper"
                      : "border-ink/25 bg-paper group-hover:border-ink/50"
                  }`}
                >
                  {isChecked && <Check className="size-3.5" />}
                </span>
                <span
                  className={`text-sm leading-relaxed ${
                    isChecked ? "text-muted line-through" : "text-ink/80"
                  }`}
                >
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
