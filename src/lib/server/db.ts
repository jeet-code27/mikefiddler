import "server-only"
import { MongoClient, type Db } from "mongodb"

/**
 * One MongoDB client per server process. In dev, hot reloads would open a new
 * client on every edit, so the promise is kept on globalThis.
 */
const g = globalThis as unknown as { _mfMongo?: Promise<MongoClient>; _mfIndexes?: Promise<void> }

export function hasDatabase() {
  return Boolean(process.env.MONGODB_URI)
}

function client() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error("MONGODB_URI is not set")
  if (!g._mfMongo) {
    g._mfMongo = new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 8000 }).connect().catch((err) => {
      g._mfMongo = undefined
      throw err
    })
  }
  return g._mfMongo
}

export async function getDb(): Promise<Db> {
  const db = (await client()).db(process.env.MONGODB_DB || "mike-fiddler")
  if (!g._mfIndexes) g._mfIndexes = ensureIndexes(db).catch(() => { g._mfIndexes = undefined })
  await g._mfIndexes
  return db
}

async function ensureIndexes(db: Db) {
  await Promise.all([
    db.collection("leads").createIndex({ createdAt: -1 }),
    db.collection("leads").createIndex({ type: 1, status: 1 }),
    db.collection("posts").createIndex({ slug: 1 }, { unique: true }),
    db.collection("posts").createIndex({ status: 1, publishedAt: -1 }),
    // Rate-limit counters delete themselves once their window ends.
    db.collection("rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ])
}
