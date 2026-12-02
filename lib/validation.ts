import { z } from "zod"
import { MAX_QTY_PER_ITEM } from "./money"

import { PROVINCES } from "./provinces"
export { PROVINCES }

const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(200)
const name = (label: string) => z.string().trim().min(1, `${label} is required.`).max(80)

export const registerSchema = z.object({
  firstName: name("First name"),
  lastName: name("Last name"),
  email,
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .max(200)
    .regex(/[A-Za-z]/, "Include at least one letter.")
    .regex(/[0-9]/, "Include at least one number."),
})

export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password.").max(200) })

export const cartItemsSchema = z
  .array(z.object({ productId: z.number().int().positive(), quantity: z.number().int().min(1).max(MAX_QTY_PER_ITEM) }))
  .min(1, "Your cart is empty.")
  .max(50)

export const shippingSchema = z.object({
  name: name("Full name"),
  phone: z.string().trim().regex(/^(\+27|0)[0-9]{9}$/, "Use a South African number, e.g. 0821234567."),
  line1: z.string().trim().min(5, "Enter your street address.").max(200),
  city: name("City"),
  postal: z.string().trim().regex(/^[0-9]{4}$/, "Postal codes have 4 digits."),
  province: z.enum(PROVINCES, { errorMap: () => ({ message: "Choose a province." }) }),
})

export const checkoutSchema = z.object({ items: cartItemsSchema, shipping: shippingSchema })

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(2000).default(""),
  priceCents: z.number().int().positive().max(100_000_000),
  stock: z.number().int().min(0).max(1_000_000),
  imageUrl: z.string().trim().max(500).refine((v) => v === "" || v.startsWith("/") || /^https:\/\//.test(v), "Use an https:// image URL.").default(""),
  categoryId: z.number().int().positive().nullable(),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
})

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(500).default(""),
  imageUrl: z.string().trim().max(500).default(""),
})

export const ORDER_STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]
export const orderStatusSchema = z.object({ status: z.enum(ORDER_STATUSES), note: z.string().trim().max(300).optional() })

/** Turn a zod error into { field: message } for forms. */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const issue of err.issues) {
    const key = issue.path.join(".") || "form"
    out[key] ??= issue.message
  }
  return out
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "item"
}
