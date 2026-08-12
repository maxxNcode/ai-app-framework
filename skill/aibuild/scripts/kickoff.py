#!/usr/bin/env python3
"""Scaffold empty PRD.md, DESIGN.md, and ARCHITECTURE.md for an aibuild project.

Usage:
    python kickoff.py [target-directory]

Writes the three documents into the target directory (default: current working
directory). Does not overwrite existing files. Prints the files created.
"""
import sys
from pathlib import Path

DOCS = {
    "PRD.md": """# Product Requirements Document

## Product overview
TODO: one paragraph on what this product is and why it exists.

## Target audience
TODO: who uses this and what they care about.

## User stories
TODO: bullet list of user stories.

## Features
### P0 (must have)
TODO

### P1 (should have)
TODO

### P2 (nice to have)
TODO

## Non-functional requirements
TODO: performance, security, accessibility, offline, etc.

## Success metrics
TODO: what does shipped look like, measured how.
""",
    "DESIGN.md": """# Design Document

## Direction
TODO: the chosen visual style and the reference app or design system.

## Brand color
TODO: ONE primary brand color plus light and dark variants. State the exact values.

## Color palette
TODO

## Typography
TODO: display face, body face, scale.

## Component library
TODO: shadcn/ui, Material, Tailwind UI, Radix, or similar.

## Spacing and layout
TODO

## Dark mode
TODO: required or not, and how it maps.
""",
    "ARCHITECTURE.md": """# Architecture Document

## Stack decision
TODO: recommended stack and why. Research online before deciding.

## Frontend
TODO: framework and justification against the platform choice.

## Backend (if needed)
TODO

## Database and auth
TODO

## Hosting and deployment
TODO

## Project structure
TODO

## Key libraries
TODO

## Performance, security, scalability
TODO
""",
}


def main() -> None:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
    target.mkdir(parents=True, exist_ok=True)

    created = []
    for name, body in DOCS.items():
        path = target / name
        if path.exists():
            print(f"skip: {name} already exists")
            continue
        path.write_text(body, encoding="utf-8")
        created.append(name)
        print(f"created: {name}")

    if created:
        print(f"docs ready in {target}. Run the aibuild workflow steps to fill them.")
    else:
        print("nothing to create: all three documents already exist.")


if __name__ == "__main__":
    main()
