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
  site, verified).
  Use for: prose introductions to cite in early lessons.

## Wisdom (Communities)

- Effect Discord
  Use for: judgement calls — "is this idiomatic?", design trade-offs.

## Gaps

- `LLMS.md` does not cover Cache. Cache lessons must be grounded in
  `packages/effect/src/Cache.ts` and `effect.website/docs` — thinner prose
  coverage than core topics, so citations matter more here.