export type Phase = "Start" | "Planning" | "Design" | "Architecture" | "Build";

export interface RoadmapStep {
  id: string;
  number: string;
  title: string;
  phase: Phase;
  tagline: string;
  summary: string;
  actions: string[];
  deliverable?: string;
  exitCriteria?: string[];
  prompt?: string;
  promptTitle?: string;
}

export interface Doc {
  file: string;
  label: string;
  role: string;
  description: string;
  accent: string;
}

export const GITHUB_URL = "https://github.com/maxxNcode/ai-app-framework";

export const phaseChip: Record<Phase, string> = {
  Start: "border-blue-500/40 bg-blue-500/10 text-blue-300",
  Planning: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  Design: "border-purple-500/40 bg-purple-500/10 text-purple-300",
  Architecture: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  Build: "border-pink-500/40 bg-pink-500/10 text-pink-300",
};

export const steps: RoadmapStep[] = [
  {
    id: "setup",
    number: "00",
    title: "Setup Your Environment",
    phase: "Start",
    tagline: "Get the AI working where it can actually build.",
    summary:
      "A chat-only AI can't build a project. Install a coding AI agent that runs locally with file access, so it can read, write, and run your code.",
    actions: [
      "Install a coding AI agent that runs on your machine (opencode, Cursor, Windsurf, Claude Code, Copilot Workspace).",
      "Make sure it has file access to your project folder.",
      "Create the project folder — e.g. my-app/.",
    ],
    prompt:
      'Create a project folder "my-app/". Confirm that you have read/write access to it and that you can run shell commands inside it.',
    promptTitle: "Setup prompt",
  },
  {
    id: "idea",
    number: "01",
    title: "Core Idea",
    phase: "Start",
    tagline: "Get the idea out of your head and onto paper.",
    summary:
      "The seed. Keep it rough — one sentence for what it is, one for who it's for, and a rough list of 3–10 features. Step 2 will sharpen it.",
    actions: [
      "What is it? — one sentence.",
      "Who is it for? — one sentence.",
      "What does it do? — a rough list of core features (3–10 bullets).",
    ],
    prompt:
      "Here's my core idea:\n\n<paste your notes>\n\nSharpen this into a clear one-paragraph product concept. Ask me questions one at a time.",
    promptTitle: "Idea prompt",
  },
  {
    id: "develop",
    number: "02",
    title: "Develop The Idea With AI",
    phase: "Planning",
    tagline: "Go back and forth until the idea is solid.",
    summary:
      "Hand your idea to the AI and let it interrogate you — one question at a time. You answer, it refines. The AI proposes, you decide.",
    actions: [
      "Paste your Step 1 notes and let the AI ask clarifying questions on the go.",
      "Answer honestly — target users, key features, platform, and what makes it different.",
      "Separate must-haves from nice-to-haves.",
    ],
    exitCriteria: [
      "You can explain the app in 2 sentences.",
      "Core features are decided.",
      "Must-haves vs. nice-to-haves are separated.",
      "Target users and platform are defined.",
    ],
    prompt:
      "Here's my core idea:\n\n<paste your Step 1 notes>\n\nDevelop this into a complete product idea. Ask me questions one at a time to sharpen it — target users, key features, must-haves vs. nice-to-haves, platform (mobile / web / both), and what makes it different from similar apps.",
    promptTitle: "Develop prompt",
  },
  {
    id: "prd",
    number: "03",
    title: "Build The PRD",
    phase: "Planning",
    tagline: "Lock the product scope in a single source of truth.",
    summary:
      "Instruct the AI to write a full Product Requirements Document. The PRD is your contract — every later step references it.",
    actions: [
      "Paste your refined idea and ask the AI to write PRD.md.",
      "Review it together — challenge assumptions, adjust priorities.",
      "Treat PRD.md as the single source of truth from here on.",
    ],
    deliverable: "PRD.md",
    prompt:
      "Now write a complete PRD.md for this product:\n\n<paste your refined idea from Step 2>\n\nInclude: product overview, target audience, user stories, feature list (P0/P1/P2 priority), non-functional requirements, and success metrics.",
    promptTitle: "PRD prompt",
  },
  {
    id: "design",
    number: "04",
    title: "Design: Style, UI Ideas & Brand Color",
    phase: "Design",
    tagline: "Pick a direction. Lock the brand color. Non-negotiable.",
    summary:
      "Generate 3–4 style directions, then choose one (a design system like shadcn, MUI, or STITCH — or a real reference app). Decide your brand color and lock it all in DESIGN.md.",
    actions: [
      "Have the AI propose 3–4 distinct visual style directions with references.",
      "Choose a design system or reference style: shadcn/ui, Material UI / Material 3, STITCH, Tailwind UI, Radix, Chakra, Ant Design, or an app you admire.",
      "Pick ONE brand color (+ light/dark variants) and make the AI apply it everywhere.",
    ],
    deliverable: "DESIGN.md",
    prompt:
      "Based on PRD.md, propose 3-4 distinct visual style directions for this product. For each: describe the aesthetic, color direction, typography, layout feel, and give a real-world reference app or design system that matches.\n\nThen create DESIGN.md with the direction we choose: design system, component library, color palette, typography scale, spacing/layout rules, dark mode, and most importantly — a single brand color with light/dark variants.",
    promptTitle: "Design prompt",
  },
  {
    id: "architecture",
    number: "05",
    title: "Architecture & Tech Stack",
    phase: "Architecture",
    tagline: "Let the AI research the best stack for the job.",
    summary:
      "Ask the AI to RESEARCH ONLINE the current best options, then write ARCHITECTURE.md — frontend, backend, database, auth, hosting, and structure.",
    actions: [
      "Make sure the AI researches online — tech changes fast, don't rely on memory.",
      "Have it justify each choice against the platform (mobile / web / both).",
      "Walk through the stack before agreeing — you decide, it executes.",
    ],
    deliverable: "ARCHITECTURE.md",
    prompt:
      "Now that we have PRD.md and DESIGN.md, recommend the best tech stack for this product. RESEARCH ONLINE for the current best options, then write ARCHITECTURE.md.\n\nCover: frontend framework (React / Next.js / Flutter / etc.) justified by the platform choice; backend if needed (Next.js API routes / Node / Python / Supabase / Firebase); database and auth; hosting/deployment; project structure and key libraries; performance, security, and scalability notes; and why this stack over alternatives.",
    promptTitle: "Architecture prompt",
  },
  {
    id: "blueprint",
    number: "06",
    title: "Blueprint: Scaffold The Template",
    phase: "Build",
    tagline: "Generate the starting project base that actually runs.",
    summary:
      "Time to generate code. Have the AI scaffold the project — folder structure, config, design tokens, routing, and brand color wired in. No features yet, just the foundation.",
    actions: [
      "Create the project base (npx create-next-app@latest, flutter create, etc.).",
      "Wire up the design tokens and brand color from DESIGN.md.",
      "The project must RUN — you should see a working page with your brand styling.",
    ],
    prompt:
      "Using ARCHITECTURE.md, scaffold the starting project template for me.\n\n- Create the project base (e.g. npx create-next-app@latest, flutter create, etc.)\n- Set up folder structure, config files, and the design tokens from DESIGN.md\n- Wire up routing, the chosen component library, and a basic layout\n- Apply the brand color and base styles from DESIGN.md\n- Do NOT build features yet - just the foundation\n- Then explain how to run it and what's included",
    promptTitle: "Scaffold prompt",
  },
  {
    id: "development",
    number: "07",
    title: "Development (The Loop)",
    phase: "Build",
    tagline: "Build features one at a time, always from the docs.",
    summary:
      "The finish line for planning — now you build. Pick the next feature from the PRD (highest priority first), prompt the AI, review, run, test. Rinse and repeat.",
    actions: [
      "Pick the next feature from PRD.md (P0 first, then P1, then P2).",
      "Prompt the AI to implement it, referencing PRD.md, DESIGN.md, and ARCHITECTURE.md.",
      "Review, run, and test. Then loop until P0 → P1 → P2 are done.",
    ],
    prompt:
      'Refer to PRD.md, DESIGN.md, and ARCHITECTURE.md.\n\nImplement the "<feature>" feature following the existing structure.\nAsk questions if the spec is unclear.',
    promptTitle: "Feature prompt",
  },
];

