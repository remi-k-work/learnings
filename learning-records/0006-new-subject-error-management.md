# New subject: Error Management (mission broadened)

The user closed the Services & Layers arc (Lessons 1–16, LR-0005) and opened a
new subject: **Error Management**, supplying eleven effect.website v4 docs plus
a local skill-style note `_scratchpad/effect-error-handling.md`.

Confirmed with the user before changing the mission (per the teach workflow):
- `MISSION.md` is **broadened** to "Effect — Services, Layers & Error
  Management", keeping the Layers half intact and adding an error-model success
  list. The user chose this over a separate mission, so the course stays one
  continuous Lessons 1..N series.

Grounding gathered:
- All 11 docs downloaded to `_scratchpad/error-docs/` and read: expected-errors,
  unexpected-errors, fallback, matching, retrying, timing-out, sandboxing,
  error-accumulation, error-channel-operations, parallel-and-sequential-errors,
  yieldable-errors.
- Key APIs verified present in local effect@4.2.1 (`Effect.ts`, `Cause.ts`,
  `Data.ts`, `Schema.ts`): `catch`, `catchTag(s)`, `catchIf`, `catchFilter`,
  `catchReason(s)`, `unwrapReason`, `catchCause`, `catchDefect`, `catchEager`,
  `sandbox`, `mapError`, `filterOrFail`, `flip`, `firstSuccessOf`, `validate`,
  `partition`, `match`, `matchCause`, `timeout`/`timeoutOption`/`timeoutOrElse`,
  `result`, `exit`, `die`, `orDie`, `failCause`. `Cause` is the flat `reasons`
  array (`Reason = Fail | Die | Interrupt`).
- First-party examples to mine: `node_modules/effect/ai-docs/src/01_effect/04_errors/`
  (`01_error-handling.ts`, `10_catch-tags.ts`, `20_reason-errors.ts`).

House-style decision (recorded, reusable): the effect.website error docs use
`Data.TaggedError`, but `AGENTS.md` and the `ai-docs` examples prefer
`Schema.TaggedError`. Following the workspace's "official, standardized pattern"
preference, the series **leads with `Schema.TaggedError`** and presents
`Data.TaggedError` / `Data.Error` as the lightweight, no-validation variants.

Planned arc (short one-sitting lessons, Lesson 17+): the two channels →
failures as values → selective recovery → nested reasons → transform & observe
→ sandboxing & Cause → retrying → timing out → accumulation → boundaries &
reporting → capstone. First lesson built: **Lesson 17 — The two channels**
(`lessons/0017-the-two-channels.html`), with `reference/errors-quick-reference.html`.
