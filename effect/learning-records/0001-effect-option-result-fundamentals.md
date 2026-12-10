# Learning Record — Effect, Option, Result fundamentals

**Date:** 2026-12-10  
**Lessons covered:** 0001 (Your first Effect), 0002 (Missing values with Option), 0003 (Modeling failures with Result)  
**Quiz results:** User self-reported doing well on all three lesson quizzes (immediate right/wrong feedback in-browser)

## What was demonstrated

1. **`Effect<A, E, R>`** — Understands that an Effect is a lazy, typed description of a workflow, not an action that runs immediately. Can distinguish `A` (success value), `E` (error type), and `R` (required context).

2. **`Effect.map` vs `Effect.flatMap`** — Correctly applies the decision rule: `map` when the callback returns a plain value, `flatMap` when it returns another wrapped value (Effect, Option, Result, array). Understands that `map` never needs `flatMap` for plain-value returns. (This was corrected during Lesson 1 review.)

3. **`Option`** — Can construct with `Option.some` / `Option.none`, extract safely with `Option.getOrElse`, transform with `Option.map`, and chain optional lookups with `Option.flatMap` — without `null` or `undefined`.

4. **`Result`** — Can construct with `Result.succeed` / `Result.fail`, read with `Result.match` or `isSuccess`/`isFailure` type guards, transform with `Result.map`, and chain fallible steps with `Result.flatMap`. Understands that `Result` carries a failure reason (unlike `Option.none`), making it Effect v4's answer to `Either`.

5. **Composition** — Understands that `Option` and `Result` are plain data carried inside an `Effect<A, E, R>` as the success value `A`, and that the Effect's own error channel `E` is separate from failures modeled as `Result` or `Option`.

## New floor for future teaching

The student can now read Effect source files in `.repos\effect\packages\effect\src` and locate core type definitions (Option.ts, Result.ts, Effect.ts). Ready to move on to running Effects (`runSync` vs `runPromise` vs `runPromiseExit`) and the error channel in Lesson 4.

## Mission alignment

Covers all three success criteria from `MISSION.md`:
- Explain `Effect<A, E, R>` and laziness ✓
- Create, compose, and run a small Effect program ✓
- Model optional values with `Option` and fallible operations with `Result` without `null`/`undefined`/`try/catch` ✓
