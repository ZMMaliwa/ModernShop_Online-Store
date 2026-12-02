// Before `next build`: migrate + seed the production database when DATABASE_URL is set.
import { spawnSync } from "node:child_process"
if (process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL_UNPOOLED) {
  const r = spawnSync("npx", ["tsx", "scripts/db.ts"], { stdio: "inherit", shell: process.platform === "win32" })
  process.exit(r.status ?? 1)
}
