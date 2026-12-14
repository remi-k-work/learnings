# Part III opened: Resource Management as its own subject

The user asked to start a new subject — *Resource Management* — with two official
docs pages and the local `_scratchpad/effect-scope.md` skill note. This record
captures why the part exists, how it was scoped against what was already taught,
and the design judgments that shaped it.

## Why this is a new part, not more lessons in Parts I–II

Lesson 10 already taught "a layer that acquires something: who closes it, and
when?" — but only at the layer scale, and only as a property of layer
construction. Lesson 13 (LayerMap) and Lesson 14 (ManagedRuntime) used resource
lifetimes without examining them; Lesson 16's capstone relied on layer-owned
pools. The user's resources cover the missing general model: finalizers,
`Effect.scoped`, `acquireUseRelease`, manual scopes, child scopes, fibers,
`ScopedRef`, pools. None of that was in the course.

So Part III picks up where Lesson 10 stopped and generalises: Lesson 10 is now
the *layer* answer to a question that has five other answers.

## The organising idea

Every lesson answers one question: **"who owns this, and when do they let go?"**
The part is ordered by scale, not by API surface:

- effect's extent (28: `ensuring`/`onExit`/`onError`)
- a scope, created for you (29: `Effect.scoped`)
- a callback (30: `acquireUseRelease`)
- a scope, created by you (32: `Scope.make`/`close`)
- an owner you choose (33: `provide`/`use`/`fork`)
- a fiber's owner (34: `forkScoped`)
- a replaceable generation (35: `ScopedRef`)
- a checkout inside a pool (36: `Pool.use`/`get`)
- all three scales at once (37: capstone)

Lesson 31 sits between brackets and manual scopes because it introduces the
*exit* as a value you can branch on — the mechanism the rollback pattern and
Lesson 32's failure semantics both depend on.

## Verification-first design

Parts I–II were built mostly from signatures plus targeted `tsx` proofs for the
ErrorReporter claims. Part III inverted that: each lesson's behavioural claims
were executed before being written, in `_scratchpad/verify-scope.ts` …
`verify-scope5.ts`. This changed the lessons materially:

1. `Effect.scoped(acquireRelease(...))` returns a value whose release **has
   already run** — the lesson's "escaped handle" drill is a traced observation,
   not a prediction.
2. A second `Scope.close` during an in-flight close returns **immediately**; it
   does not join the first close. That became Lesson 32 §5 and a drill, and it
   is the kind of claim that is easy to get backwards from prose alone.
3. `ScopedRef.set` acquires the new value **before** releasing the old one, and
   a failed acquisition leaves the old value installed. Together these are the
   availability argument in Lesson 35.
4. `Effect.scope` captured *inside* an inner block is the inner scope — the
   "capture the outer scope" recipe fails silently if the capture moves one
   line. That became Lesson 33's second drill.
5. Registering on a closed scope runs the finalizer immediately, which makes
   the module-level-scope bug (`Scope.use` reused across runs) produce
   `acquired, released` twice instead of throwing.

## Zone of proximal development

The user has finished 27 lessons on layers, services, and errors, including a
capstone that combined operators. They can read `Effect<A, E, R>` fluently. The
next useful difficulty is not a new module but a new *axis*: the same type
parameter `R`, now carrying a lifetime instead of a capability. Part III leans
on that symmetry (`Scope` in `R` = "an undecided lifetime") and on Part II's
distinctions (typed failure vs defect vs interrupt) to explain cleanup on
interrupt, cause combination, and exit-aware rollback.

Keeping lessons short: each is built around one judgment (a bracket choice, an
owner choice, a checkout lifetime), with drills that attack the silent failure
mode rather than re-asking the table.

## Known simplifications / open threads

- The capstone's external services (`BlobStore`, `Search`, `nextJob`,
  `openConnection`) are stubs; the lifetimes are real but the I/O is not. A
  follow-up could run the same shape against SQLite + a temp directory on disk.
- `Pool` TTL behaviour is described from the documented strategy + the "checked
  once per TTL" note; it was not stress-tested. If a future lesson needs exact
  reclamation timing, verify with a short-TTL script first.
- `Scope.closeUnsafe` is documented but only touched lightly (Lesson 32 §6); a
  real interop exercise (an OO plugin container with `stop()`) would be the
  natural way to test it.
- No `tsc --noEmit` harness for lesson snippets yet; type claims are still
  verified by reading signatures.