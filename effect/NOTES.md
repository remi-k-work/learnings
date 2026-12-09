# Teaching Notes — Effect FP Fundamentals

User preferences / constraints:
- Source of truth for Effect is the local repo `.repos\effect` (Effect 4.2.1 installed in node_modules with a built dist — runnable locally).
- TypeScript strict mode.
- Wants short, tangible-win lessons tied to FP fundamentals + Effect ecosystem.

Decisions so far:
- Lesson 1: the Effect type `Effect<A, E, R>`, laziness, `Effect.succeed`/`Effect.fail`, `Effect.map`, `Effect.flatMap`, `.pipe()`, and running with `Effect.runSync`.
- Effect 4.x replaces the classic `Either` with `Result` (`Success` / `Failure`) — teach Result, not Either.
- Option = `None` / `Some`; avoid null/undefined.
