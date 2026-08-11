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
}

export const GITHUB_URL = "https://github.com/maxxNcode/ai-app-framework";

export const phaseChip: Record<Phase, string> = {
  Start: "border-ink/15 bg-ink/5 text-ink/70",
  Planning: "border-amber-700/25 bg-amber-700/10 text-amber-900",
  Design: "border-accent/30 bg-accent/10 text-accent-deep",
  Architecture: "border-emerald-800/25 bg-emerald-800/10 text-emerald-900",
  Build: "border-rose-800/25 bg-rose-800/10 text-rose-900",
};

export const steps: RoadmapStep[] = [
  {
    id: "setup",
    number: "00",
    title: "Setup your environment",
    phase: "Start",
    tagline: "Get the AI running where it can build.",
    summary:
      "A chat-only AI cannot build a project. Install a coding agent that runs on your machine with file access, so it can read, write, and run your code.",
    actions: [
      "Install a coding AI agent that runs locally (opencode, Cursor, Windsurf, Claude Code, Copilot Workspace).",
      "Give it read and write access to your project folder.",
      "Create the project folder, for example my-app/.",
    ],
    prompt:
      'Create a project folder named "my-app/". Confirm you have read and write access to it, and that you can run shell commands inside it.',
    promptTitle: "Setup prompt",
  },
  {
    id: "idea",
    number: "01",
    title: "Core idea",
    phase: "Start",
    tagline: "Get it out of your head and onto paper.",
    summary:
      "The seed. Keep it rough. One sentence for what it is, one for who it is for, and a rough list of three to ten features. Step two sharpens it.",
    actions: [
      "What is it? One sentence.",
      "Who is it for? One sentence.",
      "What does it do? A rough list of core features (3 to 10 bullets).",
    ],
    prompt:
      "Here is my core idea:\n\n<paste your notes>\n\nSharpen this into a clear one-paragraph product concept. Ask me questions one at a time.",
    promptTitle: "Idea prompt",
  },
  {
    id: "develop",
    number: "02",
    title: "Develop the idea with AI",
    phase: "Planning",
    tagline: "Go back and forth until it is solid.",
    summary:
      "Hand the idea to the AI and let it interrogate you, one question at a time. You answer, it refines. The AI proposes, you decide.",
    actions: [
      "Paste your Step 1 notes and let the AI ask clarifying questions on the go.",
      "Answer honestly: target users, key features, platform, and what makes it different.",
      "Separate must-haves from nice-to-haves.",
    ],
    exitCriteria: [
      "You can explain the app in two sentences.",
      "Core features are decided.",
      "Must-haves and nice-to-haves are separated.",
      "Target users and platform are defined.",
    ],
    prompt:
      "Here is my core idea:\n\n<paste your Step 1 notes>\n\nDevelop this into a complete product idea. Ask me questions one at a time to sharpen it: target users, key features, must-haves vs nice-to-haves, platform (mobile, web, or both), and what makes it different from similar apps.",
    promptTitle: "Develop prompt",
  },
  {
    id: "prd",
    number: "03",
    title: "Build the PRD",
    phase: "Planning",
    tagline: "Lock the scope in one source of truth.",
    summary:
      "Ask the AI to write a full product requirements document. The PRD is your contract. Every later step references it.",
    actions: [
      "Paste your refined idea and ask the AI to write PRD.md.",
      "Review it together. Challenge assumptions, adjust priorities.",
      "Treat PRD.md as the single source of truth from here on.",
    ],
    deliverable: "PRD.md",
    prompt:
      "Now write a complete PRD.md for this product:\n\n<paste your refined idea from Step 2>\n\nInclude: product overview, target audience, user stories, feature list with P0/P1/P2 priority, non-functional requirements, and success metrics.",
    promptTitle: "PRD prompt",
  },
  {
    id: "design",
    number: "04",
    title: "Design, style, and brand color",
    phase: "Design",
    tagline: "Pick a direction. Lock the color. No exceptions.",
    summary:
      "Generate three or four style directions, then choose one, either a design system such as shadcn, MUI, or STITCH, or a real reference app. Decide your brand color and lock everything in DESIGN.md.",
    actions: [
      "Ask the AI to propose 3 to 4 distinct visual style directions with references.",
      "Choose a design system or reference style: shadcn/ui, Material UI, STITCH, Tailwind UI, Radix, Chakra, Ant Design, or an app you admire.",
      "Pick ONE brand color, plus light and dark variants, and make the AI apply it everywhere.",
    ],
    deliverable: "DESIGN.md",
    prompt:
      "Based on PRD.md, propose 3 or 4 distinct visual style directions for this product. For each one: describe the aesthetic, color direction, typography, and layout feel, and give a real-world reference app or design system that matches.\n\nThen create DESIGN.md with the direction we choose: design system, component library, color palette, typography scale, spacing and layout rules, dark mode, and most importantly a single brand color with light and dark variants.",
    promptTitle: "Design prompt",
  },
  {
    id: "architecture",
    number: "05",
    title: "Architecture and tech stack",
    phase: "Architecture",
    tagline: "Let the AI research the best stack.",
    summary:
      "Ask the AI to research current best options online, then write ARCHITECTURE.md covering frontend, backend, database, auth, hosting, and structure.",
    actions: [
      "Make the AI research online. Tech changes fast, do not rely on memory.",
      "Have it justify each choice against the platform (mobile, web, or both).",
      "Walk through the stack before agreeing. You decide, it executes.",
    ],
    deliverable: "ARCHITECTURE.md",
    prompt:
      "Now that we have PRD.md and DESIGN.md, recommend the best tech stack for this product. RESEARCH ONLINE for the current best options, then write ARCHITECTURE.md.\n\nCover: frontend framework (React, Next.js, Flutter, or similar) justified by the platform choice; backend if needed (Next.js API routes, Node, Python, Supabase, Firebase); database and auth; hosting and deployment; project structure and key libraries; performance, security, and scalability notes; and why this stack over alternatives.",
    promptTitle: "Architecture prompt",
  },
  {
    id: "blueprint",
    number: "06",
    title: "Scaffold the template project",
    phase: "Build",
    tagline: "Generate the starting base that runs.",
    summary:
      "Time to generate code. Have the AI scaffold the project: folder structure, config, design tokens, routing, and brand color wired in. No features yet, just the foundation.",
    actions: [
      "Create the project base (npx create-next-app@latest, flutter create, or similar).",
      "Wire in the design tokens and brand color from DESIGN.md.",
      "The project must run. You should see a working page with your brand styling.",
    ],
    prompt:
      "Using ARCHITECTURE.md, scaffold the starting project template for me.\n\n- Create the project base (for example npx create-next-app@latest, flutter create, or similar)\n- Set up folder structure, config files, and the design tokens from DESIGN.md\n- Wire up routing, the chosen component library, and a basic layout\n- Apply the brand color and base styles from DESIGN.md\n- Do NOT build features yet, just the foundation\n- Then explain how to run it and what is included",
    promptTitle: "Scaffold prompt",
  },
  {
    id: "development",
    number: "07",
    title: "Development",
    phase: "Build",
    tagline: "Build features one at a time, from the docs.",
    summary:
      "The planning is done. Now build. Pick the next feature from the PRD, highest priority first, prompt the AI, review, run, test. Rinse and repeat.",
    actions: [
      "Pick the next feature from PRD.md (P0 first, then P1, then P2).",
      "Ask the AI to implement it, referencing PRD.md, DESIGN.md, and ARCHITECTURE.md.",
      "Review, run, and test. Loop until P0, P1, and P2 are done.",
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
  },
  {
    file: "DESIGN.md",
    label: "How it looks",
    role: "Step 04 · Design",
    description:
      "Design system, component library, color palette, typography scale, spacing rules, dark mode, and the single brand color applied everywhere.",
  },
  {
    file: "ARCHITECTURE.md",
    label: "How it's built",
    role: "Step 05 · Stack",
    description:
      "Tech stack researched online, project structure, database and auth, hosting, key libraries, and performance and security notes.",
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
  "Core idea written down: what, who, features",
  "Idea developed with AI through Q&A, you made the decisions",
  "PRD.md created, product scope locked",
  "Style direction chosen and DESIGN.md written",
  "Brand color decided and documented",
  "ARCHITECTURE.md written, AI researched online",
  "Project scaffolded and running with brand styling",
  "Building features one at a time from the PRD",
];
