# Testing

Status: Phase 1 unit/integration tests are landing incrementally; Playwright
e2e is not wired up yet. See [TODO.md](../TODO.md) for what's still open.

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
| `useVirtualizer` core | `application/src/hooks/useVirtualizer.test.ts` | windowing math, overscan, bounded window at scale — written; variable-height measurement cache — not yet written (Phase 2) |
| Mock data generator | `application/src/data/generator.test.ts`, `application/src/data/chunkFetcher.test.ts` | determinism (same seed → same output), chunk clamping/`hasMore` boundaries — written |
| Product feed | `application/src/App.test.tsx` | renders first products from the feed — written; render count stays bounded as dataset scales — not yet written |
| Cart | `application/test/features/cart/` | add/remove at scale doesn't re-render product feed — not yet written |
| Search | `application/test/features/search/` | debounce, request cancellation on stale query — not yet written |
| Scroll/perf smoke | Playwright, `application/e2e/` | sustained scroll through 1M-item feed stays ≥50fps p95 — not yet written |

## Known gaps

- Nothing implemented yet — repo is pre-code (see [README.md](../README.md))
- No visual regression testing planned — DESIGN.md compliance checked
  manually, not automated
- No accessibility audit tooling wired in; baseline keyboard/ARIA checked
  manually per [PRD §4](PRD.md#4-scope)
