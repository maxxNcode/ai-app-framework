# Document requirements

Three documents carry the build. Each one decides for the step after it. Write them in the project folder, then read them back to the user for approval before moving on.

## File map

```
my-app/
├── PRD.md            what we are building
├── DESIGN.md         how it looks, plus the brand color
├── ARCHITECTURE.md   how it is built
└── [scaffolded project]
```

## PRD.md

Product overview, target audience, user stories, feature list with P0/P1/P2 priority, non-functional requirements, and success metrics. This is the single source of truth for every later step.

## DESIGN.md

Design system, component library, color palette, typography scale, spacing and layout rules, dark mode, and a single brand color with light and dark variants.

Brand color rules:
- Exactly one primary brand color, plus supporting neutrals.
- Define light and dark variants.
- The brand color must be applied everywhere: buttons, headers, links, focus states, spinners, empty states.
- If the user has not chosen a color, propose one with alternatives and ask.

## ARCHITECTURE.md

- Frontend framework (React, Next.js, Flutter, or similar), justified by the platform choice.
- Backend if needed (Next.js API routes, Node, Python, Supabase, Firebase).
- Database and auth.
- Hosting and deployment.
- Project structure and key libraries.
- Performance, security, and scalability notes.
- Why this stack over alternatives.

Research online before recommending. Tech changes fast. Do not recommend from memory alone.
