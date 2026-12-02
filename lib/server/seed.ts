import seedData from "../../db/seed-data.json"
import type { Db } from "./db"
import { hashPassword } from "./passwords"

export const DEMO_CUSTOMER = { email: "customer@modernshop.dev", password: "Demo1234!" }
export const DEMO_ADMIN = { email: "admin@modernshop.dev", password: "Admin1234!" }

/** Load categories, products and the demo accounts into an empty database. Safe to call repeatedly. */
export async function seedIfEmpty(db: Db): Promise<boolean> {
  const { rows } = await db.query<{ n: string }>("SELECT count(*)::text AS n FROM products")
  if (Number(rows[0].n) > 0) return false

  await db.tx(async (q) => {
    const catIds: Record<string, number> = {}
    for (const c of seedData.categories) {
      const r = await q.query<{ id: number }>(
        "INSERT INTO categories (slug, name, description, image_url) VALUES ($1, $2, $3, $4) RETURNING id",
        [c.slug, c.name, c.description, c.image_url],
      )
      catIds[c.slug] = r.rows[0].id
    }
    for (const p of seedData.products) {
      await q.query(
        `INSERT INTO products (slug, name, description, price_cents, stock, image_url, category_id, featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [p.slug, p.name, p.description, p.price_cents, p.stock, p.image_url, catIds[p.category] ?? null, p.featured],
      )
    }
    const accounts = [
      { ...DEMO_CUSTOMER, first: "Thandi", last: "Customer", role: "customer" },
      { ...DEMO_ADMIN, first: "Demo", last: "Admin", role: "admin" },
    ]
    // A real admin account can be created from environment variables (never committed).
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      accounts.push({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, first: "Store", last: "Owner", role: "admin" })
    }
    for (const a of accounts) {
      await q.query(
        `INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO NOTHING`,
        [a.email.toLowerCase(), await hashPassword(a.password), a.first, a.last, a.role],
      )
    }
  })
  return true
}
