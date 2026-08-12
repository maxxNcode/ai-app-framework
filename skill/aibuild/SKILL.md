---
name: aibuild
description: Build a mobile or web app with AI, from idea to shipped product. Use when the user wants to (1) turn a product idea into an app or website with AI assistance, (2) develop or brainstorm an app idea through a question and answer session, (3) write product documents such as a PRD, design spec, design system, brand color guide, or architecture and tech stack plan, (4) choose a UI style or design direction for a new product, (5) scaffold a new project template before building features, or (6) plan a multi-step app build before writing code.
---

# aibuild: build apps and websites with AI

Turn a raw idea into a shipped product. The user decides, the AI executes. Every step produces a document that the next step builds on.

## Workflow checklist

Copy this into your reply and check it off as you progress.

```
Build Progress
- [ ] 00 Environment ready
- [ ] 01 Core idea written down
- [ ] 02 Idea developed through Q&A
- [ ] 03 PRD.md written and approved
- [ ] 04 DESIGN.md written, brand color locked
- [ ] 05 ARCHITECTURE.md written, stack researched
- [ ] 06 Project scaffolded and running
- [ ] 07 Features built one at a time
```

## Rule: the user decides, you execute

- Make proposals, never final decisions. If a decision is cheap to reverse, propose it and move on. If it is costly to reverse, such as the tech stack, brand color, or architecture, ask before locking it in.
- In Step 02, ask at most one question at a time.
- Never invent metrics, testimonials, or features. If the user has not decided something, say so and ask.

## Workflow

### 00 Environment

Confirm an AI coding agent runs locally with file access. Create the project folder. If the user has no agent, tell them to install one before continuing.

### 01 Core idea

Capture what it is, who it is for, and a rough feature list of 3 to 10 items. Keep it short. Do not polish.

### 02 Develop the idea through Q&A

Ask the user questions one at a time: target users, key features, must-haves vs nice-to-haves, platform (mobile, web, or both), and differentiators. Refine after every answer. Stop when the user can explain the app in two sentences and the must-haves are decided.

### 03 Write PRD.md

Generate PRD.md in the project folder. See references/documents.md for the required contents. Read it back to the user and confirm before continuing.

### 04 Write DESIGN.md

Propose 3 to 4 distinct visual directions before writing anything. Let the user pick a design system or reference style. Lock ONE brand color with light and dark variants, and require it everywhere: buttons, headers, links, focus states, spinners, empty states. Generate DESIGN.md. See references/documents.md and references/anti-slop.md.

### 05 Write ARCHITECTURE.md

Research the current best stack online before recommending anything. Cover frontend, backend, database, auth, hosting, and structure. Justify each choice against the platform. See references/documents.md.

### 06 Scaffold the template

Generate the project base (create-next-app, flutter create, or similar), wire in the design tokens and brand color from DESIGN.md, and set up routing and a basic layout. Do not build features yet. The project must run.

### 07 Build features one at a time

Take the highest-priority feature from PRD.md, implement it against the existing structure, run and test it, then repeat. Reference the prompts in references/prompts.md.

## Helper script

Run `python scripts/kickoff.py` to scaffold empty PRD.md, DESIGN.md, and ARCHITECTURE.md skeletons in the project folder. Run it after Step 02 so the documents exist before you fill them.

## References

- references/prompts.md: copy-paste prompts for every step plus iteration prompts.
- references/documents.md: required contents of PRD.md, DESIGN.md, and ARCHITECTURE.md, plus the file map.
- references/anti-slop.md: design quality guardrails and the default AI look to avoid.
