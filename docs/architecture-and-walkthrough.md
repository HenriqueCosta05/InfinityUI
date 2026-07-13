# Architecture & Walkthrough

## Overview

Infinite UI is a single-route React app where every content surface
(products, categories, cart, settings, search) is rendered through one
custom virtualization engine. Nothing outside the current viewport (plus
overscan) ever mounts to the DOM, so DOM node count and render cost stay flat
regardless of dataset size (target: millions of rows). Core design idea:
treat "page" as a UI illusion — swap sections via state, never route-driven
full reloads, and let each section manage its own windowed slice of a
generated/mock dataset.

Status: Phase 1 foundation in progress — virtualizer core, mock data layer,
and the product feed proof surface are built (see [TODO.md](../TODO.md) for
what's still open).

## Components

### Virtualizer core (`useVirtualizer`)

- Responsibility: compute which items are in/near viewport, track scroll
  offset, expose total-content height/width for scrollbar accuracy
- Location: `application/src/hooks/` (flat hooks folder, per project layout convention)
- Key files: `useVirtualizer.ts` — windowing math, overscan, variable-height
  measurement cache (Fenwick-tree-backed, `fenwickTree.ts`); `useGridVirtualizer.ts`
  — wraps `useVirtualizer` to add responsive multi-column row layout
- Depends on: nothing (framework-agnostic core), consumed by all surfaces below

### Mock data layer

- Responsibility: generate deterministic (seeded) datasets up to 1M+ records,
  serve them via simulated chunked async fetch (not one giant in-memory array)
- Location: `application/src/data/`
- Key files: `generator.ts` — seeded product generation; `chunkFetcher.ts` —
  paginated async fetch simulation with artificial latency, reports
  `hasMore`; `searchFetcher.ts` — scans the generated dataset in windows,
  filtering by name/category (see Search below); `settingsGenerator.ts` —
  flattened grouped settings rows (see Settings below). The shared
  mulberry32 PRNG lives in `application/src/utils/prng.ts`, deterministic
  per seed+index
- Depends on: nothing

### Product feed

- Responsibility: infinite virtualized grid of products; column count derives
  from viewport width (`useGridVirtualizer`), rows are the virtualized unit
- Location: `application/src/views/ProductFeed/` (view),
  `application/src/components/ProductCard/` (row component), and
  `application/src/components/ProductCell/` (per-cell Suspense/data
  boundary), per flat type-based layout convention
- Key detail: each grid cell is its own `<Suspense>` boundary around
  `ProductCell`, which reads a shared chunk promise via React's `use()`
  (`application/src/data/productChunkCache.ts`) instead of a `useEffect` +
  `productsByIndex` state map. Indices are grouped into fixed-size chunks
  (`CHUNK_SIZE`); every cell in the same chunk shares one in-flight fetch
  promise, so they suspend and resolve together — a chunk of skeletons
  flips to content in one paint as data streams in, without one fetch per
  row
- Test note: because cells suspend synchronously on first paint, tests must
  render inside `await act(async () => { renderWithProviders(...) })` —
  plain synchronous `render()` leaves the post-suspense retry stuck
  un-flushed under this React 19 + jsdom + Testing Library combination (see
  `ProductFeed.test.tsx`, `ProductCell.test.tsx`, `App.test.tsx`)
- Depends on: virtualizer core, mock data layer

### Cart

- Responsibility: scoped-state cart (add/remove) rendered as virtualized list
  at scale (100k+ lines), isolated from product-feed re-renders
- Location: `application/src/features/cart/` (`CartButton.tsx`, `CartDrawer.tsx`),
  store in `application/src/store/cartStore.ts`
- Key detail: the cart store holds only `productId → quantity`, not full
  product records — line-item display data is regenerated on demand via the
  deterministic seeded generator (`generateProduct(seed, productId)`), so the
  cart itself stays a single lightweight `Map` even at 100k+ lines
- Depends on: virtualizer core (`useVirtualizer`), Zustand (`useCartStore`)

### Search

- Responsibility: debounced query against the mock dataset, cancels
  stale in-flight scans, streams matches into a virtualized results list
- Location: `application/src/features/search/` (`Search.tsx`), fetch logic in
  `application/src/data/searchFetcher.ts`, debounce in
  `application/src/hooks/useDebouncedValue.ts`
- Key detail: there's no search index — `fetchSearchChunk` scans the
  generated dataset in `SCAN_CHUNK_SIZE` windows (simulated latency per
  window, same shape as `chunkFetcher`), filtering by name/category and
  appending matches to the virtualized list as each window resolves. A
  closure-scoped `cancelled` flag (set in the effect's cleanup) discards
  results from a scan superseded by a newer query. Scanning is capped at
  `MAX_SCANNED` items so a rare query can't recurse through the entire 1M+
  dataset one 100ms chunk at a time
- Depends on: virtualizer core, mock data layer

### Settings

- Responsibility: grouped, virtualized list of hundreds/thousands of config
  rows, opened as a drawer via a fixed settings button
- Location: `application/src/features/settings/` (`SettingsButton.tsx`,
  `SettingsPanel.tsx`), row data in
  `application/src/data/settingsGenerator.ts`, toggle state in
  `application/src/store/settingsStore.ts` (Zustand)
- Key detail: `generateSettingsRows` flattens 30 groups × 60 items into a
  single row array (header rows interleaved with item rows) once at module
  load — the same flat array is windowed by `useVirtualizer`'s
  variable-height mode, sizing header rows and item rows differently. The
  settings store holds only `settingId → boolean` overrides (default values
  live in the generated row data, not the store), mirroring the cart's
  lightweight-Map approach
- Depends on: virtualizer core (variable-height mode), Zustand

### Category rail

- Responsibility: horizontal list of product categories for filtering the
  feed
- Location: `application/src/components/CategoryRail/`
- Key detail: the rail component itself is intentionally **not
  virtualized** — the category count is small (reuses `CATEGORIES` from
  `generator.ts`), so windowing 8 chips would add complexity for no payoff.
  What *is* virtualized is its position: `ProductFeed` now renders
  `CategoryRail` as a sticky first row inside its own virtualized scroll
  track (`application/src/views/ProductFeed/ProductFeed.tsx`), rather than
  as a sibling outside the virtualizer. `ProductFeedTrack`'s height and every
  `ProductFeedGridRow`'s offset are computed as `totalSize + RAIL_HEIGHT`,
  so the grid's row virtualization coexists with a mixed-size leading row —
  this is the "nested virtualization" named in
  [TODO.md](../TODO.md) ("Nested virtualization: category rail inside
  infinite product feed"). Selection state now lives in `ProductFeed`
  itself (no longer lifted to `App.tsx`); wiring the selection into an
  actual data filter is still open — `fetchProductChunk`/`generator.ts` have
  no category-filter parameter yet
- Depends on: mock data layer (category list only), `ProductFeed`'s grid
  virtualizer

### Error boundaries

- Responsibility: contain a render error to the surface it happened in,
  instead of taking down the whole app
- Location: `application/src/components/ErrorBoundary/`
- Key detail: `App.tsx` wraps each top-level surface (search, product feed,
  settings, cart) in its own `<ErrorBoundary section="...">`. It's a class
  component (still the only way to implement `getDerivedStateFromError` /
  `componentDidCatch` in React 19) with a built-in fallback — an MUI `Alert`
  naming the failed section plus a retry button that just clears the error
  state, letting the boundary's children mount fresh
- Depends on: nothing (no data-layer coupling)

### Perf HUD

- Responsibility: dev-only overlay showing live FPS, commit count, and last
  commit duration, to make the virtualizer's cost visible while scrolling
- Location: `application/src/features/perfHud/` (`PerfHud.tsx`), store in
  `application/src/store/perfHudStore.ts` (Zustand)
- Key detail: mounted only when `import.meta.env.DEV` is true
  (`application/src/index.tsx`), which also wraps `<App />` in a React
  `<Profiler id="app">` — `onRender`'s `actualDuration` feeds
  `recordCommit`. FPS is measured independently via a `requestAnimationFrame`
  loop inside `PerfHud` that samples frame count once per second. A small
  floating toggle button shows/hides the stats panel; state lives in the
  store so the panel's open/closed state and readings persist across
  re-renders
- Depends on: Zustand (`usePerfHudStore`), nothing from the data/virtualizer
  layers directly (reads whatever the `Profiler` and rAF loop measure)

## Data flow

1. User scrolls a surface (product feed, cart, search results, settings).
2. `useVirtualizer` recomputes visible index range from scroll offset.
3. Surface component requests the corresponding chunk from the mock data
   layer (cache hit if already fetched this session).
4. If chunk not cached, Suspense boundary shows skeleton fallback while
   `chunkFetcher` resolves (simulated latency).
5. Only rows in the visible + overscan range mount; everything else is
   represented by spacer height/width only.

## Design decisions

### Custom virtualization engine instead of react-window/react-virtual

- **Choice**: build `useVirtualizer` from scratch
- **Alternatives considered**: react-window, @tanstack/react-virtual, TanStack Virtual
- **Why**: project's stated goal is demonstrating windowing/measurement
  mastery directly; wrapping an existing library would hide the mechanism the
  project exists to showcase (see [PRD §5](PRD.md#5-architecture-bets-the-why-this-shows-depth))

### React Compiler over manual memoization

- **Choice**: enable React Compiler repo-wide, zero manual
  `useMemo`/`useCallback` in feature code
- **Alternatives considered**: traditional manual memoization throughout
- **Why**: demonstrates current React tooling fluency; manual memo reserved
  only for cases compiler can't reach (e.g. WeakMap measurement cache)

### Scoped state instead of single global store

- **Choice**: per-feature state (cart, search, settings each own their store)
- **Alternatives considered**: single Redux-style global store
- **Why**: a global store means cart add/remove would re-render the entire
  tree including the unrelated product feed — the exact perf trap this
  project is built to avoid

### Zustand for scoped feature state

- **Choice**: Zustand, one store per feature (starting with the cart)
- **Alternatives considered**: Jotai (atom-per-item model), extending the
  existing Redux Toolkit store with feature slices
- **Why**: Zustand stores need no provider, subscribe via plain selector
  hooks (`useCartStore((s) => s.quantities.size)`), and only re-render
  components that read the slice of state that changed — a component that
  never calls the hook (e.g. the product feed) cannot re-render from a cart
  update, which is enforced structurally rather than by convention. Jotai's
  atom-per-item granularity is more machinery than this project's cart
  needs (line items are keyed by product id in one `Map`, not modeled as
  independent atoms). Redux Toolkit stays reserved for RTK Query/API state,
  per the existing hybrid-stack decision — adding feature slices there would
  reintroduce the single-store re-render risk this decision exists to avoid.

## User journeys

### Browsing products at scale

1. User lands on product feed, sees first viewport of cards render instantly
   (skeleton then real data via Suspense)
2. User scrolls continuously — no "load more" button, no pagination controls
3. Feed keeps serving chunks indefinitely up to generated dataset size (1M+)
4. FPS stays ≥50 p95 throughout (see [PRD §7](PRD.md#7-success-metrics))

### Adding many items to cart

1. User adds items from product feed repeatedly (scripted/benchmark scenario
   simulates 100k+ additions)
2. Cart section (separate virtualized list) updates without forcing product
   feed to re-render
3. Cart list itself stays virtualized — opening cart with 100k lines mounts
   only visible rows

### Searching across full dataset

1. User types in the search bar (fixed at the top, always available)
2. Query is debounced 300ms before any scan starts
3. `fetchSearchChunk` scans the dataset in windows; matches stream into the
   virtualized results overlay as each window resolves
4. If the user types again before a scan finishes, the in-flight scan is
   marked cancelled and its eventual results are discarded — only the latest
   query's matches ever reach the list
