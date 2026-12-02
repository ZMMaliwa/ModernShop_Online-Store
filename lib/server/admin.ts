import { slugify } from "../validation"
import { getDb } from "./db"
import { expireStaleOrders } from "./orders"

export async function getDashboardStats() {
  await expireStaleOrders()
  const db = await getDb()
  const [totals, byDay, top, lowStock, statusCounts] = await Promise.all([
    db.query<{ revenue: string; orders: string; customers: string; products: string; avg: string }>(
      `SELECT
         (SELECT coalesce(sum(total_cents), 0) FROM orders WHERE status IN ('paid','shipped','delivered'))::text AS revenue,
         (SELECT count(*) FROM orders WHERE status IN ('paid','shipped','delivered'))::text AS orders,
         (SELECT count(*) FROM users WHERE role = 'customer')::text AS customers,
         (SELECT count(*) FROM products WHERE active)::text AS products,
         (SELECT coalesce(round(avg(total_cents)), 0) FROM orders WHERE status IN ('paid','shipped','delivered'))::text AS avg`,
    ),
    db.query<{ day: string; revenue: string; orders: string }>(
      `SELECT to_char(d, 'YYYY-MM-DD') AS day,
              coalesce(sum(o.total_cents), 0)::text AS revenue, count(o.id)::text AS orders
         FROM generate_series(current_date - 29, current_date, interval '1 day') d
         LEFT JOIN orders o ON o.paid_at::date = d::date AND o.status IN ('paid','shipped','delivered')
        GROUP BY d ORDER BY d`,
    ),
    db.query<{ name: string; units: string; revenue: string }>(
      `SELECT oi.product_name AS name, sum(oi.quantity)::text AS units, sum(oi.quantity * oi.unit_price_cents)::text AS revenue
         FROM order_items oi JOIN orders o ON o.id = oi.order_id
        WHERE o.status IN ('paid','shipped','delivered')
        GROUP BY oi.product_name ORDER BY sum(oi.quantity) DESC LIMIT 5`,
    ),
    db.query<{ id: number; name: string; stock: number }>(
      "SELECT id, name, stock FROM products WHERE active AND stock <= 10 ORDER BY stock, name LIMIT 8",
    ),
    db.query<{ status: string; n: string }>("SELECT status, count(*)::text AS n FROM orders GROUP BY status"),
  ])
  const t = totals.rows[0]
  return {
    revenueCents: Number(t.revenue),
    paidOrders: Number(t.orders),
    customers: Number(t.customers),
    activeProducts: Number(t.products),
    averageOrderCents: Number(t.avg),
    daily: byDay.rows.map((r) => ({ day: r.day, revenueCents: Number(r.revenue), orders: Number(r.orders) })),
    topProducts: top.rows.map((r) => ({ name: r.name, units: Number(r.units), revenueCents: Number(r.revenue) })),
    lowStock: lowStock.rows,
    statusCounts: Object.fromEntries(statusCounts.rows.map((r) => [r.status, Number(r.n)])) as Record<string, number>,
  }
}

export interface ProductInput {
  name: string
  description: string
  priceCents: number
  stock: number
  imageUrl: string
  categoryId: number | null
  featured: boolean
  active: boolean
}

async function uniqueSlug(table: "products" | "categories", base: string, excludeId?: number) {
  const db = await getDb()
  let slug = slugify(base)
  for (let i = 2; ; i++) {
    const { rows } = await db.query(`SELECT 1 FROM ${table} WHERE slug = $1 AND id <> $2`, [slug, excludeId ?? 0])
    if (!rows.length) return slug
    slug = `${slugify(base)}-${i}`
  }
}

export async function createProduct(p: ProductInput) {
  const db = await getDb()
  const slug = await uniqueSlug("products", p.name)
  const { rows } = await db.query<{ id: number }>(
    `INSERT INTO products (slug, name, description, price_cents, stock, image_url, category_id, featured, active)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`,
    [slug, p.name, p.description, p.priceCents, p.stock, p.imageUrl, p.categoryId, p.featured, p.active],
  )
  return { id: rows[0].id, slug }
}

