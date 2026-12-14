# Core Layer arc complete; user takes every natural follow-up

The user finished the essential series — Lessons 1–10 (type reading, wiring,
memoization, official service definition, defaults/references, capstone,
slow re-teach + practice, construction failure recovery, and lifecycle/scopes).
When offered two follow-ups, runtime layer choice (`Layer.suspend` /
`Layer.unwrap`) and testing with mock layers, they took **both** at once:
"let us go with the natural follow-ups."

Evidence:
- Rated the slow re-teach + practice pair (Lessons 7/8) "just right".
- Moved through failure handling (Lesson 9) and lifecycle (Lesson 10) with no
  reported friction, then requested both follow-ups in a single turn.
- Declined nothing; the earlier Lesson 1 confusion was lesson *scoping* (an
  out-of-scope `merge` question), not comprehension — already fixed.

Implications for zone of proximal development:
- Wiring, construction failures, and lifetime are stable ground. New material
  should build on them directly, without re-teaching.
- This user self-directs toward **breadth** once a topic is solid: offer the
  "next natural layer" explicitly and expect them to accept it. Do not over-
  scaffold; keep the "knowledge first, then hands-on reps" shape, but the
  reps can assume the fundamentals are in place.
- Remaining candidate directions (not yet requested): `LayerMap` for keyed /
  dynamic resources, `Layer.forkMemoMap` and memo-map isolation deeper dives,
  `ManagedRuntime` integration, or schema-backed service boundaries — the last
  is currently out of scope per `MISSION.md`.

Coverage note: the course now spans Lessons 1–12 plus
`reference/layers-quick-reference.html`, which folds in runtime-choice and
testing sections.
