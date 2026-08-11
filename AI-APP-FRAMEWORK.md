# AI App/Website Build Framework

A step-by-step guide for building mobile apps and web apps using AI — from a raw idea to a working, shippable product.

The golden rule: **let the AI do the heavy lifting, but YOU stay in control of the decisions.** Every step produces a document that the next step builds on. By the time you reach development, the AI already knows exactly what to build.

---

## Step 0 — Setup Your Environment

Before any of this works, you need a place where AI can **read AND write files**. A chat-only AI can't build a project.

- Install a coding AI agent that runs locally (e.g. opencode, Cursor, Windsurf, Claude Code, Copilot Workspace).
- Make sure it has file access to your project folder.
- Create the project folder:
  ```
  my-app/
  ```

---

## Step 1 — Core Idea

Get the idea out of your head and onto paper. This is the seed — keep it short and rough.

Write this down (anywhere: a note, a doc, a scratch file):

- **What is it?** One sentence.
- **Who is it for?** One sentence.
- **What does it do?** A rough list of core features (3–10 bullets, no need to be perfect).

**Example:**
> A habit tracker for night-shift workers. Core features: log daily routines, visual weekly streak calendar, reminders that adapt to sleep schedule.

> 💡 Don't polish this yet. Rough is fine — Step 2 will sharpen it.

---

## Step 2 — Feed It To The AI & Develop The Idea

Now hand your core idea to the AI. This is where the idea grows into something solid.

**The prompt:**
```
Here's my core idea:

<paste your Step 1 notes>

Develop this into a complete product idea. Ask me questions one at a time
to sharpen it — target users, key features, must-haves vs. nice-to-haves,
platform (mobile / web / both), and what makes it different from similar apps.
```

**What happens:**
- The AI asks you clarifying questions **on the go**.
- You answer; it refines the idea.
- Go back and forth until the idea is clear and you're happy with it.

**Exit criteria (only continue when all are true):**
- [ ] You can explain the app in 2 sentences.
- [ ] Core features are decided.
- [ ] Must-haves vs. nice-to-haves are separated.
- [ ] Target users and platform are defined.

---

## Step 3 — Build The PRD

Once the idea is solid, instruct the AI to write the **PRD (Product Requirements Document)**.

**The prompt:**
```
Now write a complete PRD.md for this product:

<paste your refined idea from Step 2>

Include: product overview, target audience, user stories,
feature list (P0/P1/P2 priority), non-functional requirements,
and success metrics.
```

**Deliverable:** `PRD.md` in your project folder.

> 📄 The PRD is your single source of truth. Every later step (design, architecture, development) refers back to it.

---

## Step 4 — Design: Style, UI Ideas & Brand Color

**IMPORTANT:** A unique, cohesive look is what separates a real product from an AI-sludge default. Choose deliberately.

### 4a. Generate UI style options

Have the AI generate style directions for you. Options:

- **Ask the AI for design directions** with a prompt like:
  ```
  Based on PRD.md, propose 3–4 distinct visual style directions for this product.
  For each: describe the aesthetic, color direction, typography, layout feel,
  and give a real-world reference app or design system that matches.
  ```
- **Use a design system / style reference** — pick one you know and like:
  - **shadcn/ui** — modern, minimal, very popular for React/Next.js
  - **Material UI / Material 3** — Google-style, great for Android & web
  - **STITCH** — lightweight, modern, design-token based
  - **Tailwind UI**, **Radix**, **Chakra**, **Ant Design** — other options
- **Look at real apps / templates online** — find a sample UI style you like and reference it.

### 4b. Lock in the design

Once you pick a direction, make sure the AI captures it in a **DESIGN.md**:

**The prompt:**
```
Create DESIGN.md based on PRD.md. Choose the style direction we agreed on:
<paste chosen style + reference>

Include: design system, component library, color palette, typography scale,
spacing/layout rules, dark mode, and — most importantly — a brand color.
```

