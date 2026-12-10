# Learning Record — Effect Services and Layers Deep Dive (Modern v4 Patterns)

**Date:** 2026-12-10  
**Lessons covered:** 0015–0020  
**Sources incorporated:** `_scratchpad/effect-service-implementation.md`, `_scratchpad/effect-layer-design.md`, local `.repos/effect` (Effect 4.2.1)  
**Demo status:** All runnable examples verified against installed `effect@4.2.1`

---

## Overview

This deep-dive session bridges the v3-style API (Lessons 7–14: function-form `Context.Service` with `make`, `fiberCached`, `defaultValue` options) to the modern **Effect v4 class-style patterns** and advanced design principles from the scratchpad sources. Six new lessons were created covering the full production-grade service and layer design space.

---

## Lesson 15 — Modern Service Declaration (v4)

### Key patterns learned

1. **Class-style `Context.Service`** — Empty class body, no `make`/`fiberCached`/`defaultValue` options:
   ```typescript
   export class Service extends Context.Service<Service, Interface>()("@app/UserRepo") {}
   ```

2. **Construction in `Layer.effect` external to class** — Module-level `const layer = Layer.effect(Service, Effect.gen(...))`

3. **`Service.of({...})`** — Validates and returns implementation matching `Interface`

4. **`Effect.fn("Domain.method")`** — Traced operations using **projected domain name** (not file-local `Service`)

5. **ES-module projection** — Owning leaf self-exports `export * as Domain from "./domain.js"`; barrels relay

6. **`layer` vs `defaultLayer`** — Raw layer exposes true dependency graph for testing; defaultLayer fully wires deps

7. **Direct composition** — `defaultLayer = layer.pipe(Layer.provide(DepA.defaultLayer), ...)` unless real cycle

8. **Removed v3 options** — No `accessors`, `effect:`, `succeed:`, `dependencies:`

### Runnable verification
```typescript
// modern-service-demo.ts — verified with node
import { Context, Effect, Layer } from "effect"
// ... class-style services with Layer.effect, Service.of, Effect.fn
console.log(Effect.runSync(Effect.provide(program, userRepoDefaultLayer)))
// => { id: "42", name: "[https://api.example.com] SELECT * FROM users WHERE id = 42" }
```

---

## Lesson 16 — Capability-Based Service Design (Deep Dive)

### Key patterns learned

1. **Anti-pattern: Monolithic service** — Bundles auth, billing, notifications, reporting → leaks reqs, hard to test

2. **Capability services** — One cohesive concern per service:
   - `PaymentGateway` (handoff only)
   - `PaymentRefundGateway` (refund only)
   - `PaymentWebhookGateway` (webhook validation only)

3. **Composing per implementation** — `Layer.mergeAll` for different capability sets:
   ```typescript
   // Cash: basic handoff only
   const CashGatewayLive = Layer.mergeAll(CashHandoffLive)
   // Stripe: full suite
   const StripeGatewayLive = Layer.mergeAll(StripeHandoffLive, StripeWebhookLive, StripeRefundLive)
   ```

4. **Optional capabilities** — `Effect.serviceOption(Key)` returns `Option<Service>` for runtime branching

5. **Interface-only contracts** — No `layer` export when multiple platform implementations exist (clipboard example)

6. **Promote helpers to services** — When helper owns config, talks to external system, or accumulates lifecycle state

7. **Coordinator services** — Extract busy/idle state, in-flight maps, cancellation into dedicated service

8. **Naming conventions** — `*Gateway`, `*Repo`, `*Domain`, `*RunState`/`*Coordinator`/`*Registry`; tags like `@app/PaymentGateway`

### Runnable verification
```typescript
// Verified: without refund capability → refundAvailable: false
// Verified: with refund capability → refundAvailable: true
```

---

## Lesson 17 — Requirements Management: No Leakage

### Key patterns learned

1. **Capture stable deps in `Layer.effect` closure** — Connection pools, HTTP clients, config, SecureRandom
   ```typescript
   const pool = yield* ConnectionPool.Service // Captured
   const query = (sql) => { const conn = yield* pool.acquire(); ... } // R = never
   ```

2. **Explicit call-time requirements in method `R`** — Transactions, request scope, schema decoding, auth
   ```typescript
   transfer: (from, to, amount) => Effect.Effect<void, Error, Transaction>
   ```

3. **Whole-function transforms with `Effect.fn`** — Additional args transform `(effect, ...args)`:
   ```typescript
   Effect.fn("UserRepo.findById")(
     function* (id) { ... },
     (effect, id) => effect.pipe(Effect.annotateLogs({ userId: id })),
     (effect, id) => effect.pipe(Effect.mapError(...))
   )
   ```

4. **Testing** — Provide fake dependencies at layer level; `Layer.mock` for partial impls

### Runnable verification
```typescript
// TransferRepo captures Database, requires Transaction explicitly
// Program runs with Transaction.run(() => repo.transfer(...))
```

---

## Lesson 18 — Layer Design Deep Dive

### Key patterns learned

1. **Constructor selection by output:**
   | Constructor | Use case | Error |
   |---|---|---|
   | `Layer.succeed` | Already-built value | `never` |
   | `Layer.sync` | Lazy sync construction | `never` |
   | `Layer.effect` | Effectful single-service (DB, client) | Acquisition error |
   | `Layer.effectContext` | Multiple services from one acquisition | Acquisition error |
   | `Layer.effectDiscard` | No service output (background worker) | Init error |
   | `Layer.unwrap` | Config/discovery chooses layer dynamically | From inner |

