import { PGlite } from "@electric-sql/pglite"
import { beforeAll, describe, expect, it } from "vitest"
import { fromPglite, setDb, getDb } from "../lib/server/db"
import { migrate } from "../lib/server/migrate"
import { seedIfEmpty, DEMO_CUSTOMER } from "../lib/server/seed"
import { authenticate, registerUser, createSession, userFromToken } from "../lib/server/auth"
import { listProducts, getProductBySlug } from "../lib/server/catalog"
import { quoteCart, createOrder, markOrderPaid, updateOrderStatus, expireStaleOrders, CheckoutError, getOrder } from "../lib/server/orders"
import { buildPaymentForm, verifyItn, signature, SANDBOX } from "../lib/server/payfast"
import { getDashboardStats, deleteProduct } from "../lib/server/admin"

const ship = { name: "Thandi Mokoena", phone: "0821234567", line1: "12 Long Street", city: "Cape Town", postal: "8001", province: "Western Cape" }

beforeAll(async () => {
  const db = fromPglite(new PGlite())
  await migrate(db)
  await seedIfEmpty(db)
  setDb(db)
}, 60_000)

describe("auth", () => {
  it("logs in the demo customer and rejects a wrong password", async () => {
    expect((await authenticate(DEMO_CUSTOMER.email, DEMO_CUSTOMER.password)).email).toBe(DEMO_CUSTOMER.email)
    await expect(authenticate(DEMO_CUSTOMER.email, "nope")).rejects.toThrow()
  })
  it("registers, refuses duplicates, and sessions resolve to the user", async () => {
    const u = await registerUser({ firstName: "Sipho", lastName: "N", email: "sipho@example.com", password: "Passw0rd!" })
    await expect(registerUser({ firstName: "x", lastName: "y", email: "sipho@example.com", password: "Passw0rd!" })).rejects.toThrow()
    const { token } = await createSession(u.id)
    expect((await userFromToken(token))?.id).toBe(u.id)
    expect(await userFromToken("bogus")).toBeNull()
  })
})

describe("catalogue", () => {
  it("searches, filters and paginates in SQL", async () => {
    const all = await listProducts({ pageSize: 12 })
    expect(all.total).toBe(36)
    expect(all.items).toHaveLength(12)
    const cheap = await listProducts({ maxPriceCents: 500_00, sort: "price-asc" })
    expect(cheap.items.every((p) => p.priceCents <= 500_00)).toBe(true)
    expect(await listProducts({ q: "100%_" })).toMatchObject({ total: 0 })
  })
})

describe("checkout", () => {
  it("prices carts from the database and never oversells", async () => {
    const user = await authenticate(DEMO_CUSTOMER.email, DEMO_CUSTOMER.password)
    const { items } = await listProducts({ pageSize: 1 })
    const p = items[0]
    const db = await getDb()
    await db.query("UPDATE products SET stock = 2 WHERE id = $1", [p.id])

    const q = await quoteCart([{ productId: p.id, quantity: 3 }])
    expect(q.ok).toBe(false)

    // Two shoppers race for the last 2 units with 2 each: exactly one wins.
    const results = await Promise.allSettled([
      createOrder(user, [{ productId: p.id, quantity: 2 }], ship),
      createOrder(user, [{ productId: p.id, quantity: 2 }], ship),
    ])
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1)
    expect((results.find((r) => r.status === "rejected") as PromiseRejectedResult).reason).toBeInstanceOf(CheckoutError)
    expect((await getProductBySlug(p.slug))!.stock).toBe(0)

    const order = (results.find((r) => r.status === "fulfilled") as PromiseFulfilledResult<{ reference: string; totalCents: number; id: number }>).value
    await expect(markOrderPaid(order.reference, "PF1", order.totalCents + 500)).rejects.toThrow(/mismatch/)
    expect((await markOrderPaid(order.reference, "PF1", order.totalCents)).changed).toBe(true)
    expect((await markOrderPaid(order.reference, "PF1", order.totalCents)).changed).toBe(false) // idempotent
    await expect(updateOrderStatus(order.id, "delivered")).rejects.toThrow()
    await updateOrderStatus(order.id, "shipped")
    const detail = await getOrder(order.reference, user)
    expect(detail?.events.map((e) => e.status)).toEqual(["pending", "paid", "shipped"])

    // Another customer can't see it.
    const other = await authenticate("sipho@example.com", "Passw0rd!")
    expect(await getOrder(order.reference, other)).toBeNull()
    expect(await deleteProduct(p.id)).toBe("archived")
  })

  it("releases stock from unpaid orders after the timeout", async () => {
    const user = await authenticate(DEMO_CUSTOMER.email, DEMO_CUSTOMER.password)
    const p = (await listProducts({ inStock: true, pageSize: 1 })).items[0]
    const before = p.stock
    const o = await createOrder(user, [{ productId: p.id, quantity: 1 }], ship)
    expect((await getProductBySlug(p.slug))!.stock).toBe(before - 1)
    const db = await getDb()
    await db.query("UPDATE orders SET created_at = now() - interval '2 hours' WHERE id = $1", [o.id])
    expect(await expireStaleOrders()).toBeGreaterThanOrEqual(1)
    expect((await getProductBySlug(p.slug))!.stock).toBe(before)
  })

  it("dashboard stats count only paid revenue", async () => {
    const s = await getDashboardStats()
    expect(s.paidOrders).toBe(1)
    expect(s.daily).toHaveLength(30)
  })
})

describe("payfast", () => {
  it("signs the form and verifies a genuine ITN, rejecting tampering", async () => {
    const form = buildPaymentForm({ reference: "MS-1", totalCents: 12345, itemName: "Order MS-1", firstName: "A", lastName: "B", email: "a@b.co" }, "https://shop.test")
    expect(form.fields.find(([k]) => k === "amount")?.[1]).toBe("123.45")
    const fields: [string, string][] = [["m_payment_id", "MS-1"], ["pf_payment_id", "999"], ["payment_status", "COMPLETE"], ["item_name", "Order MS-1"], ["amount_gross", "123.45"], ["merchant_id", SANDBOX.merchantId]]
    const body = new URLSearchParams([...fields, ["signature", signature(fields, SANDBOX.passphrase, { skipEmpty: false })]]).toString()
    const ok = await verifyItn(body, async () => true)
    expect(ok).toMatchObject({ valid: true, reference: "MS-1", amountCents: 12345 })
    expect((await verifyItn(body.replace("123.45", "1.00"), async () => true)).valid).toBe(false)
    expect((await verifyItn(body, async () => false)).valid).toBe(false)
  })
})
