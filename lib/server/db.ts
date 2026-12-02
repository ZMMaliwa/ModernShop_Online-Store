import fs from "node:fs"
import path from "node:path"
import type { PGlite } from "@electric-sql/pglite"
import type { Pool, PoolClient } from "pg"
import { databaseUrl } from "./env"

/**
 * One small database interface for the whole app, with two implementations:
 *  - PostgreSQL via `pg` when DATABASE_URL is set (production);
 *  - PGlite (real Postgres compiled to WebAssembly) otherwise, for local development
 *    and tests, so the app runs with zero setup.
 */
export interface Queryable {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<{ rows: T[]; rowCount?: number }>
}

export interface Db extends Queryable {
  /** Run `fn` in a transaction: committed if it resolves, rolled back if it throws. */
  tx<T>(fn: (q: Queryable) => Promise<T>): Promise<T>
  exec(sql: string): Promise<void>
  close(): Promise<void>
}

function fromPool(pool: Pool): Db {
  return {
    query: (sql, params) => pool.query(sql, params as unknown[]) as never,
    async tx(fn) {
      const client: PoolClient = await pool.connect()
      try {
        await client.query("BEGIN")
        const result = await fn({ query: (s, p) => client.query(s, p as unknown[]) as never })
        await client.query("COMMIT")
        return result
      } catch (e) {
        await client.query("ROLLBACK")
        throw e
      } finally {
        client.release()
      }
    },
    exec: async (sql) => {
      await pool.query(sql)
    },
    close: () => pool.end(),
  }
}

// PGlite reports affectedRows; pg reports rowCount. Expose rowCount from both.
const norm = (r: { rows: unknown[]; affectedRows?: number }) => ({ rows: r.rows, rowCount: r.affectedRows ?? r.rows.length }) as never

export function fromPglite(pg: PGlite): Db {
  return {
    query: async (sql, params) => norm(await pg.query(sql, params)),
    tx: (fn) => pg.transaction((t) => fn({ query: async (s, p) => norm(await t.query(s, p)) })),
    exec: async (sql) => {
      await pg.exec(sql)
    },
    close: () => pg.close(),
  }
}

// Survive Next.js hot reloads in development by keeping the connection on globalThis.
const g = globalThis as unknown as { __db?: Promise<Db>; __dbReady?: Promise<void> }

async function connect(): Promise<Db> {
  if (databaseUrl()) {
    const { Pool } = await import("pg")
    const url = databaseUrl()
    const local = /localhost|127\.0\.0\.1/.test(url)
    return fromPool(new Pool({ connectionString: url, ssl: local ? false : { rejectUnauthorized: false }, max: 5 }))
  }
  const { PGlite } = await import("@electric-sql/pglite")
  const dir = process.env.PGLITE_DIR ?? path.join(process.cwd(), ".data", "pglite")
  fs.mkdirSync(dir, { recursive: true })
  return fromPglite(new PGlite(dir))
}

/** Used by tests to swap in a fresh in-memory database. */
export function setDb(db: Db) {
  g.__db = Promise.resolve(db)
  g.__dbReady = undefined
}

export async function getDb(): Promise<Db> {
  g.__db ??= connect()
  const db = await g.__db
  // Local PGlite databases set themselves up; production runs `pnpm db:setup` at build time.
  if (!databaseUrl()) {
    g.__dbReady ??= (async () => {
      const { migrate } = await import("./migrate")
      const { seedIfEmpty } = await import("./seed")
      await migrate(db)
      await seedIfEmpty(db)
    })()
    await g.__dbReady
  }
  return db
}
