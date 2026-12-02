/**
 * Prepare the database: apply migrations, then seed demo data if the store is empty.
 * Runs automatically before `next build` when DATABASE_URL is set (e.g. on Vercel).
 *   pnpm db:setup
 */
import { getDb } from "../lib/server/db"
import { migrate } from "../lib/server/migrate"
import { seedIfEmpty } from "../lib/server/seed"
import { databaseUrl } from "../lib/server/env"

async function main() {
  if (!databaseUrl()) {
    console.log("DATABASE_URL not set: the app will use a local PGlite database, set up automatically on first request.")
    return
  }
  const db = await getDb()
  const applied = await migrate(db)
  console.log(applied.length ? `Applied migrations: ${applied.join(", ")}` : "Database schema is up to date.")
  console.log((await seedIfEmpty(db)) ? "Seeded demo catalogue and accounts." : "Data already present; seed skipped.")
  await db.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
