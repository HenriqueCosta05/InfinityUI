# TODO — Infinite UI

See `docs/PRD.md` for full context.

## Phase 1 — Foundation

- [ ] Scaffold app (Vite + React 19 + TypeScript strict)
- [ ] Wire React Compiler (babel-plugin-react-compiler) + eslint-plugin-react-compiler
- [ ] Set up Vitest + React Testing Library
- [ ] Set up Playwright for scroll/perf smoke tests
- [ ] Build mock data generator (seeded, deterministic, up to 1M+ products)
- [ ] Build chunked async fetch simulation (paginated, not one giant array)
- [ ] Build core `useVirtualizer` hook (fixed-height, vertical list, overscan)
- [ ] Build infinite product grid using core virtualizer (first proof surface)
- [ ] Verify: DOM node count stays bounded as dataset scales 1k → 1M

## Phase 2 — Breadth

- [ ] Extend virtualizer: variable-height items + measurement cache (WeakMap-based)
- [ ] Grid layout mode (multi-column virtualization) for product feed
- [ ] Decide scoped state lib (Zustand vs Jotai) — avoid single global-store re-render trap
- [ ] Infinite cart: add/remove at scale, virtualized cart drawer/section
- [ ] Infinite search: debounced query, in-flight request cancellation, streaming results
- [ ] Infinite settings panel: grouped, virtualized, hundreds/thousands of rows
- [ ] Category rail component (non-virtualized baseline first)

## Phase 3 — Depth & Polish

- [ ] Nested virtualization: category rail inside infinite product feed
- [ ] Suspense boundaries per data chunk + streaming skeleton fallbacks
- [ ] Error boundaries per section
- [ ] Perf HUD (dev-only toggle): FPS, render count, commit timing
- [ ] Web Vitals capture integration
- [ ] Bidirectional infinite scroll (scroll-up loads earlier items, anchor scroll position)
- [ ] Benchmark suite: naive (non-virtualized) vs infinite engine at N = 1k/10k/100k/1M
- [ ] Benchmark write-up with numbers/graphs

## Phase 4 — Showcase

- [ ] Written case study / blog post
- [ ] Optional: demo video recording
- [ ] Optional: conference-talk-style deck from PRD

## Ongoing / Cross-cutting

- [ ] Keep zero manual `useMemo`/`useCallback` in feature code (compiler-only) — enforce via lint
- [ ] Keyboard scroll support + ARIA live regions on virtualized surfaces (baseline a11y)
- [ ] Update `CHANGELOG.md` per notable change
