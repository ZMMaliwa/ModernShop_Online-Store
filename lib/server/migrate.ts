import fs from "node:fs"
import path from "node:path"
import type { Db } from "./db"

const MIGRATIONS_DIR = path.join(process.cwd(), "db", "migrations")

/** Apply every db/migrations/*.sql file not yet recorded in schema_migrations, in name order. */
export async function migrate(db: Db, dir = MIGRATIONS_DIR): Promise<string[]> {
  await db.exec(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())",
  )
  const { rows } = await db.query<{ name: string }>("SELECT name FROM schema_migrations")
  const done = new Set(rows.map((r) => r.name))
  const applied: string[] = []
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (done.has(file)) continue
    const sql = fs.readFileSync(path.join(dir, file), "utf8")
    await db.tx(async (q) => {
      // Split on statement boundaries; our migration files keep one statement per ';'.
      for (const statement of sql.split(/;\s*$/m).map((s) => s.trim()).filter(Boolean)) {
        await q.query(statement)
      }
      await q.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file])
    })
    applied.push(file)
  }
  return applied
}
