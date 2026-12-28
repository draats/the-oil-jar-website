# DESIGN.md — The Oil Jar Botanical Apothecary

> **Pinned Brand Identity:** These exact colours and fonts come directly from **The Oil Jar's** official *Brand Style Guide* and physical product packaging labels (`10ml` essential oils, rollers, serums, and soaps). Consistency between shelf packaging and web presence is an explicit client requirement ("the brief wins").

---

## 1. Colour Palette — *Botanical Apothecary*

| Role | Name | Token | Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary Dark | Deep Forest Ink | `--color-ink` | `#083335` | Primary text on light surfaces, dark footer/trust bar, `10ml` dark pills. Never use harsh `#000000`. |
| Primary Brand | Pine Emerald | `--color-emerald` | `#2A7050` | Signature brand green, primary buttons, dark showcase panels, active states, botanical accents. |
| Secondary Soft | Logo Sage | `--color-sage` | `#809686` | Subtle borders, botanical dividers, line accents. |
| Canvas / Light | Warm Cream | `--color-cream` | `#FFFBF3` | Primary page canvas (~60% of surface) and crisp reverse text on dark green panels (`>= 5.8:1` on Pine Emerald). |
| Linen Alt | Warm Linen | `--color-cream-alt` | `#F6EFE2` | Subtle alternating section tint to create calm rhythm without heavy boxes. |
| Warm Accent | Terracotta Clay | `--color-terracotta` | `#985828` | Clay jar in logo; warm sub-accents, pottery touches, category labels. |
| Dark-Surface Clay | Lifted Terracotta | `--color-terracotta-lift` | `#CC7B3E` | Used inside `logo-dark.svg` and dark badges for contrast on Deep Forest Ink / Pine Emerald. |
| Highlight | Golden Oil | `--color-gold` | `#F8B838` | Oil wave in logo, gold callout CTAs on dark green (`#083335` ink text), subtle highlights. |
| Accessible Error | Warm Brick | `--color-error` | `#A63329` | Form validation text & borders on `#FDECEB` wash. |

**Balance Rule:** ~60% Warm Cream (`#FFFBF3`) · ~30% Deep Forest Ink / Pine Emerald (`#083335` / `#2A7050`) · ~10% Sage, Terracotta Clay & Golden Oil accents.

---

## 2. Typography — Self-Hosted WOFF2 (`public/fonts/`)

| Role | Family | Weight / Style | Tracking / Case | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Headings & UI | **Montserrat** | `500`–`600` (variable) | Uppercase or balanced Title Case, `0.06em`–`0.12em` | Headings (`h1`–`h3`), nav links, buttons, volume pills |
| Botanical Accent | **Lora** | `400`–`500` Italic | Sentence / Title Case | Latin botanical names, pull quotes, *italic emphasis inside headings*, *Psalm 46:10* |
| Body Copy | **Lato** | `400` / `700` | Normal, `1.65` line height | Paragraphs, ingredients lists, usage directions, labels, UI copy |

**Legibility & Craft Rules:**
- **Minimum functional UI text size:** `11.5px` (`0.72rem`) across pills, buttons, nav items, and metadata.
- **Heading scale & outline:** Strict `h1` → `h2` → `h3` sequence (never skip levels); `text-wrap: balance` on headings; `65–75ch` reading measure on body prose.
- **Tabular numerals:** `font-variant-numeric: tabular-nums` on prices, product counts, sizes, and phone numbers.
- **No eyebrow kickers above headings:** Context lives naturally inside headings, lead sentences, or section metadata—never tiny tracked uppercase blocks stacked above `<h1>`/`<h2>`/`<h3>`.

---

## 3. Logo Suite (`public/assets/logo/`)
- `logo-light.svg` — Primary horizontal lockup for Warm Cream / white backgrounds.
- `logo-dark.svg` — Reversed horizontal lockup for Deep Forest Ink / Pine Emerald surfaces.
- `logo-badge-light.svg` & `logo-badge-dark.svg` — Circular apothecary seals for stickers, soap bands, and social avatars.
- `logo-mark.svg` — Standalone terracotta amphora jar + golden oil wave for cap stickers & watermarks.
- `favicon.svg` — Rounded-square dark icon tile crisp in both light and dark browser tabs.

---

## 4. Layout, Depth & Motion
- **Borders over heavy shadows:** Cards use crisp `1.5px` neutral/sage borders with soft neutral elevation shadows (`rgba(0, 0, 0, 0.06)`–`0.12`)—never colored dark-glow halos and never one-sided border stripes on rounded boxes.
- **Interactive affordances:**
  - Native `<dialog closedby="any">` for product quick-views (no custom focus-trap JS).
  - Native `:user-invalid` + ARIA sync for accessible form validation after interaction.
  - Native `<details>`/`<summary>` FAQ accordion with rotated chevron mask and `prefers-reduced-motion` support.
- **Dark-surface text contrast:** Every text element on `#2A7050` Pine Emerald or `#083335` Deep Forest Ink maintains `>= 4.5:1` contrast (use full `#FFFBF3` or darkened translucent card backing `rgba(8, 51, 53, 0.42)`).
- **Browser surface theming:** Custom `::selection`, `caret-color`, `focus-visible` ring, and `text-underline-offset` derived from Pine Emerald & Deep Forest Ink.
- **Photography:** Natural Pretoria morning daylight, amber glass bottles, raw cream linen/travertine, fresh eucalyptus & rosemary, matte terracotta pottery—zero text overlays or placeholder boxes except Nicolette's clearly marked portrait slot.
