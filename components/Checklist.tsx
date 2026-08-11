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
    <div className="space-y-4">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-400">
            <span className="font-semibold text-white">{done}</span> /{" "}
            {checklistItems.length} complete
          </span>
          <span className="font-mono text-purple-300">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-linear-to-r from-purple-500 to-purple-700 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" suppressHydrationWarning>
        {checklistItems.map((item, i) => {
          const isChecked = checked[i];
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`group flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
                isChecked
                  ? "border-purple-500/50 bg-purple-500/10 text-slate-300"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-600"
              }`}
            >
              <span
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  isChecked
                    ? "border-purple-500 bg-purple-500 text-white"
                    : "border-slate-700 group-hover:border-slate-500"
                }`}
              >
                {isChecked && <Check className="size-3.5" />}
              </span>
              <span className={`text-sm leading-relaxed ${isChecked ? "line-through opacity-80" : ""}`}>
                {item}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