2. **Resource management** — `Effect.acquireRelease` inside `Layer.effect` (v4 handles Scope automatically)

3. **Background work** — `Effect.forkScoped` into layer scope; never block acquisition on long-lived loops

4. **Merge vs Provide vs ProvideMerge** — Start from service graph:
   - `merge` — parallel, exposes both, doesn't wire deps
   - `provide` — sequential, satisfies and **hides** dependency
   - `provideMerge` — satisfies and **keeps** dependency visible

5. **Layered architecture** — Infra (no deps) → Domain (needs infra) → App (needs domain)

6. **Multiple implementations** — Switch via env config (test vs prod)

7. **Error handling** — Catch construction errors, wrap in domain error types

8. **Deliberate `provideMerge`** — Only for test stacks needing upstream services visible

9. **Caching** — `Effect.cached(work)` once in layer for lazy one-shot sharing

### Runnable verification
```typescript
// ConfigLive → DatabaseLive (acquires connection) → UserServiceLive
// All composed with Layer.provide, verified end-to-end
```

---

## Lesson 19 — Layer Memoization and Sharing Deep Dive

### Key patterns learned

1. **MemoMap API:**
   - `Layer.makeMemoMap` — root map
   - `Layer.buildWithMemoMap(layer, map, scope)` — builds with deduping
   - `Layer.forkMemoMap(parent)` — child inherits parent's cache, new allocs isolated
   - `Layer.build(layer)` — one-shot auto map+scope (no cross-call dedup)

2. **Instance identity keying** — Same layer object under same MemoMap = one construction

3. **Parent/child fork semantics** — Powers `@effect/vitest` isolation (child inherits parent infra)

4. **`Effect.provide` internals** — Creates root MemoMap; nested provides share, siblings don't
   - Use `{ local: true }` to isolate explicitly

5. **Composition memoization (v4.1.0+)** — `provide`/`provideMerge`/`mergeAll` memoize whole composition

6. **`Layer.fresh`** — Forces independent build even under same MemoMap (per-test isolation)

### Runnable verification
```typescript
// Same MemoMap: constructions=1, shared=true
// Separate MemoMaps: constructions=2, shared=false  
// forkMemoMap: child inherits parent (shared=true, constructions=1)
// Layer.build: one-shot, no cross-call dedup
```

---

## Lesson 20 — Advanced Testing Patterns

### Key patterns learned

1. **`Layer.succeed(Service, Service.of({...}))`** — Complete fake, all methods at compile time

2. **`Layer.mock(Service)({...})`** — Partial impl; unimplemented members defect at call time

3. **Stateful test fakes with `Layer.effectContext`** — Single implementation provides BOTH production and test-control interfaces:
   ```typescript
   export const testLayer = Layer.effectContext(Effect.gen(function* () {
     const state = yield* Ref.make([])
     const impl = TestService.of({ send: ..., sentMessages: ..., failNextSend: ... })
     return Context.empty().pipe(Context.add(Service, impl), Context.add(TestService, impl))
   }))
   ```

4. **Testing capability services in isolation** — Each capability tested independently

5. **Composing test stacks** — Mirror production: infra → domain → app with test layers

6. **Property-based testing** — Layers as values, generate with fast-check

7. **Scoped resource lifecycle tests** — Build with MemoMap, close scope, verify release

### Runnable verification
```typescript
// NotifierTestLayer provides both Notifier and NotifierTest
// Test: send messages → inspect sentMessages() → failNextSend() → verify failure
```

---

## Consolidated New Floor for Future Teaching

The student now has **production-grade mastery** of Effect Services and Layers:

| Area | Competency |
|---|---|
| **Service declaration** | Modern v4 class syntax, ES-module projection, `Service.of`, `Effect.fn` |
| **Capability design** | Split monoliths, optional capabilities, interface-only contracts, coordinators |
| **Requirements** | Capture stable deps, explicit call-time `R`, whole-function transforms |
| **Layer construction** | Choose constructor by output, resources, background work, error handling |
| **Layer composition** | Merge/provide/provideMerge from service graph, layered architecture |
| **Memoization** | MemoMap control, fork semantics, `Layer.fresh`, `Effect.provide` internals |
| **Testing** | Complete fakes, partial mocks, stateful fakes with test-control, test stacks |

---

## Next Steps (when student is ready)

- **Streams** — `Effect.stream`, `Stream.runForEach`, backpressure
- **Schedules** — `Schedule.recur`, `Schedule.exponential`, `Effect.retry`
- **HttpApi** — `@effect/platform` HTTP server/client
- **Schema deep dive** — Validation, transformation, codecs
- **Cluster/RPC** — Distributed Effect applications
- **Observability** — Metrics, tracing, logging integration

---

## Source Alignment

All patterns verified against:
- Local repo: `.repos/effect/packages/effect/src/Context.ts`, `Layer.ts`, `Effect.ts`
- Scratchpad: `effect-service-implementation.md`, `effect-layer-design.md`
- Effect version: **4.2.1** (installed in `node_modules`)
- Runnable demos: All execute with `node demo.ts` (Node 22.6+ type stripping)