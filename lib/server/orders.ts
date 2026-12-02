import { randomBytes } from "node:crypto"
import { MAX_QTY_PER_ITEM, shippingFor } from "../money"
import type { OrderStatus } from "../validation"
import type { User } from "./auth"
import { getProductsByIds } from "./catalog"
import { getDb, type Queryable } from "./db"

export class CheckoutError extends Error {
  constructor(message: string, public status = 409, public details?: unknown) {
    super(message)
  }
}

/** Unpaid orders hold stock for this long before they're cancelled and the stock is released. */
export const PENDING_ORDER_MINUTES = 30

export interface CartItem {
  productId: number
  quantity: number
}

export interface QuoteLine {
  productId: number
  slug: string
  name: string
  imageUrl: string
  unitPriceCents: number
  quantity: number
  lineTotalCents: number
  stock: number
  problem: string | null
}

/** Merge duplicate lines and clamp quantities, so clients can't send odd carts. */
export function normaliseItems(items: CartItem[]): CartItem[] {
  const merged = new Map<number, number>()
  for (const i of items) merged.set(i.productId, Math.min((merged.get(i.productId) ?? 0) + i.quantity, MAX_QTY_PER_ITEM))
  return [...merged].map(([productId, quantity]) => ({ productId, quantity }))
}

/**
 * Price a cart from the database. The browser only sends product ids and quantities;
 * prices always come from here, so a tampered cart can't change what anyone pays.
 */
export async function quoteCart(items: CartItem[]) {
  const wanted = normaliseItems(items)
  const products = new Map((await getProductsByIds(wanted.map((i) => i.productId))).map((p) => [p.id, p]))
  const lines: QuoteLine[] = []
  for (const { productId, quantity } of wanted) {
    const p = products.get(productId)
    if (!p || !p.active) {
      lines.push({ productId, slug: "", name: "Unavailable product", imageUrl: "", unitPriceCents: 0, quantity, lineTotalCents: 0, stock: 0, problem: "This product is no longer available." })
      continue
    }
    const problem = p.stock === 0 ? "Out of stock." : quantity > p.stock ? `Only ${p.stock} left in stock.` : null
    lines.push({ productId, slug: p.slug, name: p.name, imageUrl: p.imageUrl, unitPriceCents: p.priceCents, quantity, lineTotalCents: p.priceCents * quantity, stock: p.stock, problem })
  }
  const subtotalCents = lines.filter((l) => !l.problem).reduce((n, l) => n + l.lineTotalCents, 0)
  const shippingCents = shippingFor(subtotalCents)
  return { lines, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents, ok: lines.length > 0 && lines.every((l) => !l.problem) }
}

export interface ShippingAddress {
  name: string
  phone: string
  line1: string
  city: string
  postal: string
  province: string
}

function newReference(): string {
  // e.g. MS-M4K2X9-7F3A: time-ordered and hard to guess.
  return `MS-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`
}

async function addEvent(q: Queryable, orderId: number, status: string, note = "") {
  await q.query("INSERT INTO order_events (order_id, status, note) VALUES ($1, $2, $3)", [orderId, status, note])
}

/**
 * Create a pending order and reserve its stock, all in one transaction.
 *
 * Each line runs `UPDATE products SET stock = stock - qty WHERE id = ? AND stock >= qty`.
 * The row lock and the condition mean two shoppers can never both buy the last item:
 * the second update matches no row, and the whole order rolls back.
 */
export async function createOrder(user: User, items: CartItem[], shipping: ShippingAddress) {
  await expireStaleOrders()
  const lines = normaliseItems(items)
  const db = await getDb()
  return db.tx(async (q) => {
    const reserved: { productId: number; name: string; unitPriceCents: number; quantity: number }[] = []
    const shortages: string[] = []
    for (const { productId, quantity } of lines) {
      const { rows } = await q.query<{ name: string; price_cents: number }>(
        `UPDATE products SET stock = stock - $2, updated_at = now()
          WHERE id = $1 AND active AND stock >= $2
          RETURNING name, price_cents`,
        [productId, quantity],
      )
      if (rows[0]) reserved.push({ productId, name: rows[0].name, unitPriceCents: rows[0].price_cents, quantity })
      else shortages.push(String(productId))
    }
    if (shortages.length) {
      // Throwing rolls back every stock change made above.
      const names = await q.query<{ name: string }>("SELECT name FROM products WHERE id = ANY($1::int[])", [shortages.map(Number)])
      throw new CheckoutError(
        `Not enough stock for: ${names.rows.map((r) => r.name).join(", ") || "an item in your cart"}. Please update your cart.`,
        409,
        { productIds: shortages.map(Number) },
      )
    }
    const subtotal = reserved.reduce((n, l) => n + l.unitPriceCents * l.quantity, 0)
    const shippingCents = shippingFor(subtotal)
    const { rows } = await q.query<{ id: number; reference: string }>(
      `INSERT INTO orders (reference, user_id, subtotal_cents, shipping_cents, total_cents,
                           shipping_name, shipping_phone, shipping_line1, shipping_city, shipping_postal, shipping_province)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING id, reference`,
      [newReference(), user.id, subtotal, shippingCents, subtotal + shippingCents,
       shipping.name, shipping.phone, shipping.line1, shipping.city, shipping.postal, shipping.province],
    )
    const order = rows[0]
    for (const l of reserved) {
      await q.query(
        "INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, quantity) VALUES ($1, $2, $3, $4, $5)",
        [order.id, l.productId, l.name, l.unitPriceCents, l.quantity],
      )
    }
    await addEvent(q, order.id, "pending", "Order placed. Waiting for payment.")
    return { id: order.id, reference: order.reference, totalCents: subtotal + shippingCents }
  })
}

