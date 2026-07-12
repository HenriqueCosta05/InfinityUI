# PRD — Infinite UI

## 1. Summary

Infinite UI is technical experiment: interface with zero pages. Every surface — product grid, categories, cart, settings, search — is one continuous virtualized scroll space. No pagination, no route-based page loads for content, no "load more" clicks. Works at scale of millions of items without perf degradation.

Not a product. Not aimed at end users or revenue. Portfolio-grade proof of deep React performance mastery.

## 2. Why (Strategic Context)

**Goal:** demonstrate deep, provable knowledge in:
- rendering (React reconciliation, commit phases, fiber)
- virtualization (windowing at extreme scale, nested/mixed-size lists)
- memoization (React.memo, useMemo, useCallback, selector memoization, structural sharing)
- Suspense (streaming data, concurrent rendering, transitions)
- React Compiler (automatic memoization, no manual deps arrays)
- performance (profiling, avoiding jank, 60fps scroll under load)

**Audience:** recruiters/engineers reviewing portfolio, technical blog readers, potentially conference talk material.

**Success looks like:** a live demo that scrolls smoothly through 1M+ mock products, cart items scale to 100k+ lines, search-as-you-type over huge dataset stays responsive, and repo/writeup clearly explain the techniques used.

## 3. Core Concept

Single-page app, single root route. All "sections" (products, categories, cart, settings, search) are views swapped via state/URL hash, never a page navigation — each is itself an infinite virtualized surface, not a finite page.

Key principle: **nothing renders that isn't visible.** DOM node count stays bounded regardless of dataset size.

## 4. Scope

### In scope
- Virtualized infinite list/grid engine (custom-built, not just wrapping react-window) supporting:
  - Uniform + variable-height items
  - Grid layout (products) and list layout (cart, settings, search results)
  - Bidirectional infinite scroll (up and down)
  - Nested virtualization (e.g. category rail inside infinite product feed)
- Mock data layer: generative dataset up to 1M+ products, deterministic (seeded), served via simulated async/paginated fetch (chunked, not one giant array)
- Suspense-based data loading per viewport chunk, with streaming fallback (skeleton placeholders)
- Global "infinite cart" — add/remove at scale, virtualized cart drawer/section
- Infinite settings panel — hundreds/thousands of config rows, virtualized, grouped
- Infinite search — virtualized results list, debounced query, cancels in-flight fetches, results stream in
- React Compiler enabled — zero manual `useMemo`/`useCallback` in feature code; document what compiler removed
- Performance instrumentation: on-screen FPS/render-count HUD (dev toggle), React Profiler integration, Web Vitals capture
- Benchmark suite/script comparing naive (non-virtualized) render vs infinite engine at increasing N (1k/10k/100k/1M)

### Out of scope (explicitly not building)
- Real backend/persistence — everything mocked/generated client-side or trivial local API
- Auth, payments, real checkout flow
- Multi-page routing, SEO concerns
- Mobile-native app
- Accessibility beyond baseline (keyboard scroll + ARIA live regions for virtualization) — not a WCAG audit project
- i18n/l10n

## 5. Architecture Bets (the "why this shows depth")

| Concern | Approach | Depth signal |
|---|---|---|
| Rendering | Fine-grained component splitting, stable keys, avoid prop-drilling via context split by concern | Understands reconciliation cost |
| Virtualization | Custom windowing (own hook: `useVirtualizer`-style), overscan tuning, dynamic measurement cache for variable heights | Not just "used a library" |
| Memoization | React Compiler primary; manual memo only where compiler can't help (e.g. cross-render caches, WeakMap-based measurement cache) | Knows when compiler isn't enough |
| Suspense | `use()` + Suspense boundaries per data chunk, error boundaries per section, streaming SSR-style skeletons (even if CSR-only) | Concurrent rendering fluency |
| React Compiler | Enabled repo-wide via Babel/SWC plugin; eslint-plugin-react-compiler enforced | Real tooling adoption, not just marketing claim |
| Performance | requestIdleCallback/scheduler for low-priority work (e.g. prefetch), passive scroll listeners, CSS containment (`content-visibility`), GPU-cheap transforms | Systems-level perf thinking |
| State | Scoped stores (avoid single giant global store causing full-tree re-render on cart add) | Avoids obvious perf trap |

## 6. Tech Stack (proposed)

- React 19 (Suspense, `use()`, Actions)
- React Compiler (babel-plugin-react-compiler)
- TypeScript strict
- Vite (fast iteration for demo/perf work)
- Zustand for scoped state (avoid Redux global-tree re-render risk) — decided Phase 2, see [architecture-and-walkthrough.md](architecture-and-walkthrough.md#zustand-for-scoped-feature-state)
- Vitest + React Testing Library for logic; Playwright for scroll/perf smoke tests
- Custom virtualization core (no react-window dependency — build to demonstrate understanding, may reference prior art)
- [React-TimeMachine](https://github.com/HenriqueCosta05/React-TimeMachine) — dev-time Fiber/DOM/network recorder + deterministic replay, wired in Phase 3 for bug repro and as a Fiber-depth showcase

## 7. Success Metrics

- Sustains 60fps (or >50fps p95) scrolling through 1,000,000-item product feed on mid-tier hardware
- DOM node count for any infinite surface stays within fixed bound (e.g. <150 nodes) regardless of dataset size
- Time-to-first-meaningful-paint on cold load < 1s with dataset of 1M generated records
- Zero manual `useMemo`/`useCallback` in feature-level components (compiler-only), verified via lint rule
- Benchmark doc showing non-virtualized baseline collapse point (where naive render drops <10fps) vs infinite engine staying flat

## 8. Roadmap

**Now (Phase 1 — Foundation):**
- Project scaffold, React Compiler wired, base tooling
- Core `useVirtualizer` engine (fixed-height, vertical list)
- Mock data generator + chunked async fetch simulation
- Infinite product grid (fixed-size cards) as first proof surface

**Next (Phase 2 — Breadth):**
- Variable-height item support + measurement cache
- Infinite cart (state-scoped, add/remove at scale)
- Infinite search (debounce, cancellation, streaming results)
- Infinite settings panel

**Later (Phase 3 — Depth & Polish):**
- Nested virtualization (category rail inside feed)
- Suspense streaming skeletons per chunk
- Perf HUD + Web Vitals capture
- Benchmark suite (naive vs infinite, multiple N)
- Bidirectional infinite scroll (scroll up loads earlier items)
- Integrate [React-TimeMachine](https://github.com/HenriqueCosta05/React-TimeMachine) (`@henriquecosta/react-debugmachine`) to record/replay Fiber updates, DOM mutations, and network requests during scroll sessions — deterministic bug repro + shareable links, doubles as a depth signal for Fiber-level understanding

**Exploration (Phase 4 — Showcase):**
- Written case study / blog post of techniques + numbers
- Optional: recorded demo video
- Optional: conference-talk-style deck derived from PRD

## 9. Risks

- **Custom virtualization bugs at scroll-jump/resize edges** — mitigate with Playwright scroll tests across viewport sizes.
- **React Compiler edge cases (breaks on certain patterns)** — keep eslint-plugin-react-compiler on, fallback to manual memo documented when needed.
- **Scope creep into "real product"** — guard via explicit Out-of-scope section above; this is a tech demonstration, not an app.

## 10. Non-Goals Recap

Not building a sellable product, not chasing feature completeness — every feature exists only if it stresses rendering/virtualization/memoization/Suspense/compiler/perf story.
