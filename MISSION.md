# Mission: Effect — Services, Layers, Errors & Resources (deep fluency)

## Why
Learn Effect deeply — not just its API surface, but the mental models that make
Services, Layers, the error model, and resource lifetimes click — so that
dependency, failure, and lifetime management in Effect applications become
second nature rather than a source of type-error whack-a-mole and slow leaks.

## Success looks like

**Services & Layers**
- Read a `Layer<Out, Error, In>` signature and predict wiring behavior without running code
- Design service interfaces that don't leak implementation dependencies
- Compose application layers (merge / provide / provideMerge) deliberately, not by compiler trial-and-error
- Explain tradeoffs (Layer.effect vs Layer.succeed, layer vs defaultLayer, memoization/sharing) to someone else

**Error Management**
- Read `Effect<A, E, R>` and predict which failures are recoverable, where they can be caught, and which are defects
- Design an error vocabulary of tagged errors that is precise, doesn't leak upstream types, and translates cleanly at boundaries
- Choose the right recovery tool (catch / catchTag / match / retry / timeout / sandbox) deliberately — and know when *not* to recover
- Explain expected errors vs defects vs interruption, and inspect a `Cause` at a supervision boundary

**Resource Management**
- Read `Scope` in a signature and predict who releases the resource, and when, without running code
- Choose deliberately between effect-scoped cleanup, a bracket, a manual scope, a layer, a child scope, and a pooled checkout
- Diagnose a leak or a use-after-release by naming the owner, rather than sprinkling `close()` calls
- Explain pools, rotating refs (`ScopedRef`), and scoped fibers as the same lifetime question at different scales

## Constraints
- Self-paced, lessons should be short and completable in one sitting
- Knowledge base: local `.repos/effect` checkout (4.2.1), `node_modules/effect/ai-docs`, `_scratchpad/effect-*.md` design notes, and effect.website v4 docs
- Resource-lifetime claims are verified by running programs (`npx tsx`), not only by reading signatures

## Out of scope
- Effect Schema beyond `Schema.TaggedError` error modeling, Config, HTTP, Stream (for now — may be added later)
- Production deployment specifics
