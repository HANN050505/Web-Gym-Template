# IMPECCABLE.md - Frontend Craft Standards (pbakaus/impeccable)

> **Craft Specification based on [pbakaus/impeccable](https://github.com/pbakaus/impeccable)**
> Eliminates generic AI defaults, enforces deterministic quality floors, and refines typography, contrast, spacing, browser surfaces, and micro-interactions.

---

## 1. Craft Floor (Non-Negotiable Verification Checklist)

1. **Contrast Ratio:**
   - Body & placeholder text $\ge$ 4.5:1.
   - Large text $\ge$ 3:1.
   - On colored/dark surfaces, tint secondary text from that surface hue or foreground; never flat ungrounded gray.
2. **Depth & Elevation:**
   - Shadows carry an authentic offset and a soft blur (`offset-y: 2px` - `8px`, `blur: 8px` - `24px`).
   - ❌ NO zero-offset colored neon halos or glowing borders.
   - Declare elevation once: either a clean 1px hairline border OR a soft shadow, avoiding "ghost cards" (border under wide soft shadow).
3. **Spacing & Typographic Rhythm:**
   - Tight logical groupings, generous section separation.
   - More vertical whitespace *above* a heading than *below* it ($2:1$ or $3:1$ ratio).
   - Body measure constrained to 65–75ch for optimal reading comfort.
   - Heading tracking floor capped at `-0.02em` to `-0.03em`.
4. **Browser Surfaces (The Details Models Skip):**
   - Themed `::selection` matching the brand accent.
   - Themed `caret-color: var(--aw-color-primary)`.
   - Themed custom scrollbar (`scrollbar-color`, `::-webkit-scrollbar`).
   - Clean `:focus-visible` ring with outline offset.
   - Generous underline offset (`text-underline-offset: 4px`).
   - Tabular figures (`tabular-nums`) for currency, member IDs, percentages, and clock times.
5. **Absolute Bans:**
   - ❌ **No Eyebrows/Kickers on Headings:** Eyebrows above every heading are banned (`rule:skill-ban-eyebrow-on-every-section`). Let headings carry their own weight.
   - ❌ **No Gradient Text:** Text emphasis comes from weight, size, or crisp solid accent color; not clipped gradient fills.
   - ❌ **No Identical Card Grids:** Avoid lazy repeating boxes; structure layouts with hierarchy, editorial asymmetry, or purpose-built lists.
   - ❌ **No Glyph/Emoji Icons:** Use consistent vector icons (Tabler/SVG) with matching stroke width (1.5 - 2px).
   - ❌ **No Monospace as a Costume:** Monospace is reserved exclusively for real code, data metrics, timestamps, and member codes.
