# Mission: Effect for my-cv-v4-tan

## Why
This app is built on Effect and its AGENTS.md already points at the Effect
source. I want to stop guessing when I read or write Effect code here.

## Success looks like
- Read `../.repos/effect` module source without guessing
- Convert one promise-based flow in my-cv-v4-tan to Effect and have the result
  judged idiomatic by someone more experienced
- Explain Effect, Context, Layer and Schema in my own words

## Constraints
- Short sessions: one lesson per sitting
- Runnable code: `effect@^4.2.0` is installed at the repo root, so lesson
  snippets run with `npx tsx <file>` from `learnings/`
- Prior knowledge: TypeScript and React are solid; Effect so far = copy-paste
  and agent-written code in this repo; never designed with Layers or Context,
  and never chose between Ref and SynchronizedRef deliberately.
  (Confirm or correct this line in session 1 — it steers the lesson level.)

## Out of scope
- Effect cluster / rpc / protobuf internals
- Building Effect itself; `packages/effect/internal`