async function restock(q: Queryable, orderId: number) {
  await q.query(
    `UPDATE products p SET stock = p.stock + oi.quantity, updated_at = now()
       FROM order_items oi WHERE oi.order_id = $1 AND oi.product_id = p.id`,
    [orderId],
  )
}

/** Mark a pending order as paid. Idempotent: PayFast may send the same notification more than once. */
export async function markOrderPaid(reference: string, paymentRef: string, amountCents: number) {
  const db = await getDb()
  return db.tx(async (q) => {
    const { rows } = await q.query<{ id: number; status: OrderStatus; total_cents: number }>(
      "SELECT id, status, total_cents FROM orders WHERE reference = $1 FOR UPDATE",
      [reference],
    )
    const order = rows[0]
    if (!order) throw new CheckoutError("Unknown order.", 404)
    if (order.status !== "pending") return { changed: false, status: order.status }
    if (Math.abs(order.total_cents - amountCents) > 1) {
      throw new CheckoutError(`Amount mismatch: expected ${order.total_cents} cents, got ${amountCents}.`, 400)
    }
    await q.query("UPDATE orders SET status = 'paid', payment_ref = $2, paid_at = now(), updated_at = now() WHERE id = $1", [order.id, paymentRef])
    await addEvent(q, order.id, "paid", `Payment received (PayFast ${paymentRef}).`)
    return { changed: true, status: "paid" as const }
  })
}

/** Cancel an order and put its items back in stock (only once, and never after shipping). */
export async function cancelOrder(orderId: number, note: string) {
  const db = await getDb()
  return db.tx(async (q) => cancelInTx(q, orderId, note))
}

async function cancelInTx(q: Queryable, orderId: number, note: string) {
  const { rows } = await q.query<{ status: OrderStatus }>("SELECT status FROM orders WHERE id = $1 FOR UPDATE", [orderId])
  const status = rows[0]?.status
  if (status !== "pending" && status !== "paid") return false
  await restock(q, orderId)
  await q.query("UPDATE orders SET status = 'cancelled', updated_at = now() WHERE id = $1", [orderId])
  await addEvent(q, orderId, "cancelled", note)
  return true
}

/** Release stock held by unpaid orders older than PENDING_ORDER_MINUTES. Called before checkout and on admin pages. */
export async function expireStaleOrders(minutes = PENDING_ORDER_MINUTES): Promise<number> {
  const db = await getDb()
  const { rows } = await db.query<{ id: number }>(
    `SELECT id FROM orders WHERE status = 'pending' AND created_at < now() - ($1 || ' minutes')::interval`,
    [String(minutes)],
  )
  for (const r of rows) await cancelOrder(r.id, `Payment not received within ${minutes} minutes; stock released.`)
  return rows.length
}

/** Which status changes an admin may make. Cancelling restocks; "pending → paid" only happens through PayFast. */
export const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["cancelled"],
  paid: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
}

export async function updateOrderStatus(orderId: number, next: OrderStatus, note = "") {
  const db = await getDb()
  return db.tx(async (q) => {
    const { rows } = await q.query<{ status: OrderStatus }>("SELECT status FROM orders WHERE id = $1 FOR UPDATE", [orderId])
    const current = rows[0]?.status
    if (!current) throw new CheckoutError("Order not found.", 404)
    if (!TRANSITIONS[current].includes(next)) throw new CheckoutError(`An order can't go from ${current} to ${next}.`, 400)
    if (next === "cancelled") {
      await cancelInTx(q, orderId, note || "Cancelled by the store.")
    } else {
      await q.query("UPDATE orders SET status = $2, updated_at = now() WHERE id = $1", [orderId, next])
      await addEvent(q, orderId, next, note || (next === "shipped" ? "Handed to the courier." : "Delivered."))
    }
    return { from: current, to: next }
  })
}

export interface OrderSummary {
  id: number
  reference: string
  status: OrderStatus
  totalCents: number
  itemCount: number
  createdAt: string
  customerName?: string
  customerEmail?: string
}

export interface OrderDetail extends OrderSummary {
  userId: number
  subtotalCents: number
  shippingCents: number
  shipping: ShippingAddress
  paymentRef: string | null
  paidAt: string | null
  items: { productId: number | null; productName: string; unitPriceCents: number; quantity: number; slug: string | null; imageUrl: string | null }[]
  events: { status: string; note: string; createdAt: string }[]
}

