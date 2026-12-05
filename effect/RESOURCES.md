# Effect Resources

## Knowledge

- Clone: `../.repos/effect` — full v4 source (tracks `main`/`v4/next-minor`,
  remote `Effect-TS/effect`; update with `git -C ../.repos/effect pull --ff-only`).
  Ships `LLMS.md` (agent-facing docs), `ai-docs/`, and `packages/effect/src/*`
  module sources.
  Use for: source of truth; this mission's entry point is
  `packages/effect/src/Cache.ts` (stable, `@since 4.0.0`, JSDoc'd with examples).
- `../node_modules/effect/AGENTS.md`
  Use for: how Effect code should be written; bundled with the installed
  version (^4.2.0, matching my-cv-v4-tan).
- https://effect.website/docs — individual pages (note: no llms.txt on this
  site, verified; and there is no `/docs/cache` page — the docs are organised
  as Onboarding / Guides / Reference, and Cache's reference page sits under a
  different path).
  Use for: prose introductions to cite in early lessons; prefer the clone as
  the primary citation when a page 404s or a search is unavailable.
- Pinned GitHub permalinks into the clone's HEAD commit (e.g.
  https://github.com/Effect-TS/effect/blob/f649b6da1b3af16cf7b0d8dda21d2b54cd70d446/packages/effect/src/Cache.ts
  — regenerate the hash with
  `git -C ../.repos/effect rev-parse HEAD` after each pull).
  Use for: line-anchored citations (e.g. `get` at #L430-L474) that stay stable
  even when the local file moves.

## Wisdom (Communities)

- Effect Discord
  Use for: judgement calls — "is this idiomatic?", design trade-offs.

## Gaps

- `LLMS.md` does not cover Cache. Cache lessons must be grounded in
  `packages/effect/src/Cache.ts` and `effect.website/docs` — thinner prose
  coverage than core topics, so citations matter more here.
- No third-party prose explainer for Cache found: `ai-docs/` covers Cache only
  via `RequestResolver.withCache` (ai-docs/src/05_batching). Web search in
  this environment failed with HTTP 402 on session 1 — retry when the
  integration is healthy before trusting that a prose resource is absent.