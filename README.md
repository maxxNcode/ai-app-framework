# ai.build (AI App Framework)

A process for building mobile and web apps with AI: from a raw idea to a shipped product.

**The golden rule:** You decide, the AI executes. Never skip a document. Each one is what makes the next step fast and accurate.

![steps](https://img.shields.io/badge/steps-8-rust)
![docs](https://img.shields.io/badge/documents-3-blue)

## The Process

| # | Step | Phase | Deliverable |
|---|------|-------|-------------|
| 00 | Setup your environment | Start | Running AI agent |
| 01 | Core idea | Start | Idea notes |
| 02 | Develop the idea with AI | Planning | Refined concept |
| 03 | Build the PRD | Planning | `PRD.md` |
| 04 | Design: style, UI ideas & brand color | Design | `DESIGN.md` |
| 05 | Architecture & tech stack | Architecture | `ARCHITECTURE.md` |
| 06 | Blueprint: scaffold the template | Build | Running project |
| 07 | Development (the loop) | Build | Shipped features |

## The Documents

- **`PRD.md`**: what we're building. Overview, audience, user stories, priorities, metrics.
- **`DESIGN.md`**: how it looks. Design system, palette, typography, and the one **brand color** applied everywhere.
- **`ARCHITECTURE.md`**: how it's built. Tech stack (researched online), structure, database, auth, hosting.

## Getting Started

1. Read the full process in [`AI-APP-FRAMEWORK.md`](AI-APP-FRAMEWORK.md).
2. Run the site locally:

```bash
npm install
npm run dev
```

3. Follow the steps and track progress with the built-in checklist.

## The Skill

The same process is packaged as an installable agent skill at `skill/aibuild` with a ready-made download at [`public/aibuild.skill`](public/aibuild.skill).

What it includes:

- An eight-step workflow with a progress checklist the agent tracks
- Copy-paste prompts for every step in `skill/aibuild/references/prompts.md`
- Document requirements in `skill/aibuild/references/documents.md`
- Design guardrails in `skill/aibuild/references/anti-slop.md`
- A kickoff script that scaffolds PRD.md, DESIGN.md, and ARCHITECTURE.md (`python scripts/kickoff.py`)

Install by unzipping `aibuild.skill` into `.claude/skills`, `.opencode/skills`, or upload it to claude.ai under Settings, Features.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static export)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Fraunces](https://fonts.google.com/specimen/Fraunces) + Geist
- [lucide-react](https://lucide.dev) icons

## License

MIT