export async function updateProduct(id: number, p: ProductInput) {
  const db = await getDb()
  const slug = await uniqueSlug("products", p.name, id)
  const { rowCount } = await db.query(
    `UPDATE products SET slug=$2, name=$3, description=$4, price_cents=$5, stock=$6, image_url=$7,
            category_id=$8, featured=$9, active=$10, updated_at=now() WHERE id=$1`,
    [id, slug, p.name, p.description, p.priceCents, p.stock, p.imageUrl, p.categoryId, p.featured, p.active],
  )
  return (rowCount ?? 0) > 0
}

/** Products that appear in orders are archived (hidden), never hard-deleted, so order history stays intact. */
export async function deleteProduct(id: number): Promise<"deleted" | "archived" | "missing"> {
  const db = await getDb()
  const used = await db.query("SELECT 1 FROM order_items WHERE product_id = $1 LIMIT 1", [id])
  if (used.rows.length) {
    const r = await db.query("UPDATE products SET active = false, updated_at = now() WHERE id = $1", [id])
    return (r.rowCount ?? 0) > 0 ? "archived" : "missing"
  }
  const r = await db.query("DELETE FROM products WHERE id = $1", [id])
  return (r.rowCount ?? 0) > 0 ? "deleted" : "missing"
}

export async function createCategory(c: { name: string; description: string; imageUrl: string }) {
  const db = await getDb()
  const slug = await uniqueSlug("categories", c.name)
  const { rows } = await db.query<{ id: number }>(
    "INSERT INTO categories (slug, name, description, image_url) VALUES ($1,$2,$3,$4) RETURNING id",
    [slug, c.name, c.description, c.imageUrl],
  )
  return { id: rows[0].id, slug }
}

export async function updateCategory(id: number, c: { name: string; description: string; imageUrl: string }) {
  const db = await getDb()
  const slug = await uniqueSlug("categories", c.name, id)
  const r = await db.query("UPDATE categories SET slug=$2, name=$3, description=$4, image_url=$5 WHERE id=$1", [id, slug, c.name, c.description, c.imageUrl])
  return (r.rowCount ?? 0) > 0
}

/** A category with products can't be deleted; move or delete its products first. */
export async function deleteCategory(id: number): Promise<"deleted" | "in-use" | "missing"> {
  const db = await getDb()
  const used = await db.query("SELECT 1 FROM products WHERE category_id = $1 LIMIT 1", [id])
  if (used.rows.length) return "in-use"
  const r = await db.query("DELETE FROM categories WHERE id = $1", [id])
  return (r.rowCount ?? 0) > 0 ? "deleted" : "missing"
}

export async function listCustomers(q?: string) {
  const db = await getDb()
  const params: unknown[] = []
  let where = "WHERE u.role = 'customer'"
  if (q?.trim()) {
    params.push(`%${q.trim()}%`)
    where += ` AND (u.email ILIKE $1 OR u.first_name || ' ' || u.last_name ILIKE $1)`
  }
  const { rows } = await db.query<{ id: number; email: string; name: string; created_at: Date; orders: string; spent: string }>(
    `SELECT u.id, u.email, u.first_name || ' ' || u.last_name AS name, u.created_at,
            count(o.id) FILTER (WHERE o.status IN ('paid','shipped','delivered'))::text AS orders,
            coalesce(sum(o.total_cents) FILTER (WHERE o.status IN ('paid','shipped','delivered')), 0)::text AS spent
       FROM users u LEFT JOIN orders o ON o.user_id = u.id ${where}
      GROUP BY u.id ORDER BY u.created_at DESC LIMIT 200`,
    params,
  )
  return rows.map((r) => ({ id: r.id, email: r.email, name: r.name, joinedAt: new Date(r.created_at).toISOString(), orders: Number(r.orders), spentCents: Number(r.spent) }))
}
