import { FileText } from "lucide-react";
import type { RoadmapStep } from "@/lib/roadmap";
import { phaseChip } from "@/lib/roadmap";
import CopyButton from "./CopyButton";

export default function StepSection({ step }: { step: RoadmapStep }) {
  return (
    <section id={step.id} className="scroll-mt-24 border-t border-ink/10 py-10 first:border-t-0">
      <div className="grid gap-6 sm:grid-cols-[120px_1fr]">
        <div>
          <span className="font-display text-4xl leading-none text-ink/25">
            {step.number}
          </span>
          <span
            className={`mt-3 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ${phaseChip[step.phase]}`}
          >
            {step.phase}
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-2xl text-ink">{step.title}</h3>
          <p className="mt-1 text-sm text-muted">{step.tagline}</p>
          <p className="mt-3 max-w-prose leading-relaxed text-ink/75">{step.summary}</p>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                What to do
              </p>
              <ul className="mt-2 space-y-2">
                {step.actions.map((a, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/70">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            {step.exitCriteria && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Continue only when
                </p>
                <ul className="mt-2 space-y-2">
                  {step.exitCriteria.map((c, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/70">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-ink/30" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {step.deliverable && (
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-ink/15 bg-paper px-2.5 py-1 font-mono text-xs text-accent-deep">
              <FileText className="size-3.5" />
              {step.deliverable}
            </span>
          )}

          {step.prompt && (
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {step.promptTitle ?? "AI prompt"}
                </p>
                <CopyButton text={step.prompt} />
              </div>
              <pre className="max-h-80 overflow-y-auto whitespace-pre-wrap rounded-lg border border-ink/15 bg-soft p-4 font-mono text-[13px] leading-relaxed text-ink/85">
                {step.prompt}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
