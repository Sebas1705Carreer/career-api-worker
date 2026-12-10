# AGENTS.md

## What it is
Public REST API (`career-api`) for portfolio data: Cloudflare Worker, Cloudflare KV, TypeScript. Live at https://api.sebas1705.dev. Reads are public; writes need `Authorization: Bearer <API_SECRET>`. Consumers: carreerV1, carreerV2, career-editor-kmp.

## Before you start
- Default branch: `development`. A local checkout may be behind it or on an old feature branch: check first.
- Do not discard, move or commit uncommitted or untracked files you did not create.

## Layout
- `src/`: `index.ts` (entry), `router.ts`, `auth.ts`, `validate.ts`, `kv.ts`, `cache.ts`, `cors.ts`, `security.ts` (headers, CSP), `ratelimit.ts`, `openapi.ts`, `types.ts`, `seed-data.ts`
- `test/` (in-memory KV), `data-updates/` (JSON updates and `apply.mjs`), `scripts/backup-export.mjs`
- `wrangler.toml`; `.github/workflows/`: `ci.yml`, `deploy.yml`, `backup.yml` (weekly export)

## Commands (from `package.json` and CI; not run when writing this file)
- Install: `npm ci --ignore-scripts`
- Type check: `npm run type-check`
- Tests: `npm test`
- Local run: `npx wrangler dev --local --var API_SECRET:<throwaway-value>`
- No lint or build script.

## Conventions
- English in code, comments, docs, commits and PRs. Short imperative commit subjects.
- Localized fields are `{ "en": ..., "es": ... }` maps; item ids are kebab-case.
- A route or field change also needs `validate.ts`, `openapi.ts`, the tests and the README. Write routes must require auth.
- CI (Node 22) runs type check and tests on pull requests.

## Do not
- Do not push or merge to `development`, run `npm run deploy` / `wrangler deploy`, or dispatch the deploy workflow: all deploy to production.
- Do not write to the live API. `data-updates/apply.mjs` targets production unless `API_URL` is set; `--dry-run` goes after the file name.
- Do not run `node seed-kv.mjs` or the commands printed by `npm run seed`: they target remote KV, and the seeds lag live data, so they would overwrite it.
- Do not run `wrangler secret put` or `wrangler kv` with `--remote`.
- Never commit or print secrets (`.env`, `.dev.vars`, tokens). Secrets live in Doppler project `carreer`.
- Public repository: no private information or local machine paths.

## Owner only
Deploys, live data changes, secret creation and rotation, Cloudflare and GitHub settings. Commit or push only when asked, with the configured git identity and no `Co-Authored-By` or other trailers.
