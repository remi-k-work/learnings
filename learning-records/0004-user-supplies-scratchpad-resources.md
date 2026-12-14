# User supplies scratchpad resources and expects them assessed, not swallowed

The user dropped `_scratchpad/effect-managed-runtime.md` (a skill-style
integration guide) and asked two things: does it *improve* the existing Lesson
14, and does it hold enough new material for a *complementary* lesson. This is a
recurring mode: the user curates candidate sources and expects a critical
diff against what already exists, not a wholesale rewrite.

What the assessment produced:
- Most of the scratchpad overlapped Lesson 14 (make / memoMap / runners /
  disposal). Only one thing was an actual *correction*: Lesson 14 called
  `runFork` "fire-and-forget", which the scratchpad rightly warns against — the
  host must still observe failure. Fixed in place.
- The genuinely new material — ownership choice (`runMain` vs `Layer.launch`
  vs `ManagedRuntime`), host-shaped runtime lifetimes (server / Lambda /
  Workers), ordered disposal, boundary error handling — became **Lesson 15**
  rather than bloating Lesson 14.
- The resource was stale in two ways (`effect@4.1.7`; `ai-docs/src/03_integration`
  vs the real `04_integration`). API claims were re-verified against the local
  4.2.1 `ManagedRuntime.d.ts` before trusting any of it.

Implications for zone of proximal development:
- Treat the user as a **source contributor**: expect new `_scratchpad/*.md`
  files, and default to (a) diff vs existing lessons, (b) fix real inaccuracies
  in place, (c) spin only the genuinely-new remainder into a new lesson, and
  (d) re-verify version and paths before reuse.
- The user again chose the maximal option when offered (fix + new lesson),
  consistent with LR-0003's note that they self-direct toward breadth.

Coverage note: series now spans Lessons 1–15 plus
`reference/layers-quick-reference.html`. Remaining unrequested directions:
`ManagedRuntime` + `LayerMap` together (per-tenant pools from handlers), and
`Layer.forkMemoMap` isolation.
