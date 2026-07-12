# Design Spec

Concrete tokens and component rules for the Infinite UI demo shell. Visual
design is intentionally minimal — the product being shown off is scroll
performance, not styling, so the UI reads as a technical instrument, not a
storefront.

## Brand

- Name: Infinite UI
- Tone: technical, dense, instrument-panel — every visible number
  (FPS, render count, item index) is real telemetry, not decoration;
  layout stays flat/high-contrast so dropped frames are visually obvious

## Color tokens

| Token | Value | Usage |
|---|---|---|
| `color-bg` | `#0b0b0d` | app background |
| `color-surface` | `#161619` | cards, panels, cart drawer |
| `color-primary` | `#5eead4` | active/focus states, links, HUD accents |
| `color-text` | `#e4e4e7` | primary text on dark surfaces |
| `color-text-muted` | `#8b8b93` | secondary text, item metadata |
| `color-error` | `#f87171` | dropped-frame warnings, fetch errors |
| `color-good` | `#4ade80` | FPS HUD when at/above 50fps target |

## Typography

| Role | Font | Size | Weight |
|---|---|---|---|
| Heading 1 | Inter | 28px | 600 |
| Heading 2 | Inter | 20px | 600 |
| Body | Inter | 14px | 400 |
| Mono (HUD, item IDs, benchmark numbers) | JetBrains Mono | 13px | 500 |

## Spacing scale

4px base unit: 4 / 8 / 16 / 24 / 32 / 48.

## Component specs

### Product card

- Variants: grid (fixed 220x280px, Phase 1), variable-height (Phase 2)
- States: default, hover (`color-primary` 1px border), skeleton (pulsing
  `color-surface` block while chunk loads)
- Do: keep card height fixed within a single virtualization pass to avoid
  layout thrash
- Don't: animate card entry on scroll — animation cost competes with the
  perf budget this project is measuring

### Perf HUD

- Variants: collapsed (FPS number only), expanded (FPS, render count, commit
  time, DOM node count)
- States: `color-good` text when FPS ≥ 50, `color-error` when < 50
- Do: render via a fixed-position overlay, isolated from main tree
  (own React root or portal) so it never contributes to the measurements it
  displays
- Don't: let HUD updates trigger re-renders of measured surfaces

### Virtualized list row (cart, search, settings)

- Variants: single-line (settings toggle), two-line (cart item w/ qty)
- States: default, hover, removing (brief `color-error` flash before unmount)
- Do: use `content-visibility: auto` + fixed row height where possible
- Don't: use per-row inline style objects — precompute class-based styles
  to avoid allocation on every render pass

### Skeleton placeholder

- Variants: card skeleton, row skeleton
- States: pulsing opacity 0.4 → 0.8, 1.2s loop
- Do: match exact dimensions of the real component to prevent layout shift
  on resolve
- Don't: use skeletons for anything already cached — only for genuine
  in-flight chunk fetches
