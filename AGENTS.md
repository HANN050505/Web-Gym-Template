# AGENTS.md - DOEL GYM Website Development Rules

## Design Principles: Hallmark Anti-AI-Slop & Designmodo Editorial Standards
All UI code, Astro components, and Tailwind styling in this repository must strictly adhere to [DESIGN.md](DESIGN.md).

### Non-Negotiable Directives:
1. **Token Adherence:** Use CSS tokens declared in `:root` and Tailwind theme configurations. Avoid arbitrary hardcoded color hexes.
2. **Performance First:** No bloated scripts; leverage Astro's zero-JS-by-default architecture.
3. **No AI-Slop Tells:** No purple/cyan gradients, no cards-in-cards nesting, no emoji as system icons.
4. **Editorial Punch (Designmodo Style):** Bold headings, generous whitespace, sharp hairline dividers, clean tabular pricing.
5. **Responsiveness:** Maintain `overflow-x: clip;` across mobile (375px) to 4K displays.
