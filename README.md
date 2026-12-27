<h1 align="center">Infinite UI</h1>
<h3 align="center">A zero-page, e-commerce-style interface that virtualizes a million generated products</h3>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Rsbuild-F97316?style=for-the-badge" alt="Rsbuild" />
  <img src="https://img.shields.io/badge/Material_UI-007FFF?style=for-the-badge&logo=mui&logoColor=white" alt="Material UI" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
</p>

Experiment: e-commerce-style interface with zero pages. Products, categories,
cart, settings, search — all one continuous virtualized surface, scaling to
millions of items. Built to demonstrate deep React performance mastery
(rendering, virtualization, memoization, Suspense, React Compiler).

Not a product. No backend, no auth, no real checkout. See
[docs/PRD.md](docs/PRD.md) for full rationale and scope.

**Status:** work in progress, not deployed. The virtualized product feed, category rail, search (scans at most 20,000 items), cart and settings run locally; open items are in [TODO.md](TODO.md).

## How it works

![Generated products are loaded in chunks and only visible cells are rendered](.github/assets/virtualized-surface.svg)

## Quick start

Requires Node 20+. No environment variables or back end: all data is generated in the browser.

```bash
cd application
npm install
npm run dev
```

Other scripts: `npm run build`, `preview`, `typecheck`, `lint`, `test`, `test:e2e`.

## Where to look next

- Product rationale and scope: [docs/PRD.md](docs/PRD.md)
- Architecture and design decisions: [docs/architecture-and-walkthrough.md](docs/architecture-and-walkthrough.md)
- UI/branding spec: [docs/DESIGN.md](docs/DESIGN.md)
- Testing: [docs/testing.md](docs/testing.md)
- Deployment: [deployment/README.md](deployment/README.md)
- Backlog: [TODO.md](TODO.md)
