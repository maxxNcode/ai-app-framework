# Copy-paste prompts

Use these verbatim in the user's coding agent. Replace the angle-bracket placeholders.

## Step 02, develop the idea

```
Here is my core idea:

<paste your Step 1 notes>

Develop this into a complete product idea. Ask me questions one at a time to sharpen it: target users, key features, must-haves vs nice-to-haves, platform (mobile, web, or both), and what makes it different from similar apps.
```

## Step 03, write the PRD

```
Now write a complete PRD.md for this product:

<paste your refined idea from Step 2>

Include: product overview, target audience, user stories, feature list with P0/P1/P2 priority, non-functional requirements, and success metrics.
```

## Step 04, propose style directions

```
Based on PRD.md, propose 3 or 4 distinct visual style directions for this product. For each one: describe the aesthetic, color direction, typography, and layout feel, and give a real-world reference app or design system that matches.
```

## Step 04, write the design doc

```
Create DESIGN.md with the direction we agreed on:

<paste chosen style and reference>

Include: design system, component library, color palette, typography scale, spacing and layout rules, dark mode, and most importantly a single brand color with light and dark variants. Apply the brand color everywhere: buttons, headers, links, focus states, spinners, empty states.
```

## Step 05, research and write the architecture

```
Now that we have PRD.md and DESIGN.md, recommend the best tech stack for this product. RESEARCH ONLINE for the current best options, then write ARCHITECTURE.md.

Cover: frontend framework (React, Next.js, Flutter, or similar) justified by the platform choice; backend if needed (Next.js API routes, Node, Python, Supabase, Firebase); database and auth; hosting and deployment; project structure and key libraries; performance, security, and scalability notes; and why this stack over alternatives.
```

## Step 06, scaffold the template

```
Using ARCHITECTURE.md, scaffold the starting project template for me.

- Create the project base (for example npx create-next-app@latest, flutter create, or similar)
- Set up folder structure, config files, and the design tokens from DESIGN.md
- Wire up routing, the chosen component library, and a basic layout
- Apply the brand color and base styles from DESIGN.md
- Do NOT build features yet, just the foundation
- Then explain how to run it and what is included
```

## Step 07, build one feature

```
Refer to PRD.md, DESIGN.md, and ARCHITECTURE.md.

Implement the "<feature>" feature following the existing structure.
Ask questions if the spec is unclear.
```

## Iteration prompts

- "Refactor this component to follow DESIGN.md tokens."
- "Add this to the PRD and update the implementation."
- "Fix this bug: <describe it>."
- "What is the next feature we should build from the PRD?"
