import { Context, Effect, Layer, Option } from "effect"

// --- Capability 1: Config — no dependencies, static value ---
const Config = Context.Service<{ readonly dbUrl: string }>("Config", {
  make: Effect.succeed({ dbUrl: "postgres://localhost:5432" })
})

const configLayer = Layer.succeed(Config, { dbUrl: "postgres://localhost:5432" })

// --- Capability 2: Database — depends on Config ---
const Database = Context.Service<{
  readonly query: (sql: string) => Effect.Effect<string>
}>("Database", {
  make: Effect.gen(function* () {
    const config = yield* Effect.service(Config)
    return {
      query: (sql: string) => Effect.succeed(`[${config.dbUrl}] ${sql}`)
    }
  })
})

// databaseLayer exposes its true dependency graph: Layer<Database, never, Config>
const databaseLayer = Layer.effect(Database, Database.make)

// defaultLayer satisfies Config, so consumers require nothing
const defaultLayer = databaseLayer.pipe(Layer.provide(configLayer))

// --- Program — consumes capabilities; requirements are invisible to callers ---
const program = Effect.gen(function* () {
  const database = yield* Effect.service(Database)
  const result = yield* database.query("SELECT 1")
  return result
})

console.log(
  "program =>",
  Effect.runSync(Effect.provide(program, defaultLayer))
)
// => program => [postgres://localhost:5432] SELECT 1

// --- Optional capability: Cache may or may not be present ---
const Cache = Context.Service<{
  readonly get: (key: string) => Effect.Effect<string | null>
}>("Cache", {
  make: Effect.succeed({ get: () => Effect.succeed<string | null>(null) })
})

const optionalProgram = Effect.gen(function* () {
  const database = yield* Effect.service(Database)
  const query = yield* database.query("SELECT 1")
  const cache = yield* Effect.serviceOption(Cache)
  if (Option.isSome(cache)) {
    const hit = yield* cache.value.get("users")
    return { query, cacheHit: hit != null }
  }
  return { query, cacheHit: false }
})

console.log(
  "without cache =>",
  Effect.runSync(Effect.provide(optionalProgram, defaultLayer))
)
// => without cache => { query: "...", cacheHit: false }

const cacheLayer = Layer.succeed(Cache, {
  get: () => Effect.succeed<string | null>("cached")
})
console.log(
  "with cache =>",
  Effect.runSync(
    Effect.provide(optionalProgram, Layer.mergeAll(defaultLayer, cacheLayer))
  )
)
// => with cache => { query: "...", cacheHit: true }
