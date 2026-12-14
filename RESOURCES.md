# Effect Services, Layers, Errors &amp; Resources Resources

## Knowledge

- [Effect docs: Managing Layers (v4)](https://effect.website/docs/v4/requirements-management/layers.md)
  Official v4 guide: Layer type anatomy, merging vs composing, provideMerge, `Context.Service` with `make`, `Layer.launch`, tapping, error recovery. Use for: authoritative semantics and canonical examples.
- [Effect docs: Managing Services (v4)](https://effect.website/docs/v4/requirements-management/services.md)
  Service keys, `Context.Service`, `Context.Service.Shape`, providing/combining services, optional services (`Effect.serviceOption`). Use for: the service layer beneath layers.
- [Effect docs: Default Services (v4)](https://effect.website/docs/v4/requirements-management/default-services.md)
  The five built-in live services (`Clock`, `ConfigProvider`, `Console`, `Random`, `Tracer`) exposed as `Context.Reference`s, auto-provided; how to override them (e.g. `Random.withSeed`). Use for: testing time/randomness/console without layers.
- [Effect docs: Layer Memoization (v4)](https://effect.website/docs/v4/requirements-management/layer-memoization.md)
  Reference-equality memoization, global vs local provide, `Layer.fresh`, manual `MemoMap` + `Layer.buildWithMemoMap`. Use for: predicting when a layer builds once vs many times — critical for tests and shared resources.
- Local checkout: `.repos/effect` (user-kept fresh clone; currently **4.2.1**)
  Ground truth for API signatures and behavior. Use `git show effect@4.2.1:packages/effect/src/Layer.ts` and `Context.ts`. Use for: verifying claims, reading source when docs are ambiguous.
- Local design notes: `_scratchpad/effect-layer-design.md`, `_scratchpad/effect-service-implementation.md`
  Opinionated project conventions (naming, memoization nuances). Note: user prefers the **official docs pattern** (`make:` + static `layer`) over the scratchpad's empty-class convention. Use for: tradeoff discussions, not as house style.
- Local skill note: `_scratchpad/effect-managed-runtime.md`
  ManagedRuntime integration guide across Hono/Express/Lambda/Workers, including ownership choice (`runMain` vs `Layer.launch` vs `ManagedRuntime`), host-shaped runtime lifetimes, disposal ordering, and boundary error handling. Targets effect@4.1.7 and cites `ai-docs/src/03_integration/...` — both stale (we're on 4.2.1; the folder is `04_integration`). API surface spot-checked clean against 4.2.1. Use for: deployment-shape patterns; drove Lesson 15.
- Library running examples: `node_modules/effect/ai-docs/src/01_effect/06_running/10_run-main.ts`, `.../20_layer-launch.ts`
  Canonical entry-point shapes — `NodeRuntime.runMain` (installs SIGINT/SIGTERM) and `Layer.launch` as a long-running app. Use for: the "who owns the process" decision (Lesson 15).
- Library resource + integration examples: `node_modules/effect/ai-docs/src/01_effect/05_resources/30_layer-map.ts`, `.../04_integration/10_managed-runtime.ts`
  `LayerMap.Service` with a per-tenant `DatabasePool` factory (idle TTL), and the `ManagedRuntime` + Hono handler. Use for: the capstone that combines them — one handler, per-tenant pools (Lesson 16).
- [Effect docs: Error Management (v4)](https://effect.website/docs/v4/error-management/)
  Eleven-page official guide — `expected-errors`, `unexpected-errors`, `fallback`, `matching`, `retrying`, `timing-out`, `sandboxing`, `error-accumulation`, `error-channel-operations`, `parallel-and-sequential-errors`, `yieldable-errors` (mirrored to `_scratchpad/error-docs/`). Use for: authoritative semantics for the Error Management series (Lessons 17+).
- Local design note: `_scratchpad/effect-error-handling.md`
  Skill-style v4 error guide: v3→v4 API rename tables, error-class decision tree, `catchTag(s)`/`catchReason(s)`/`unwrapReason`, Cause structure, `ErrorReporter`, domain/boundary patterns. Note: prose uses `Data.TaggedError`; version claims are v4-wide (spot-checked clean against 4.2.1). Use for: the rename table and boundary patterns.
- [Effect API reference: ErrorReporter (v4)](https://effect.website/docs/v4/api/effect/ErrorReporter)
  Canonical description of the reporting API (`@stability unstable`): `make`, `layer`, `report`, `CurrentErrorReporters`, and the `ignore`/`severity`/`attributes` annotations. Use for: Lessons 26+ and any boundary/observability question.
- Library reporting implementation: `node_modules/effect/src/ErrorReporter.ts`, `internal/effect.ts` (`withErrorReporting` @7158, `reportCauseUnsafe` @7186), and its real use in `http-api/HttpApiBuilder.ts` (~1053, report-then-translate) + `http/HttpServerError.ts` (client errors carry `ErrorReporter.ignore`). Use for: predicting exact runtime behaviour — these were verified by executing programs with `tsx`.
- Library error examples: `node_modules/effect/ai-docs/src/01_effect/04_errors/` (`01_error-handling.ts`, `10_catch-tags.ts`, `20_reason-errors.ts`)
  Canonical `Schema.TaggedError` + `catchTag`/`catchTags`/`catchReason(s)`/`unwrapReason`. Use for: first-party code shapes (Lesson 17+).
- [Effect docs: Resource Management — Introduction (v4)](https://effect.website/docs/v4/resource-management/introduction.md)
  Official guide to `ensuring` / `onExit` / `onError`, `acquireUseRelease`, and the "sequencing operations" workspace transaction (bucket → index → row, with rollback). Use for: authoritative semantics for Lessons 28, 30, and 31.
- [Effect docs: Resource Management — Scope (v4)](https://effect.website/docs/v4/resource-management/scope.md)
  Official guide to `Scope.make` / `addFinalizer` / `close`, reverse finalizer order, `acquireRelease`, `Effect.scoped`, and `Scope.provide` with merged vs separately closed scopes. Use for: Lessons 29, 31, 32, 33.
- Local skill note: `_scratchpad/effect-scope.md`
  Comprehensive v4 scope guide: acquire/finalizer matrix, `scopedWith`, manual scopes, `Scope.fork`, closed-scope semantics, fibers, `ScopedRef`, pool checkout, 16 common mistakes. Baseline says effect@4.1.7 but all API claims used in the lessons were re-checked against 4.2.1 (`Scope.ts`, `Effect.ts`, `Pool.ts`, `ScopedRef.ts`) and executed with `tsx`. Use for: edge cases and the diagnostic table in the reference.
- Library resource examples: `node_modules/effect/ai-docs/src/01_effect/05_resources/` (`10_acquire-release.ts`, `20_layer-side-effects.ts`, `30_layer-map.ts`)
  `acquireRelease` inside a service layer, the `Layer.effectDiscard` + `forkScoped` background-task pattern, and keyed `LayerMap`. Use for: first-party code shapes (Lessons 34, 36).
- Verification scripts: `_scratchpad/verify-scope.ts` … `verify-scope5.ts` (gitignored)
  Runnable proofs of every behavioural claim in Part III: finalizer order, failing finalizers, closed-scope immediate release, escaped `Effect.scoped` values, double-close non-blocking, `Scope.provide` on closed scopes, `ScopedRef.set` acquire-before-release and failure recovery, pool checkout. Use for: re-verifying before editing a lesson, and for any future resource question.

## Wisdom (Communities)

- [Effect Discord](https://discord.gg/effect-ts)
  Official community; active maintainers. Use for: real-world wiring questions, code review of layer graphs.
- [Effect GitHub Discussions](https://github.com/Effect-TS/effect/discussions)
  Longer-form design discussion. Use for: "why is it designed this way" questions.

## Gaps
- No vetted video course specifically on v4 Layers yet; lessons are built from docs + source.
