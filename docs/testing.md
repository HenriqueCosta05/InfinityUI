# Testing

Status: Phase 1 unit/integration tests are landing incrementally; Playwright
is wired up with a scroll/DOM-bound smoke test. See [TODO.md](../TODO.md) for
what's still open.

## Frameworks

- Unit: Vitest
- Integration: Vitest + React Testing Library
- E2E / scroll-perf: Playwright

## Running tests

```bash
npm test              # unit + integration, watch mode off
npm run test:watch    # unit + integration, watch mode
npm run test:e2e      # Playwright scroll/perf smoke tests
npm test -- <pattern> # single file/suite
```

## Test inventory

| Area | Location | Coverage notes |
|---|---|---|
| `useVirtualizer` core | `application/src/hooks/useVirtualizer.test.ts`, `application/src/utils/fenwickTree.test.ts` | windowing math, overscan, window size invariant across count = 1k/10k/100k/1M, variable-height offsets + measurement-driven size updates, Fenwick tree prefix sums/updates/offset lookup at 1M scale — written |
| `useGridVirtualizer` | `application/src/hooks/useGridVirtualizer.test.ts` | column count from viewport width, row grouping of item indices, total size, bounded row count at 1M scale — written |
| Mock data generator | `application/src/data/generator.test.ts`, `application/src/data/chunkFetcher.test.ts` | determinism (same seed → same output), chunk clamping/`hasMore` boundaries — written |
| Product feed | `application/src/App.test.tsx`, `application/src/views/ProductFeed/ProductFeed.test.tsx` | renders first products from the feed; DOM row count stays bounded at 1,000,000-item scale — written |
| Cart | `application/src/store/cartStore.test.ts`, `application/src/features/cart/CartDrawer.test.tsx` | add/increment/remove/clear store logic, large line-item count, bounded DOM row count at 100k lines, row controls update the store — written. Product-feed isolation is structural (product feed never calls `useCartStore`, so it cannot re-render from a cart update) rather than runtime-asserted |
| Search | `application/src/hooks/useDebouncedValue.test.ts`, `application/src/data/searchFetcher.test.ts`, `application/src/features/search/Search.test.tsx` | debounce timing/reset, scan filtering/determinism/pagination boundaries, streamed results render as chunks resolve, stale in-flight scan is cancelled and discarded when the query changes — written |
| Settings | `application/src/data/settingsGenerator.test.ts`, `application/src/store/settingsStore.test.ts`, `application/src/features/settings/SettingsPanel.test.tsx` | grouped row generation determinism/sequencing, per-setting toggle overrides in the store, bounded DOM row count across hundreds of grouped rows, header/item rendering, switch toggle updates the store — written |
| Category rail | `application/src/components/CategoryRail/CategoryRail.test.tsx` | renders all categories plus "All", selection callback fires with the clicked category / `null` for "All" — written (non-virtualized baseline, no DOM-bound-count assertion needed) |
| Scroll/perf smoke | Playwright, `application/e2e/scroll.spec.ts` | deep scroll keeps viewport DOM node count bounded (<150) and unmounts scrolled-past items — written; sustained-scroll fps p95 measurement — not yet written (Phase 3, needs Perf HUD) |

## Known gaps

- Playwright fps/perf measurement not wired up yet — current e2e coverage is DOM-bound/correctness only (see [TODO.md](../TODO.md))
- No visual regression testing planned — DESIGN.md compliance checked
  manually, not automated
- No accessibility audit tooling wired in; baseline keyboard/ARIA checked
  manually per [PRD §4](PRD.md#4-scope)
- `vi.useFakeTimers()` doesn't reliably cascade through a real (unmocked)
  data-fetch chain that itself schedules `setTimeout` from inside a React
  effect (observed in `Search.test.tsx`) — the effect's own passive-effect
  scheduling interleaves with the fake clock in ways that leave nested
  timers unfired. For tests exercising the real fetch path, use real timers
  with `findBy*`/`waitFor` (see `ProductFeed.test.tsx`, `Search.test.tsx`'s
  first test); reserve fake timers for tests that mock the fetch layer
  directly (debounce/cancellation assertions)
