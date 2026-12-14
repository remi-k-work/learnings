# Part II closed with a combination capstone (not new surface)

The user asked to "move on to the next lesson", which by the standing plan was
the Error Management capstone. Following the Lesson 16 pattern (LR-0005), the
capstone *combines* rather than introduces.

What was built (Lesson 27, `lessons/0027-capstone-one-endpoint-every-failure.html`):
- One realistic artifact — `POST /register` — that threads the whole Part II
  arc through a single file: a nested-reason storage vocabulary translated at
  the service that owns it (`catchReasons`), a fail-fast gather of store facts,
  an accumulated pure-rule validation that becomes one `ValidationFailed`
  (`validate` + one wrap), a write with a per-attempt `timeout` translated to a
  domain error and retried while transient, and a boundary that reports the
  original `Cause` and then translates via `catchTags` to `E = never`.
- A stage-by-stage `E` trace table (the capstone's "tangible win": read the
  pipeline as a channel that narrows), a "what the compiler checks vs what only
  you can" list (order, nesting, reality), and the whole-series recap table
  (Lessons 17–27).
- Five **integration** drills — cards that only bite when two lessons meet:
  reversed report/translate order, deleting the timeout translation (breaks the
  retry guard *and* the boundary type), deleting the accumulation wrap, three
  faults yielding zero reports (`validate` collapse + `ignore`), and a defect
  passing through `E = never`.

Design judgments recorded:
- The gather-then-accumulate split is the correct integration of Lessons 24/25:
  effectful store reads must stay *outside* `validate`, or a `StoreUnavailable`
  gets collected into the validation array and misreported as a field error.
  The tradeoff (store is hit even when a format rule would fail) is called out
  in the lesson.
- Deviation from the earlier "no drills in capstones" convention, deliberately:
  Part I capstones were pure summary; this one's new judgment *is* the
  interaction of operators, so drills are the right instrument. Recorded in
  `NOTES.md`.

Implications for zone of proximal development:
- The Error Management half of the mission (Lessons 17–27) is now covered end
  to end; the mission's success criteria for error modeling, choosing recovery
  tools, and inspecting a `Cause` at a boundary all have a lesson behind them.
- When a topic is closed, the useful move is synthesis + recap + a clear
  re-entry point, not more breadth. Remaining unrequested threads if it is ever
  reopened: a `tsc --noEmit` harness for lesson snippets, running the capstone
  against a real store, or a dedicated lesson on `Effect.provide`-time error
  reporting config.

Coverage note: series is Lessons 1–27 plus `reference/layers-quick-reference.html`
and `reference/errors-quick-reference.html` (the latter now covering the
boundary/reporting rules from Lesson 26).
