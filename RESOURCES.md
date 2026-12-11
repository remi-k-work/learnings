# Effect Services & Layers Resources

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

## Wisdom (Communities)

- [Effect Discord](https://discord.gg/effect-ts)
  Official community; active maintainers. Use for: real-world wiring questions, code review of layer graphs.
- [Effect GitHub Discussions](https://github.com/Effect-TS/effect/discussions)
  Longer-form design discussion. Use for: "why is it designed this way" questions.

## Gaps
- No vetted video course specifically on v4 Layers yet; lessons are built from docs + source.