type SummaryRow = { id: number; reference: string; status: OrderStatus; total_cents: number; item_count: string; created_at: Date; customer_name?: string; email?: string }
const toSummary = (r: SummaryRow): OrderSummary => ({
  id: r.id,
  reference: r.reference,
  status: r.status,
  totalCents: r.total_cents,
  itemCount: Number(r.item_count),
  createdAt: new Date(r.created_at).toISOString(),
  ...(r.customer_name ? { customerName: r.customer_name, customerEmail: r.email } : {}),
})

const SUMMARY = `SELECT o.id, o.reference, o.status, o.total_cents, o.created_at,
                        (SELECT coalesce(sum(quantity), 0)::text FROM order_items WHERE order_id = o.id) AS item_count`

export async function listOrdersForUser(userId: number): Promise<OrderSummary[]> {
  const db = await getDb()
  const { rows } = await db.query<SummaryRow>(`${SUMMARY} FROM orders o WHERE o.user_id = $1 ORDER BY o.created_at DESC`, [userId])
  return rows.map(toSummary)
}

export async function listOrders(opts: { status?: OrderStatus; q?: string; page?: number; pageSize?: number } = {}) {
  const where: string[] = []
  const params: unknown[] = []
  if (opts.status) {
    params.push(opts.status)
    where.push(`o.status = $${params.length}`)
  }
  if (opts.q?.trim()) {
    params.push(`%${opts.q.trim()}%`)
    where.push(`(o.reference ILIKE $${params.length} OR u.email ILIKE $${params.length} OR o.shipping_name ILIKE $${params.length})`)
  }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : ""
  const pageSize = opts.pageSize ?? 20
  const page = Math.max(opts.page ?? 1, 1)
  const db = await getDb()
  const [items, count] = await Promise.all([
    db.query<SummaryRow>(
      `${SUMMARY}, u.first_name || ' ' || u.last_name AS customer_name, u.email
         FROM orders o JOIN users u ON u.id = o.user_id ${whereSql}
        ORDER BY o.created_at DESC LIMIT ${pageSize} OFFSET ${(page - 1) * pageSize}`,
      params,
    ),
    db.query<{ n: string }>(`SELECT count(*)::text AS n FROM orders o JOIN users u ON u.id = o.user_id ${whereSql}`, params),
  ])
  const total = Number(count.rows[0].n)
  return { items: items.rows.map(toSummary), total, page, pageCount: Math.max(1, Math.ceil(total / pageSize)) }
}

/** Fetch one order. Customers can only see their own; admins can see any. */
export async function getOrder(reference: string, viewer: User): Promise<OrderDetail | null> {
  const db = await getDb()
  const { rows } = await db.query<SummaryRow & {
    user_id: number; subtotal_cents: number; shipping_cents: number; payment_ref: string | null; paid_at: Date | null
    shipping_name: string; shipping_phone: string; shipping_line1: string; shipping_city: string; shipping_postal: string; shipping_province: string
  }>(
    `${SUMMARY}, o.user_id, o.subtotal_cents, o.shipping_cents, o.payment_ref, o.paid_at,
            o.shipping_name, o.shipping_phone, o.shipping_line1, o.shipping_city, o.shipping_postal, o.shipping_province,
            u.first_name || ' ' || u.last_name AS customer_name, u.email
       FROM orders o JOIN users u ON u.id = o.user_id WHERE o.reference = $1`,
    [reference],
  )
  const o = rows[0]
  if (!o || (viewer.role !== "admin" && o.user_id !== viewer.id)) return null
  const [items, events] = await Promise.all([
    db.query<{ product_id: number | null; product_name: string; unit_price_cents: number; quantity: number; slug: string | null; image_url: string | null }>(
      `SELECT oi.product_id, oi.product_name, oi.unit_price_cents, oi.quantity, p.slug, p.image_url
         FROM order_items oi LEFT JOIN products p ON p.id = oi.product_id WHERE oi.order_id = $1 ORDER BY oi.id`,
      [o.id],
    ),
    db.query<{ status: string; note: string; created_at: Date }>(
      "SELECT status, note, created_at FROM order_events WHERE order_id = $1 ORDER BY created_at, id",
      [o.id],
    ),
  ])
  return {
    ...toSummary(o),
    userId: o.user_id,
    subtotalCents: o.subtotal_cents,
    shippingCents: o.shipping_cents,
    paymentRef: o.payment_ref,
    paidAt: o.paid_at ? new Date(o.paid_at).toISOString() : null,
    shipping: { name: o.shipping_name, phone: o.shipping_phone, line1: o.shipping_line1, city: o.shipping_city, postal: o.shipping_postal, province: o.shipping_province },
    items: items.rows.map((i) => ({ productId: i.product_id, productName: i.product_name, unitPriceCents: i.unit_price_cents, quantity: i.quantity, slug: i.slug, imageUrl: i.image_url })),
    events: events.rows.map((e) => ({ status: e.status, note: e.note, createdAt: new Date(e.created_at).toISOString() })),
  }
}

export async function getOrderIdByReference(reference: string): Promise<number | null> {
  const db = await getDb()
  const { rows } = await db.query<{ id: number }>("SELECT id FROM orders WHERE reference = $1", [reference])
  return rows[0]?.id ?? null
}
