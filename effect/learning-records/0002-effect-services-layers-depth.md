# Learning Record — Services and layers in depth

**Date:** 2026-12-10  
**Lesson covered:** 0010 (Services in depth)  
**Demo:** `services-demo.ts` — ran successfully against Effect 4.2.1 in `node_modules`

## What was demonstrated

1. **`Context.Service` with `make`** — Can define a service whose value is built effectfully. `make` can require other services (`Effect.service(Config)`), and those requirements become the layer's `RIn`, tracked in the type.
2. **`Layer.effect` + `Layer.provide`** — `Layer.effect(Database, Database.make)` builds a layer providing `Database` while requiring `Config`; `Layer.provide(databaseLayer, liveConfig)` feeds that requirement and hides `Config` from consumers. The resulting layer type is `Layer<Database>` with no requirements.
3. **`fiberCached: true`** — Verified the service instance is shared (`db1 === db2` within one fiber) and `Database.make` ran exactly once across the whole fiber (`constructions: 1`).
4. **`defaultValue`** — A service with a default value can be consumed with no layer provided at all.
5. **Consumption styles** — `yield* Effect.service(Db)`, `Db.use(f)`, and `Db.useSync(f)` all work; class-form services are equivalent syntax to the function form.
6. **Runnable locally** — Demo verified with plain `node services-demo.ts` (Node strips types) against the installed `effect@4.2.1`.

## New floor for future teaching

The student can now distinguish a layer's *provided* services from its *required* dependencies, and can satisfy a layer's internal requirements with `Layer.provide`. Ready for Lesson 11: `Layer.provideMerge` (retain dependency services), `Layer.flatMap` (dynamic layers from output), and layer requirement management across effect boundaries.

## Mission alignment

Advances the Effect DI portion of the mission: services, layers, composition, and requirements management are now being covered beyond the Lesson 7 basics.

---

## Lesson 11 — Layer composition

**Date:** 2026-12-10  
**Demo:** `layers-demo.ts` — ran successfully against Effect 4.2.1 in `node_modules`

### What was demonstrated

1. **`Layer.provide(dependency, self)`** — Feeds a dependency layer's output into this layer's requirements and **hides** the dependency's services. Result provides only `self`'s services. Verified: `Database` + `Logger` wired into `UserService`, consumers only see `UserService`.
2. **`Layer.provideMerge(dependency, self)`** — Same wiring but **retains** the dependency's services. Result provides both layers' services. Verified: `UserService | Database | Logger` all consumable in one program; `Logger.log` calls captured in `logs`.
3. **`Layer.flatMap(self, f)`** — Builds a layer, then builds a second layer dynamically from the produced context (`Context.get(ctx, Config)`). Verified: `Database` built dynamically from `Config.dbUrl`, Config not exposed afterwards.
4. **Requirement ordering** — A layer built with `Layer.effect` can itself require services; satisfied with `Layer.provide` before `Effect.provide`. Verified end-to-end with plain `node layers-demo.ts`.
5. **Runnable locally** — Demo verified against the installed `effect@4.2.1` using function-form services only (no class-heritage type arguments in runnable code).

### Type summary (verified against local Layer.ts source)

| Tool | Provides | Requires |
|---|---|---|
| `Layer.provide` | Only self's services | Self's requirements minus what dependency provides |
| `Layer.provideMerge` | Both layers' services | Self's requirements minus what dependency provides |
| `Layer.flatMap` | Dynamic layer's services | Both layers' requirements combined |

### New floor for future teaching

The student can now compose service stacks where layers depend on other layers, choose whether internal services stay hidden or get reused, and build layers dynamically from produced values. Ready for Lesson 12: `MemoMap` (`Layer.makeMemoMap` / `forkMemoMap` / `buildWithMemoMap`) so a layer is built once and shared.

---

## Lesson 12 — Layer memoization

**Date:** 2026-12-10  
**Demo:** `memo-demo.ts` — ran successfully against Effect 4.2.1 in `node_modules`

### What was demonstrated

1. **`Layer.makeMemoMap`** — Creates a root memo map inside an `Effect` (`Effect<MemoMap>`).
2. **`Layer.buildWithMemoMap(layer, memoMap, scope)`** — Builds a layer using an explicit memo map + scope; deduplicates by layer instance identity. Verified: same memo map → constructed once (`constructions: 1`, shared instance); different memo maps → constructed twice (`constructions: 2`).
3. **`Layer.forkMemoMap(parent)`** — Child memo map inherits parent's cached layers via parent chain; new allocations go to the child. Verified: child reuses parent's cached `Database` (`shared: true`, `constructions: 1`).
4. **`Layer.build(layer)`** — Convenient one-shot API (auto scope + memo map). Verified working for a single build. Confirmed empirically it does NOT dedupe across repeated calls — each call is independent.
5. **Memoization keys on layer instance identity within the same MemoMap + scope** — confirmed across all demos.
6. **Runnable locally** — Demo verified against installed `effect@4.2.1` using function-form services via plain `node memo-demo.ts`.

### Type summary (verified against local Layer.ts source)

