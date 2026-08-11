"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, FileText, TerminalSquare } from "lucide-react";
import type { RoadmapStep } from "@/lib/roadmap";
import { phaseChip } from "@/lib/roadmap";
import CopyButton from "./CopyButton";

export default function StepCard({ step }: { step: RoadmapStep }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen((o) => !o)}
      className="group relative block cursor-pointer overflow-hidden rounded-lg border border-slate-800 bg-slate-900 p-4 text-slate-400 transition-colors hover:border-slate-600 hover:text-slate-100"
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0 bg-[#172a3a] transition-[width] duration-300 group-hover:w-full" />

      <div className="relative z-20">
        <div className="flex items-center justify-between">
          <span className="font-mono text-sm text-purple-400">{step.number}</span>
          <span
            className={`rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${phaseChip[step.phase]}`}
          >
            {step.phase}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
        <p className="mt-1 text-sm italic text-slate-500">{step.tagline}</p>
        <p className="mt-2 text-sm leading-relaxed">{step.summary}</p>

        {step.deliverable && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2 py-1 font-mono text-xs text-emerald-300">
            <FileText className="size-3.5" />
            {step.deliverable}
          </span>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-slate-300">
            <TerminalSquare className="size-3.5" />
            {open ? "Hide details" : "View prompt & details"}
          </span>
          <ChevronDown
            className={`size-4 text-slate-500 transition-transform duration-200 group-hover:text-slate-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>

        {open && (
          <div className="mt-4 space-y-4 border-t border-slate-800 pt-4">
            {step.actions && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  What to do
                </p>
                <ul className="space-y-1.5">
                  {step.actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-purple-400" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step.exitCriteria && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Continue only when
                </p>
                <ul className="space-y-1.5">
                  {step.exitCriteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step.prompt && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {step.promptTitle ?? "AI prompt"}
                  </p>
                  <CopyButton text={step.prompt} />
                </div>
                <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-800 bg-black/50 p-3 font-mono text-xs leading-relaxed text-slate-300">
                  {step.prompt}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
