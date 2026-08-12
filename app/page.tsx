import { ArrowUpRight, Download, FileText, FolderTree, Palette } from "lucide-react";
import StepSection from "@/components/StepSection";
import StepNav from "@/components/StepNav";
import Checklist from "@/components/Checklist";
import { steps, documents, styleOptions, GITHUB_URL } from "@/lib/roadmap";

function Github({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const navLinks = [
  { href: "#process", label: "Process" },
  { href: "#documents", label: "Documents" },
  { href: "#design", label: "Design" },
  { href: "#checklist", label: "Checklist" },
  { href: "#skill", label: "Skill" },
];

export default function Page() {
  return (
    <main className="min-h-screen text-ink">
      {/* Header */}
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <a href="#" className="font-display text-lg font-semibold">
            ai<span className="text-accent">.build</span>
          </a>
          <nav className="flex items-center gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hidden text-sm text-ink/60 transition-colors hover:text-ink sm:inline"
              >
                {l.label}
              </a>
            ))}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-accent"
            >
              <Github className="size-4" />
              GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            A process, not a template
          </p>
          <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.04] text-ink sm:text-6xl">
            Build apps and websites{" "}
            <span className="text-accent">with AI.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
            Eight steps from a raw idea to a shipped product. Write it down, hand it to the AI,
            and let it do the heavy lifting while you make every call.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <a
              href="#process"
              className="bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              Start at step one
            </a>
            <a
              href="#checklist"
              className="text-sm text-ink/70 underline underline-offset-4 transition-colors hover:text-accent"
            >
              Open the checklist
            </a>
          </div>

          <ol className="mt-16 divide-y divide-line border-y border-line">
            {steps.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex items-center gap-5 py-3.5"
                >
                  <span className="w-10 shrink-0 font-mono text-sm tabular-nums text-accent">
                    {s.number}
                  </span>
                  <span className="flex-1 text-[15px] text-ink/75 transition-colors group-hover:text-ink">
                    {s.title}
                  </span>
                  <span className="hidden font-mono text-xs uppercase tracking-wider text-muted sm:block">
                    {s.phase}
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Statement */}
      <section className="border-b border-ink/10 bg-soft">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <p className="max-w-2xl font-display text-2xl leading-snug text-ink">
            You decide. The AI executes. Never skip a document. Each one is what makes the next
            step fast and accurate.
          </p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-20 border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl">The process</h2>
            <span className="hidden text-xs uppercase tracking-[0.2em] text-muted sm:block">
              Start to finish
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[200px_1fr]">
            <StepNav />
            <div className="min-w-0">
              {steps.map((step) => (
                <StepSection key={step.id} step={step} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section id="documents" className="scroll-mt-20 border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="font-display text-3xl">The documents</h2>
          <p className="mt-3 max-w-md text-ink/70">
            Three files carry the whole build. Each one decides for the step after it.
          </p>

          <div className="mt-10 border-t border-ink/10">
            {documents.map((d) => (
              <div
                key={d.file}
                className="grid gap-2 border-b border-ink/10 py-6 sm:grid-cols-[200px_1fr]"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-accent">{d.file}</span>
                  <span className="ml-2 text-xs text-muted">{d.role}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{d.label}</p>
                  <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink/65">
                    {d.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-ink/15 bg-soft p-5 sm:p-6">
            <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              <FolderTree className="size-3.5" />
              my-app / project structure
            </p>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink/80 sm:text-sm">
              <span className="text-muted">my-app/</span>
              {"\n"}├── <span className="text-accent-deep">PRD.md</span>{" "}
              <span className="text-muted">what we&apos;re building, Step 03</span>
              {"\n"}├── <span className="text-accent">DESIGN.md</span>{" "}
              <span className="text-muted">how it looks and the brand color, Step 04</span>
              {"\n"}├── <span className="text-emerald-400">ARCHITECTURE.md</span>{" "}
              <span className="text-muted">tech stack and structure, Step 05</span>
              {"\n"}└── <span className="text-sky-400">[scaffolded project]</span>{" "}
              <span className="text-muted">the blueprint, then features, Steps 06 and 07</span>
            </pre>
          </div>
        </div>
      </section>

      {/* Design */}
      <section id="design" className="scroll-mt-20 border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="font-display text-3xl">Design direction</h2>
          <p className="mt-3 max-w-md text-ink/70">
            A deliberate look is what separates a real product from default output.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border border-ink/15 bg-paper p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <Palette className="size-3.5" />
                Pick a style system
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Choose one direction, or ask the AI to propose options and pick the best.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {styleOptions.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-accent/40 bg-accent/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-deep">
                The brand color is non-negotiable
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                Pick one primary brand color, plus light and dark variants, write it into
                DESIGN.md, and make the AI apply it everywhere: buttons, headers, links, focus
                states, spinners, empty states.
              </p>
              <div className="mt-4 flex items-center gap-2">
                {["#f1713a", "#2563eb", "#15803d", "#b45309", "#be185d"].map((c) => (
                  <span
                    key={c}
                    title={c}
                    className="size-6 rounded-[4px] border border-ink/10"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span className="ml-2 font-mono text-xs text-muted">
                  or any color that is uniquely yours
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section id="checklist" className="scroll-mt-20 border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="font-display text-3xl">Checklist</h2>
          <p className="mt-3 max-w-md text-ink/70">
            Track your build from end to end. Progress is saved in your browser.
          </p>
          <div className="mt-10 max-w-2xl">
            <Checklist />
          </div>
        </div>
      </section>

      {/* Skill */}
      <section id="skill" className="scroll-mt-20 border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="font-display text-3xl">The skill</h2>
          <p className="mt-3 max-w-md text-ink/70">
            The same process, packaged for your AI agent. Drop it into your skills folder and
            the agent follows the whole workflow on its own.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_240px]">
            <div className="rounded-lg border border-ink/15 bg-soft p-6">
              <p className="text-sm font-semibold text-ink">What is inside aibuild.skill</p>
              <ul className="mt-4 space-y-3">
                {[
                  "Eight-step workflow with a progress checklist the agent tracks",
                  "Copy-paste prompts for every step, from idea to feature build",
                  "Document requirements for PRD.md, DESIGN.md, and ARCHITECTURE.md",
                  "Design guardrails so the result is not generic AI output",
                  "A kickoff script that scaffolds the three documents for you",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/75"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  How to install
                </p>
                <ol className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink/70">
                  <li>
                    <span className="font-mono text-xs text-accent">1.</span>{" "}
                    Download and unzip aibuild.skill into{" "}
                    <span className="font-mono text-xs text-ink/80">.claude/skills</span> or{" "}
                    <span className="font-mono text-xs text-ink/80">.opencode/skills</span>.
                  </li>
                  <li>
                    <span className="font-mono text-xs text-accent">2.</span>{" "}
                    On claude.ai, upload the .skill file in Settings, Features.
                  </li>
                  <li>
                    <span className="font-mono text-xs text-accent">3.</span>{" "}
                    Ask your agent to build an app. It runs the process and asks you before
                    any big decision.
                  </li>
                </ol>
              </div>
            </div>

            <div className="flex flex-col items-stretch justify-between gap-6 rounded-lg border border-accent/40 bg-accent/5 p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent-deep">
                  aibuild.skill
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  One file, six kilobytes. Works with Claude Code, opencode, and other
                  skills-capable agents.
                </p>
              </div>
              <a
                href="/aibuild.skill"
                download="aibuild.skill"
                className="flex items-center justify-center gap-2 bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                <Download className="size-4" />
                Download aibuild.skill
              </a>
              <a
                href={`${GITHUB_URL}/tree/main/skill/aibuild`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 text-sm text-ink/70 transition-colors hover:text-accent"
              >
                View the source
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-10 px-5 sm:flex-row">
          <div className="max-w-xs">
            <p className="font-display text-xl">
              ai<span className="text-accent">.build</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A process for building apps and websites with AI. You decide, the AI executes.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2.5 text-sm sm:items-end">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-ink/70 transition-colors hover:text-accent"
            >
              <Github className="size-4" />
              maxxNcode/ai-app-framework
              <ArrowUpRight className="size-3.5" />
            </a>
            <a
              href={`${GITHUB_URL}/blob/main/AI-APP-FRAMEWORK.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-ink/70 transition-colors hover:text-accent"
            >
              <FileText className="size-4" />
              The framework in Markdown
            </a>
            <p className="mt-2 text-xs text-muted">
              © 2026 · Built with the process it describes
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}