# Baseline: Effect fluency level and the Cache teaching plan

Session 1 confirmed the mission's prior-knowledge line **exactly as written**: TypeScript and React are
solid; Effect so far = copy-paste and agent-written code in this repo; never designed with Layers or
Context, and never chose between `Ref` and `SynchronizedRef` deliberately. The user chose snippet-plus-quiz
feedback and ~20-30 minute sittings.

**Evidence**: the user selected "Exactly right" when asked to confirm the prior-knowledge line, and picked
"snippet + quiz" and "~20-30 min" from the offered options. Lesson 0001 was then authored against that
level: it never assumes fluency with fibers, `Exit`, or layers, and defines each term on first use.

**Implications**:

- Lessons must treat `Effect.gen` / `runPromise` as readable but still introduce `fiber`, `Exit`, `Ref`,
  and `Context` vocabulary explicitly, with a citation for each claim.
- The mission's constraint "every snippet must run with `npx tsx` from the repo root" is enforced: each
  lab file under `lessons/snippets/` is executed and its real output pasted into the lesson before
  publishing. Anything asserted as expected behaviour (e.g. the capacity-1 stretch answer = 3 lookups)
  was run and verified first, never asserted from parametric memory.
- Mission criteria 1 and 2 are addressed by lesson 0001 (single-flight demo: 3 concurrent misses → 1
  lookup). Criterion 3 (when NOT to use Cache) is introduced there but will deepen with lesson 0002:
  the entry lifecycle — TTL policies, failure caching, invalidation, `refresh`, and what readers see
  while a refresh is in flight.

**Status: active**