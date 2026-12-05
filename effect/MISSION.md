# Mission: Effect's Cache

## Why
Server functions and data fetching repeat expensive work across requests. I keep
reaching for a `Map` in a variable and I don't actually know what Effect's Cache
gives me beyond that — I want the tool, not the theory.

## Success looks like
- Explain in my own words what Cache guarantees that a `Map` in a `Ref` doesn't
- Wrap a slow lookup in `Cache.make`, run it, and show single-execution on
  concurrent misses plus hit/miss behaviour
- Say when I'd NOT reach for Cache, and what I'd use instead

## Constraints
- One sitting; every snippet must run with `npx tsx` from the repo root
- Prior knowledge: TypeScript and React are solid; Effect so far = copy-paste
  and agent-written code in this repo; never designed with Layers or Context,
  and never chose between Ref and SynchronizedRef deliberately.
  (Confirmed in session 1 — correct exactly as written; recorded in LR-0001.)

## Out of scope
- The rest of the Effect library this session
- ScopedCache internals; persistence (`PersistedCache`)