export const documents: Doc[] = [
  {
    file: "PRD.md",
    label: "What we're building",
    role: "Step 03 · Scope",
    description:
      "Product overview, target audience, user stories, prioritized features (P0/P1/P2), non-functional requirements, and success metrics.",
    accent: "border-amber-500/30 bg-amber-500/5 text-amber-300",
  },
  {
    file: "DESIGN.md",
    label: "How it looks",
    role: "Step 04 · Design",
    description:
      "Design system, component library, color palette, typography scale, spacing rules, dark mode — and the single brand color applied everywhere.",
    accent: "border-purple-500/30 bg-purple-500/5 text-purple-300",
  },
  {
    file: "ARCHITECTURE.md",
    label: "How it's built",
    role: "Step 05 · Stack",
    description:
      "Tech stack researched online, project structure, database & auth, hosting, key libraries, and performance/security notes.",
    accent: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  },
];

export const styleOptions: string[] = [
  "shadcn/ui",
  "Material UI / Material 3",
  "STITCH",
  "Tailwind UI",
  "Radix",
  "Chakra UI",
  "Ant Design",
  "A reference app you love",
];

export const checklistItems: string[] = [
  "Core idea written down — what / who / features",
  "Idea developed with AI through Q&A — you made the decisions",
  "PRD.md created — product scope locked",
  "Style direction chosen + DESIGN.md written",
  "Brand color decided and documented",
  "ARCHITECTURE.md written — AI researched online",
  "Project scaffolded and running with brand styling",
  "Building features one at a time from the PRD",
];
