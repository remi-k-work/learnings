# Teaching Notes — Effect FP Fundamentals

User preferences / constraints:
- Source of truth for Effect is the local repo `.repos\effect` (Effect 4.2.1 installed in node_modules with a built dist — runnable locally).
- TypeScript strict mode.
- Wants short, tangible-win lessons tied to FP fundamentals + Effect ecosystem.

Decisions so far:
- Lesson 1: the Effect type `Effect<A, E, R>`, laziness, `Effect.succeed`/`Effect.fail`, `Effect.map`, `Effect.flatMap`, `.pipe()`, and running with `Effect.runSync`.
- Effect 4.x replaces the classic `Either` with `Result` (`Success` / `Failure`) — teach Result, not Either.
- Option = `None` / `Some`; avoid null/undefined.
- Lesson 10 (services deep dive): runnable demos use `node file.ts` (Node strips types). Avoid class-heritage type arguments (`extends Context.Service<...>()`) in snippets that must run under plain `node` — Node's type stripper chokes on them; show class form as TS-only illustration, use function form for runnable code.
- Layer requirements matter: a layer built with `Layer.effect` can itself require services (its `make` needs them); satisfy with `Layer.provide` before `Effect.provide`.
- Lesson 14 (capability-based service design): one cohesive concern per service; module roles = Interface (TS shape), Service key (`Context.Service<Shape>("tag", { make })`), `layer` (exposes true dependency graph), `defaultLayer` (wires all deps, only when `layer` has unsatisfied requirements). `Effect.serviceOption` for optional capabilities; `Layer.succeed`/`Layer.mock` for testing. Runnable demo `service-design-demo.ts` verified against effect@4.2.1.
