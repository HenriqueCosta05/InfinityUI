# Infinite UI

Experiment: e-commerce-style interface with zero pages. Products, categories,
cart, settings, search — all one continuous virtualized surface, scaling to
millions of items. Built to demonstrate deep React performance mastery
(rendering, virtualization, memoization, Suspense, React Compiler).

Not a product. No backend, no auth, no real checkout. See
[docs/PRD.md](docs/PRD.md) for full rationale and scope.

**Status:** pre-implementation. `application/` is scaffolded per Phase 1 of
[TODO.md](TODO.md); nothing runnable yet.

## Project structure

```
application/    the app itself (Vite + React 19 + TS) — not yet scaffolded
docs/           PRD, architecture, design, testing docs
scripts/        benchmark + data-generation scripts (Phase 3)
deployment/     hosting/CI config for the demo site (once it exists)
```

## Quick start

Not yet available — scaffold task is first item in [TODO.md](TODO.md).
Once scaffolded, this section will hold:

```bash
npm install
npm run dev
npm test
```

## Prerequisites

- Node 20+
- No env vars/secrets — all data is generated client-side, no backend

## Where to look next

- Product rationale and scope: [docs/PRD.md](docs/PRD.md)
- Architecture and design decisions: [docs/architecture-and-walkthrough.md](docs/architecture-and-walkthrough.md)
- UI/branding spec: [docs/DESIGN.md](docs/DESIGN.md)
- Testing: [docs/testing.md](docs/testing.md)
- Deployment: [deployment/README.md](deployment/README.md)
- Backlog: [TODO.md](TODO.md)
