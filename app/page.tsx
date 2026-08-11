import { Sparkles, ArrowRight, Map, FolderGit2, Palette, ListChecks, Zap, FileText, FolderTree } from "lucide-react";
import StepCard from "@/components/StepCard";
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
  { href: "#roadmap", label: "Steps" },
  { href: "#documents", label: "Documents" },
  { href: "#design", label: "Design" },
  { href: "#checklist", label: "Checklist" },
];

function SectionPill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <h2 className="absolute -top-5 left-4 flex items-center gap-2 rounded-lg border border-[#1e293c] bg-slate-900 px-3 py-1 text-sm text-slate-400 sm:left-1/2 sm:-translate-x-1/2">
      <span className="text-purple-400">{icon}</span>
      {label}
    </h2>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-900 to-black text-slate-400">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-purple-700 text-white shadow-lg shadow-purple-500/20">
              <Zap className="size-4" fill="currentColor" />
            </span>
            <span className="text-lg font-semibold text-white">
              ai<span className="text-purple-400">build</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:rounded-full"
          >
            <Github className="size-4" />
            <span className="hidden sm:inline">Star on GitHub</span>
            <span className="sm:hidden">GitHub</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative border-b border-b-[#1e293c]">
        <div className="mx-auto max-w-6xl px-4 py-16 text-left sm:px-6 sm:py-24 sm:text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-300 sm:text-sm">
            <Sparkles className="size-3.5" />
            The AI App Build Framework
          </span>

          <h1 className="mt-6 bg-linear-to-b from-amber-50 to-purple-500 bg-clip-text text-4xl font-bold leading-tight text-transparent sm:text-6xl">
            Build apps &amp; websites with AI
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            A step-by-step roadmap from a raw idea to a shipped product. Write it down,
            hand it to the AI, and let it do the heavy lifting — while{" "}
            <span className="text-white">you make every decision</span>.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#roadmap"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-purple-500 to-purple-700 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:w-auto sm:rounded-full sm:px-8"
            >
              Start the roadmap
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#checklist"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:w-auto sm:rounded-full"
            >
              Open the checklist
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            {[
              ["8", "steps"],
              ["3", "core documents"],
              ["1", "brand color"],
              ["100%", "AI-driven"],
            ].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-semibold text-white sm:text-3xl">
                  {n}
                </span>
                <span className="text-xs uppercase tracking-wider text-slate-500">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Golden rule band */}
      <section className="border-b border-b-[#1e293c] bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center sm:px-6">
          <p className="text-sm text-slate-400 sm:text-base">
            <span className="font-semibold text-white">The golden rule:</span> you decide,
            the AI executes.{" "}
            <span className="text-purple-300">Never skip a document</span> — each one is what
            makes the next step fast and accurate.
          </p>
        </div>
      </section>

      {/* Roadmap steps */}
      <section id="roadmap" className="relative scroll-mt-20 border-b border-b-[#1e293c] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative border border-[#1e293c] rounded-lg pt-7 pb-6">
            <SectionPill icon={<Map className="size-4" />} label="The Roadmap" />
            <div className="mx-4 grid grid-cols-1 gap-3 sm:mx-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step) => (
                <StepCard key={step.id} step={step} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core documents */}
      <section id="documents" className="relative scroll-mt-20 border-b border-b-[#1e293c] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative border border-[#1e293c] rounded-lg pt-7 pb-6">
            <SectionPill icon={<FolderGit2 className="size-4" />} label="Core Documents" />
            <div className="mx-4 grid grid-cols-1 gap-3 sm:mx-6 sm:grid-cols-3">
              {documents.map((d) => (
                <div
                  key={d.file}
                  className={`rounded-lg border p-4 ${d.accent} bg-slate-900/70`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-white">{d.file}</span>
                    <span className="text-xs text-slate-500">{d.role}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium">{d.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{d.description}</p>
                </div>
              ))}
            </div>

            {/* File tree */}
            <div className="mx-4 mt-4 sm:mx-6">
              <div className="rounded-lg border border-slate-800 bg-black/40 p-4 sm:p-5">
                <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                  <FolderTree className="size-3.5" />
                  my-app / project structure
                </p>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <span className="text-slate-500">my-app/</span>
                  {"\n"}├── <span className="text-amber-300">PRD.md</span>{" "}
                  <span className="text-slate-600">← what we&apos;re building (Step 03)</span>
                  {"\n"}├── <span className="text-purple-300">DESIGN.md</span>{" "}
                  <span className="text-slate-600">← how it looks + brand color (Step 04)</span>
                  {"\n"}├── <span className="text-emerald-300">ARCHITECTURE.md</span>{" "}
                  <span className="text-slate-600">← tech stack + structure (Step 05)</span>
                  {"\n"}└── <span className="text-sky-300">[scaffolded project]</span>{" "}
                  <span className="text-slate-600">← the blueprint, then features (Steps 06-07)</span>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design system */}
      <section id="design" className="relative scroll-mt-20 border-b border-b-[#1e293c] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative border border-[#1e293c] rounded-lg pt-7 pb-6">
            <SectionPill icon={<Palette className="size-4" />} label="Design Direction" />
            <div className="mx-4 grid grid-cols-1 gap-3 sm:mx-6 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
                  Pick a style system
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Choose one direction — or ask the AI to propose options and pick the best.
                  A deliberate look is what separates a real product from AI slop.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {styleOptions.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-purple-500/30 bg-purple-500/5 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-purple-300">
                  <Zap className="size-4" />
                  The brand color is non-negotiable
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Pick <span className="font-semibold text-white">one primary brand color</span>{" "}
                  (+ light/dark variants), write it into DESIGN.md, and make the AI apply it
                  <span className="font-semibold text-white"> everywhere</span> — buttons,
                  headers, links, focus states, spinners, empty states.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  {["#a855f7", "#3b82f6", "#10b981", "#f59e0b", "#ec4899"].map((c) => (
                    <span
                      key={c}
                      title={c}
                      className="size-7 rounded-md border border-white/10"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <span className="ml-2 font-mono text-xs text-slate-500">
                    …or any color that&apos;s uniquely yours
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section id="checklist" className="relative scroll-mt-20 border-b border-b-[#1e293c] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative border border-[#1e293c] rounded-lg pt-7 pb-6">
            <SectionPill icon={<ListChecks className="size-4" />} label="Checklist" />
            <div className="mx-4 sm:mx-6">
              <p className="mb-6 max-w-2xl text-sm text-slate-400">
                Track your build. Progress is saved in your browser — click any item to mark
                it done.
              </p>
              <Checklist />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-purple-700">
                <Zap className="size-3.5" fill="currentColor" />
              </span>
              <span className="font-semibold">
                ai<span className="text-purple-400">build</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              A framework for building apps &amp; websites with AI. You decide, the AI
              executes — from raw idea to shipped product.
            </p>
          </div>
          <div className="flex max-w-xs flex-col items-start gap-3 text-sm text-gray-400 lg:items-end">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <Github className="size-4" />
              maxxNcode/ai-app-framework
            </a>
            <a
              href={`${GITHUB_URL}/blob/main/AI-APP-FRAMEWORK.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 transition-colors hover:text-white"
            >
              <FileText className="size-4" />
              Read the full framework (Markdown)
            </a>
            <p className="text-xs text-gray-600">© 2026 · Built with the AI App Framework</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
