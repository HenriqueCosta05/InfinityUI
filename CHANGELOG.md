# Changelog

All notable changes to this project documented here.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- Nested the category rail inside the product feed's virtualized scroll
  track as a sticky first row, instead of rendering it as a sibling above
  the feed. Grid row offsets now account for the rail's height, and
  category-selection state moved from `App` into `ProductFeed`.
- Replaced the product feed's manual `useEffect` + `productsByIndex` state
  fetch with per-cell `<Suspense>` boundaries backed by React's `use()`
  reading a shared, chunk-deduped promise cache
  (`data/productChunkCache.ts`), so cells stream in a chunk at a time
  instead of one fetch per virtualized row.

### Added

- `ErrorBoundary` component wrapping each top-level surface in `App.tsx`
  (search, product feed, settings, cart), so a render error in one section
  no longer crashes the whole app. Fallback names the failed section and
  offers a retry that clears the error and remounts the section.
- Dev-only Perf HUD (`features/perfHud/`): a toggleable overlay showing live
  FPS, commit count, and last commit duration. Wraps `<App />` in a React
  `Profiler` (dev builds only) and samples frame rate via
  `requestAnimationFrame`; readings are held in a small Zustand store.
