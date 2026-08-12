# Design quality guardrails

A deliberate look separates a real product from default AI output. Apply these when writing DESIGN.md, choosing a direction, or building the UI.

## Brand color is non-negotiable

- Pick one primary brand color, plus light and dark variants, and apply it everywhere.
- Use it in buttons, headers, links, focus states, spinners, and empty states.

## Avoid the default AI look

Do not reach for these by default:

- Purple-to-blue or purple-to-pink gradient hero backgrounds with centered white text.
- Gradient-filled headline text (background-clip text with a linear gradient).
- Floating blurred color orbs behind the hero.
- Centering every element on every section. Break symmetry on purpose.
- Long dashes (em and en dashes) in copy. Use periods, colons, or commas instead.
- Made-up metrics, testimonials, or logos. Only use real numbers the user provides.
- Fake browser, phone, or terminal chrome drawn in HTML and CSS. Show real UI or omit the frame.
- The same generic sans font (Inter, Roboto, Open Sans) for both display and body.

## Pick a real style direction

- Get a design system started (shadcn/ui, Material Design, Tailwind UI, Radix, Chakra, or a reference app) rather than styling from scratch.
- Variable fonts and a serif or other non-generic display face read as intentional.
- Keep the layout responsive: no horizontal scroll, buttons never wrap to two lines.