**Brand color is non-negotiable.** Pick it deliberately:
- Choose 1 primary brand color (+ 1–2 supporting neutrals).
- Define light/dark variants.
- State it in the design doc so the AI uses it *everywhere* — buttons, headers, links, focus states, loading spinners.

**Deliverable:** `DESIGN.md`

---

## Step 5 — Architecture & Tech Stack

Now decide **how** to build it. Ask the AI to research and recommend.

**The prompt:**
```
Now that we have PRD.md and DESIGN.md, recommend the best tech stack for this
product. RESEARCH ONLINE for the current best options, then write ARCHITECTURE.md.

Cover:
- Frontend framework (React / Next.js / Flutter / etc.) — justify with the platform choice
- Backend if needed (Next.js API routes / Node / Python / Supabase / Firebase)
- Database and auth
- Hosting/deployment
- Project structure and key libraries
- Performance, security, and scalability notes
- Why this stack over alternatives
```

> 🔍 The `RESEARCH ONLINE` part is important — tech changes fast. Always have the AI verify against current best practices instead of guessing from memory.

**Deliverable:** `ARCHITECTURE.md`

---

## Step 6 — Blueprint: Scaffold The Template Project

Time to generate the actual starting codebase. Tell the AI to scaffold the project.

**The prompt:**
```
Using ARCHITECTURE.md, scaffold the starting project template for me.

- Create the project base (e.g. `npx create-next-app@latest`, Flutter create, etc.)
- Set up folder structure, config files, and the design tokens from DESIGN.md
- Wire up routing, the chosen component library, and a basic layout
- Apply the brand color and base styles from DESIGN.md
- Do NOT build features yet — just the foundation
- Then explain how to run it and what's included
```

**What you should have after this step:**
- A project that **runs** (`npm run dev` / `flutter run` / etc.)
- A clean, organized folder structure
- Design system + brand color wired in
- Empty or placeholder screens ready for features

**This is the finish line for planning.** Everything after this is development.

---

## Step 7 — Development (The Loop)

The project base is live. Now build features one at a time — always starting from the docs.

**Per-feature workflow:**
1. Pick the next feature from `PRD.md` (highest priority first).
2. Prompt the AI:
   ```
   Refer to PRD.md, DESIGN.md, and ARCHITECTURE.md.
   Implement the "<feature>" feature following the existing structure.
   Ask questions if the spec is unclear.
   ```
3. Review the result, run it, test it.
4. Rinse and repeat until P0 features are done, then P1, then P2.

**Iteration prompts that keep the AI on track:**
- "Refactor this component to follow DESIGN.md tokens."
- "Add this to the PRD and update the implementation."
- "Fix this bug: <describe it>."
- "What's the next feature we should build from the PRD?"

---

## The Complete File Map

Your project folder ends up looking like this — every doc feeds the next:

```
my-app/
├── PRD.md            ← What we're building (Step 3)
├── DESIGN.md         ← How it looks + brand color (Step 4)
├── ARCHITECTURE.md   ← Tech stack + structure (Step 5)
├── [scaffolded project]  ← The blueprint (Step 6)
│   ├── src/ or app/
│   ├── config files
│   └── design tokens / brand color wired in
└── (features built on top, one at a time)  ← Step 7
```

---

## Quick Reference Checklist

- [ ] **Step 1** Core idea written down (what / who / features)
- [ ] **Step 2** Idea developed with AI through Q&A — you made all the decisions
- [ ] **Step 3** `PRD.md` created — product scope locked
- [ ] **Step 4** Style direction chosen + `DESIGN.md` with **brand color** decided
- [ ] **Step 5** `ARCHITECTURE.md` with tech stack (AI researched online)
- [ ] **Step 6** Project scaffolded and **running**
- [ ] **Step 7** Building features one at a time, referencing the docs

> **The core discipline:** You decide, the AI executes. Never skip a doc — each one is what makes the next step fast and accurate.
