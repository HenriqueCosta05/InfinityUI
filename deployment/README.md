# Deployment

Status: not yet deployed — repo is pre-implementation (see
[README.md](../README.md)). This documents the intended setup; update once
CI/hosting is actually wired.

Static site only — no backend, no database, all data generated client-side.

## Environments

| Environment | URL | Deploy trigger |
|---|---|---|
| Preview | per-PR preview URL (host TBD — Vercel/Netlify/GitHub Pages) | push to any PR branch |
| Prod | TBD | push to `main` |

## Required permissions

- Write access to the repo — needed to push to `main` and trigger prod deploy
- Hosting provider deploy token (stored as repo secret once host is chosen) — needed for CI to publish build output

## Pipeline stages

1. Install + typecheck — `npm ci`, `tsc --noEmit`
2. Lint — includes `eslint-plugin-react-compiler` check (fails build if compiler bails out on any component)
3. Test — `npm test` (unit/integration), `npm run test:e2e` (Playwright scroll/perf smoke)
4. Build — `npm run build` (static output, no server)
5. Deploy — publish `application/dist/` to hosting provider

## Environment variables / secrets

| Name | Where set | Purpose |
|---|---|---|
| `DEPLOY_TOKEN` | CI secrets (host TBD) | authenticates CI to hosting provider for publish step |

No runtime secrets — app has no backend calls, all data is generated
client-side.

## Rollback

Redeploy previous successful build artifact from hosting provider's deploy
history (exact command depends on host chosen — update once selected).
