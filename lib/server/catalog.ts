import { getDb } from "./db"

export interface Product {
  id: number
  slug: string
  name: string
  description: string
  priceCents: number
  stock: number
  imageUrl: string
  categoryId: number | null
  categorySlug: string | null
  categoryName: string | null
  featured: boolean
  active: boolean
}

export interface Category {
  id: number
  slug: string
  name: string
  description: string
  imageUrl: string
  productCount: number
}

type ProductRow = {
  id: number
  slug: string
  name: string
  description: string
  price_cents: number
  stock: number
  image_url: string
  category_id: number | null
  category_slug: string | null
  category_name: string | null
  featured: boolean
  active: boolean
}

export const toProduct = (r: ProductRow): Product => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  description: r.description,
  priceCents: r.price_cents,
  stock: r.stock,
  imageUrl: r.image_url,
  categoryId: r.category_id,
  categorySlug: r.category_slug,
  categoryName: r.category_name,
  featured: r.featured,
  active: r.active,
})

const SELECT = `SELECT p.id, p.slug, p.name, p.description, p.price_cents, p.stock, p.image_url, p.category_id,
                       c.slug AS category_slug, c.name AS category_name, p.featured, p.active
                  FROM products p LEFT JOIN categories c ON c.id = p.category_id`

export const SORTS = {
  featured: "p.featured DESC, p.name ASC",
  newest: "p.created_at DESC, p.id DESC",
  "price-asc": "p.price_cents ASC, p.id ASC",
  "price-desc": "p.price_cents DESC, p.id ASC",
  name: "p.name ASC",
} as const
export type Sort = keyof typeof SORTS

export interface ProductQuery {
  q?: string
  category?: string
  minPriceCents?: number
  maxPriceCents?: number
  inStock?: boolean
  sort?: Sort
  page?: number
  pageSize?: number
  includeInactive?: boolean
}

/** Search, filter, sort and paginate products in SQL (never in the browser). Every value is a bound parameter. */
export async function listProducts(query: ProductQuery = {}) {
  const where: string[] = []
  const params: unknown[] = []
  const add = (clause: string, value: unknown) => {
    params.push(value)
    where.push(clause.replace("?", `$${params.length}`))
  }
  if (!query.includeInactive) where.push("p.active")
  if (query.q?.trim()) {
    // Escape LIKE wildcards in user input so "100%" searches literally.
    const term = "%" + query.q.trim().replace(/[\\%_]/g, (m) => "\\" + m) + "%"
    params.push(term)
    where.push(`(p.name ILIKE $${params.length} OR p.description ILIKE $${params.length} OR c.name ILIKE $${params.length})`)
  }
  if (query.category) add("c.slug = ?", query.category)
  if (query.minPriceCents != null) add("p.price_cents >= ?", query.minPriceCents)
  if (query.maxPriceCents != null) add("p.price_cents <= ?", query.maxPriceCents)
  if (query.inStock) where.push("p.stock > 0")

  const whereSql = where.length ? "WHERE " + where.join(" AND ") : ""
  const pageSize = Math.min(Math.max(query.pageSize ?? 12, 1), 60)
  const page = Math.max(query.page ?? 1, 1)
  const order = SORTS[query.sort ?? "featured"] ?? SORTS.featured

  const db = await getDb()
  const [items, count] = await Promise.all([
    db.query<ProductRow>(`${SELECT} ${whereSql} ORDER BY ${order} LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}`, params),
    db.query<{ n: string }>(`SELECT count(*)::text AS n FROM products p LEFT JOIN categories c ON c.id = p.category_id ${whereSql}`, params),
  ])
  const total = Number(count.rows[0].n)
  return { items: items.rows.map(toProduct), total, page, pageSize, pageCount: Math.max(1, Math.ceil(total / pageSize)) }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = await getDb()
  const { rows } = await db.query<ProductRow>(`${SELECT} WHERE p.slug = $1 AND p.active`, [slug])
  return rows[0] ? toProduct(rows[0]) : null
}

export async function getProductById(id: number): Promise<Product | null> {
  const db = await getDb()
  const { rows } = await db.query<ProductRow>(`${SELECT} WHERE p.id = $1`, [id])
  return rows[0] ? toProduct(rows[0]) : null
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  if (!ids.length) return []
  const db = await getDb()
  const { rows } = await db.query<ProductRow>(`${SELECT} WHERE p.id = ANY($1::int[])`, [ids])
  return rows.map(toProduct)
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const db = await getDb()
  const { rows } = await db.query<ProductRow>(`${SELECT} WHERE p.active AND p.featured ORDER BY p.name LIMIT $1`, [limit])
  return rows.map(toProduct)
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const db = await getDb()
  const { rows } = await db.query<ProductRow>(
    `${SELECT} WHERE p.active AND p.id <> $1 AND p.category_id IS NOT DISTINCT FROM $2 ORDER BY p.featured DESC, p.name LIMIT $3`,
    [product.id, product.categoryId, limit],
  )
  return rows.map(toProduct)
}

export async function getCategories(): Promise<Category[]> {
  const db = await getDb()
  const { rows } = await db.query<{ id: number; slug: string; name: string; description: string; image_url: string; n: string }>(
    `SELECT c.id, c.slug, c.name, c.description, c.image_url, count(p.id) FILTER (WHERE p.active)::text AS n
       FROM categories c LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id ORDER BY c.name`,
  )
  return rows.map((r) => ({ id: r.id, slug: r.slug, name: r.name, description: r.description, imageUrl: r.image_url, productCount: Number(r.n) }))
}
