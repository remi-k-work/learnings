# Mission: Functional Programming Fundamentals in the Effect ecosystem

## Why

You want to write TypeScript that is robust, maintainable, and type-safe at scale — handling errors, missing values, and dependencies explicitly instead of with `null`, `undefined`, `try/catch`, and implicit context. You plan to use the Effect library (v4, LTS) for this, and you want the locally cloned repo at `.repos\effect` to be the source of truth so examples and APIs match what's actually installed (Effect 4.2.1 in `node_modules`).

## Success looks like

- Explain what `Effect<A, E, R>` means (success value, error type, required context) and why effects are lazy descriptions, not actions
- Create, compose, and run a small Effect program using `Effect.succeed`, `Effect.map`, `Effect.flatMap`, and `.pipe()`
- Model optional values with `Option` (`Some` / `None`) and fallible operations with `Result` (`Success` / `Failure`) without `null`/`undefined` or `try/catch`
- Read an Effect source file in `.repos\effect\packages\effect\src` and locate the definition of a core type or combinator

## Constraints

- Source of truth for Effect is the local repo `.repos\effect` (Effect 4.x); avoid outdated external docs
- TypeScript with `strict` enabled
- Keep lessons short, completable quickly, and tied to a tangible win each session

## Out of scope

- Streams, Schedules, HttpApi, Schema deep dives, cluster, effect/ui — these are for later missions once the fundamentals are fluent
- Advanced concurrency primitives beyond what's needed to run a first program
