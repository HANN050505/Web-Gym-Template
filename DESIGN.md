# DESIGN.md - DOEL GYM Public Website (Hallmark + Designmodo Specification)

> **Design Specification based on [nutlope/hallmark](https://github.com/nutlope/hallmark)**
> Integrated with **Designmodo** editorial clarity and powered by **AstroWind** (Astro v7 + Tailwind CSS v4).

---

## 1. The Hallmark Quality Floor

1. **Tokens at Root:** All colors, font families, line weights, and radii must flow through declared CSS custom variables (`:root`).
2. **No `transition: all`:** Never animate `width`, `height`, `top`, or `left`. Explicit transitions on `transform`, `opacity`, `background-color`, `border-color` with micro-durations (`150ms` - `200ms`).
3. **Anti-AI-Slop Visual Guard:**
   - ❌ NO generic purple-to-blue neon gradients.
   - ❌ NO cards nested randomly inside cards.
   - ❌ NO ungrounded blurry floating blobs.
   - ❌ NO emoji as interface icons; use official Tabler/SVG icons.
   - ❌ NO fake metrics; use concrete gym stats.
4. **Typography Standards:**
   - Display/Headings: Bold, tight letter-spacing (`Plus Jakarta Sans`), high editorial punch inspired by Designmodo.
   - Body: High legibility (`Inter`), sentence case for labels and captions.
   - Data & Pricing: Tabular figures (`tabular-nums`) and monospace (`JetBrains Mono`) for IDs, pricing (IDR), and timestamps.
5. **No Horizontal Scroll:** `overflow-x: clip;` on `html` and `body`.
6. **Accessible & Responsive:** Instant `:focus-visible` outline, motion reduction fallback for `prefers-reduced-motion`.

---

## 2. Palette & Design Tokens

- **Brand Primary:** Athletic Amber/Bronze (`#d97706` / `oklch(66% 0.20 50)`)
- **Accent / Energy:** Athletic Gold/Volt (`#f59e0b` / `oklch(76% 0.18 70)`)
- **Dark Surface:** Deep Obsidian (`#090d16` / `#111827`)
- **Light Surface:** Clean Paper (`#fafaf9` / `#ffffff`)
- **Dividers:** Hairline borders (`1px solid var(--color-rule)`)
- **Action Pairs:** High-contrast filled primary button beside crisp outlined secondary.

---

## 3. Integration with DOEL GYM Management System

The public website directly complements the backend management system located at `D:\gym-management-system`:
- Displays identical pricing tiers & features.
- Provides an interactive online member validation / QR card preview widget.
- Direct quick links for member registration via WhatsApp and access to the internal gym administration portal.
