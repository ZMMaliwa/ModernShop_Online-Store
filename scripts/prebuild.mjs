// Before `next build`: migrate + seed the production database when DATABASE_URL is set.
import { spawnSync } from "node:child_process"
if (process.env.DATABASE_URL) {
  const r = spawnSync("npx", ["tsx", "scripts/db.ts"], { stdio: "inherit", shell: process.platform === "win32" })
  process.exit(r.status ?? 1)
}
