import { describe, expect, it } from "vitest"
import { formatZAR, shippingFor, vatIncluded } from "../lib/money"
import { checkoutSchema, registerSchema, slugify } from "../lib/validation"
import { normaliseItems } from "../lib/server/orders"
import { phpUrlEncode } from "../lib/server/payfast"

describe("money", () => {
  it("formats rand and applies the delivery rule", () => {
    expect(formatZAR(129900)).toBe("R 1,299.00")
    expect(shippingFor(49_999)).toBe(6500)
    expect(shippingFor(50_000)).toBe(0)
    expect(vatIncluded(11500)).toBe(1500)
  })
})

describe("validation", () => {
  it("rejects weak passwords and bad SA addresses", () => {
    expect(registerSchema.safeParse({ firstName: "A", lastName: "B", email: "a@b.co", password: "password" }).success).toBe(false)
    const ok = { items: [{ productId: 1, quantity: 1 }], shipping: { name: "A B", phone: "+27821234567", line1: "1 Main Road", city: "Durban", postal: "4001", province: "KwaZulu-Natal" } }
    expect(checkoutSchema.safeParse(ok).success).toBe(true)
    expect(checkoutSchema.safeParse({ ...ok, shipping: { ...ok.shipping, postal: "40011" } }).success).toBe(false)
    expect(checkoutSchema.safeParse({ ...ok, items: [{ productId: 1, quantity: 999 }] }).success).toBe(false)
  })
  it("merges duplicate cart lines and slugifies names", () => {
    expect(normaliseItems([{ productId: 1, quantity: 15 }, { productId: 1, quantity: 15 }])).toEqual([{ productId: 1, quantity: 20 }])
    expect(slugify("Beauty & Health!")).toBe("beauty-and-health")
    expect(phpUrlEncode("a b*")).toBe("a+b%2A")
  })
})