| Tool | Returns | Role |
|---|---|---|
| `Layer.makeMemoMap` | `Effect<MemoMap>` | Create root memo map |
| `Layer.buildWithMemoMap(layer, memoMap, scope)` | `Effect<Context<ROut>, E, RIn>` | Build with explicit memo map + scope (dedupes) |
| `Layer.forkMemoMap(parent)` | `Effect<MemoMap>` | Child map inheriting parent's cache |
| `Layer.build(layer)` | `Effect<Context<ROut>, E, RIn \| Scope.Scope>` | One-shot build (auto scope + memo map) |

### New floor for future teaching

The student understands layer memoization: build once, share via MemoMap, control lifetime with scope, fork for isolation. Ready for Lesson 13: `Effect.context`/`contextWith` and inspecting remaining `R` requirements.

---

## Lesson 13 — Requirements management

**Date:** 2026-12-10  
**Demo:** `requirements-demo.ts` — ran successfully against Effect 4.2.1 in `node_modules`

### What was demonstrated

1. **`Effect.context<R>()`** — Reads the whole context as a value inside an effect; services read back with `Context.get`. Verified whole-context read of Config + Database + Logger returns correct values.
2. **`Effect.contextWith(f)`** — Derives an effect from the complete context. Verified branching on optional `Logger` via `Context.getOption`: Logger provided → `"logged"`; Logger absent → `"no logger present"`.
3. **`Effect.service(key)`** — Reads one service directly. Verified `Effect.service(Config)` returns the dbUrl.
4. **`Context.get(ctx, key)` / `Context.getOption(ctx, key)`** — `get` throws `ServiceNotFoundError` (a defect) when missing; `getOption` safely returns `Option.none`. Verified both behaviors.
5. **Partial provision leaves remaining `R`** — An effect needing `Config | Database` still requires `Database` after providing only `Config` (`runSync` fails with missing-service error); providing both succeeds. Verified end-to-end.
6. **Layer.provide ordering confirmed** — `Layer.provide(self, that)`: first arg is the layer being fed, second is the dependency; the layer's own requirements must be satisfied before `Effect.provide`. (Re-confirmed from Lesson 12 source check.)
7. **Runnable locally** — Demo verified against installed `effect@4.2.1` using function-form services via plain `node requirements-demo.ts`.

### Type summary (verified against local Effect.ts / Context.ts source)

| Tool | Returns | Role |
|---|---|---|
| `Effect.context<R>()` | `Effect<Context.Context<R>, never, R>` | Read whole context as value |
| `Effect.contextWith(f)` | `Effect<A, E, R \| R2>` | Derive effect from complete context |
| `Effect.service(key)` | `Effect<Shape, never, Identifier>` | Read one service |
| `Context.get(ctx, key)` | `S` | Read one service (throws if missing) |
| `Context.getOption(ctx, key)` | `Option<S>` | Safely probe service presence |
| `Effect.provide(effect, layer)` | narrowed effect | Satisfy requirements; narrows `R` |

### New floor for future teaching

The student completes the Effect DI block: services, layer composition (`provide`/`provideMerge`/`flatMap`), layer memoization (`MemoMap`/`buildWithMemoMap`/`forkMemoMap`/`build`), and requirements management (`context`/`contextWith`/inspecting `R`). This finishes Lessons 10–13 of the services-and-layers sequence.

---

## Lesson 14 — Capability-based service design

**Date:** 2026-12-10  
**Demo:** `service-design-demo.ts` — ran successfully against Effect 4.2.1 in `node_modules`

### What was demonstrated

1. **Capability-based services** — One cohesive concern per service; avoids the monolithic-service anti-pattern where unrelated requirements leak into every consumer.
2. **Service module roles** — Interface (TS shape), Service key (`Context.Service<Shape>("tag", { make })`), `layer` (exposes true dependency graph), `defaultLayer` (all dependencies wired; only when `layer` has unsatisfied requirements).
3. **Function-form keys for runnable code** — `Context.Service<Shape>("tag", { make })` runs under plain `node`; class-form `extends Context.Service<Self, Shape>()()` is TS-only illustration.
4. **No requirement leakage** — `Database` depends on `Config`, captured inside `Layer.effect` closure; `Layer.provide(databaseLayer, configLayer)` hides `Config` so consumers require nothing.
5. **Optional capabilities** — `Effect.serviceOption(Cache)` returns `Option<Cache>`; branch on presence vs absence (`cacheHit: false` without cache, `cacheHit: true` with cache).
6. **Testing in isolation** — `Layer.succeed(Service, Service.of({...}))` for complete fakes; `Layer.mock(Service)({...})` for partial fakes (unimplemented members defect).
7. **Runnable locally** — Demo verified against installed `effect@4.2.1` using function-form services via plain `node service-design-demo.ts`.

### Verified demo output

| Scenario | Result |
|---|---|
| `program` (Database via defaultLayer) | `[postgres://localhost:5432] SELECT 1` ✓ |
| `optionalProgram` without Cache | `{ query: "...", cacheHit: false }` ✓ |
| `optionalProgram` with Cache | `{ query: "...", cacheHit: true }` ✓ |

### New floor for future teaching

The student can now design capability-based services, wire them with `defaultLayer`, hide internal dependencies with `Layer.provide`, branch on optional capabilities with `serviceOption`, and test each service in isolation. Ready for Lesson 15: layer design (constructors, resource management, layered architecture).
