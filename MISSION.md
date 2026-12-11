# Mission: Effect — Services and Layers (deep fluency)

## Why
Learn Effect deeply — not just its API surface, but the mental models that make
Services and Layers click — so that dependency management in Effect applications
becomes second nature rather than a source of type-error whack-a-mole.

## Success looks like
- Read a `Layer<Out, Error, In>` signature and predict wiring behavior without running code
- Design service interfaces that don't leak implementation dependencies
- Compose application layers (merge / provide / provideMerge) deliberately, not by compiler trial-and-error
- Explain tradeoffs (Layer.effect vs Layer.succeed, layer vs defaultLayer, memoization/sharing) to someone else

## Constraints
- Self-paced, lessons should be short and completable in one sitting
- Knowledge base: local `.repos/effect` checkout, `_scratchpad/effect-*.md` design notes, and effect.website v4 docs

## Out of scope
- Effect Schema, Config, HTTP, Stream (for now — may be added later)
- Production deployment specifics
