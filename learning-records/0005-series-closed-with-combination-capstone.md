# Series closed with a combination capstone, not new surface

The user took the offered follow-up ("ManagedRuntime + LayerMap together") and
framed the session as *slowly closing* the subject: "we can always keep coming
back to it later on, but as of right now it seems to be covered completely."

What was built (Lesson 16, `0016-capstone-tenant-pools-from-http-handlers.html`):
- A single realistic artifact that *combines* the two hardest lessons — a
  `ManagedRuntime` whose app layer is a `LayerMap`, reached from one Hono
  handler. No new API surface; the payoff is that the pieces reduce to an
  obvious sentence once they click.
- Two genuinely new insights surfaced from reading `LayerMap.ts` at 4.2.1:
  (1) `get(key)` is `Layer.effectContext(RcMap.get(...))`, so providing it
  *retains* an entry for the effect's lifetime and `idleTimeToLive` is what
  keeps a pool alive *between* requests (no TTL ⇒ released per request);
  (2) a `LayerMap` forks a child of the current memo map
  (`CurrentMemoMap.forkOrCreate`), which is where Lessons 3/13/14 snap together
  — shared services reused, per-key parts isolated.
- A whole-series recap table (read → wire → share → define → default → assemble
  → fail → scope → choose → test → key → bridge → own → combine) so the arc
  closes on one screen.

Implications for zone of proximal development:
- The user considers the core mission (deep fluency in Services & Layers)
  *substantially covered*; treats further sessions as optional revisits rather
  than a continuing curriculum.
- When closing a topic, the useful move is **synthesis + recap**, not more
  breadth — and to leave a clear re-entry point (the index).
- Remaining unrequested threads if the subject is ever reopened: nothing
  load-bearing. Possible revisits: `Layer.forkMemoMap` isolation as its own
  lesson, a `tsc --noEmit` harness for lesson snippets, or a `LayerMap` +
  per-tenant testing drill.

Coverage note: series is Lessons 1–16 plus `reference/layers-quick-reference.html`
(now covering through Lesson 16).
