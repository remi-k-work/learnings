import { Cache, Effect, Ref } from "effect"

// Pretend this hits a database: it is slow, and it logs every time it runs.
let lookups = 0
const fetchUser = (id: string) =>
  Effect.gen(function* () {
    lookups++
    console.log(`  -> DB lookup for user ${id} (call #${lookups})`)
    yield* Effect.sleep("200 millis")
    return { id, name: `user-${id}` }
  })

type User = { id: string; name: string }

// ---- Part 1: the "Map in a Ref" version -----------------------------------
const withRefMap = Effect.gen(function* () {
  const store = yield* Ref.make(new Map<string, User>())

  const getUser = (id: string) =>
    Effect.gen(function* () {
      const map = yield* Ref.get(store)
      const hit = map.get(id)
      if (hit !== undefined) return hit
      const user = yield* fetchUser(id)
      yield* Ref.update(store, (m) => new Map(m).set(id, user))
      return user
    })

  const first = yield* Effect.all([getUser("42"), getUser("42"), getUser("42")], {
    concurrency: "unbounded"
  })
  const again = yield* Effect.all([getUser("42"), getUser("42")], {
    concurrency: "unbounded"
  })
  return { first, again, lookups }
})

// ---- Part 2: the Cache version ----------------------------------------------
const withCache = Effect.gen(function* () {
  const cache = yield* Cache.make({
    capacity: 100,
    lookup: (id: string) => fetchUser(id)
  })

  const first = yield* Effect.all(
    [Cache.get(cache, "42"), Cache.get(cache, "42"), Cache.get(cache, "42")],
    { concurrency: "unbounded" }
  )
  const again = yield* Effect.all(
    [Cache.get(cache, "42"), Cache.get(cache, "42")],
    { concurrency: "unbounded" }
  )
  return { first, again, lookups }
})

const program = Effect.gen(function* () {
  console.log("Part 1: Map in a Ref")
  const refResult = yield* withRefMap
  console.log(`  DB lookups: ${refResult.lookups}`)
  console.log(`  three concurrent calls share one object? ${
    refResult.first[0] === refResult.first[1] && refResult.first[1] === refResult.first[2]
  }`)

  lookups = 0
  console.log("\nPart 2: Cache")
  const cacheResult = yield* withCache
  console.log(`  DB lookups: ${cacheResult.lookups}`)
  console.log(`  three concurrent calls share one object? ${
    cacheResult.first[0] === cacheResult.first[1] && cacheResult.first[1] === cacheResult.first[2]
  }`)
  console.log(`  warm reads return the cached object? ${
    cacheResult.again[0] === cacheResult.first[0]
  }`)

  return { refLookups: refResult.lookups, cacheLookups: cacheResult.lookups }
})

Effect.runPromise(program).then(
  (result) => console.log("\nresult:", result),
  (error) => console.error("error:", error)
)