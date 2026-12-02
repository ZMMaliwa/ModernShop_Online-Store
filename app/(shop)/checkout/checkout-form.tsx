"use client"

import Link from "next/link"
import { useState } from "react"
import { Loader2, Lock, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Field } from "@/components/form-field"
import { EmptyState } from "@/components/empty-state"
import { useCart } from "@/components/shop/cart-provider"
import { OrderTotals } from "@/components/shop/order-summary"
import { formatZAR } from "@/lib/money"
import { useQuote } from "@/lib/use-quote"
import { submitPayment } from "@/lib/payfast-redirect"
import { PROVINCES } from "@/lib/provinces"
import { cn } from "@/lib/utils"

export function CheckoutForm({ defaultName }: { defaultName: string }) {
  const { lines, ready } = useCart()
  const { quote } = useQuote(lines, ready)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!ready) return <Skeleton className="h-96 rounded-xl" />
  if (!lines.length)
    return (
      <EmptyState icon={ShoppingBag} title="Nothing to check out" action={<Button asChild><Link href="/products">Browse products</Link></Button>}>
        Your cart is empty.
      </EmptyState>
    )

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setFormError(null)
    setErrors({})
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
          shipping: { name: f.name, phone: f.phone.replace(/\s/g, ""), line1: f.line1, city: f.city, postal: f.postal, province: f.province },
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const fields: Record<string, string> = {}
        for (const [k, v] of Object.entries((data.fields ?? {}) as Record<string, string>)) fields[k.replace(/^shipping\./, "")] = v
        setErrors(fields)
        setFormError(data.error ?? "Checkout failed.")
        setSubmitting(false)
        return
      }
      sessionStorage.setItem("modernshop.lastOrder", data.reference)
      submitPayment(data.payment)
    } catch {
      setFormError("Network error. Check your connection and try again.")
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-6" aria-labelledby="ship-h">
        <h2 id="ship-h" className="text-lg font-semibold">Delivery details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" autoComplete="name" defaultValue={defaultName} error={errors.name} required />
          <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" placeholder="082 123 4567" error={errors.phone} required />
          <Field label="Street address" name="line1" autoComplete="street-address" placeholder="12 Long Street, Apt 4" className="sm:col-span-2" error={errors.line1} required />
          <Field label="City / town" name="city" autoComplete="address-level2" error={errors.city} required />
          <Field label="Postal code" name="postal" inputMode="numeric" autoComplete="postal-code" maxLength={4} error={errors.postal} required />
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="f-province">Province</Label>
            <select
              id="f-province"
              name="province"
              defaultValue=""
              required
              aria-invalid={!!errors.province}
              className={cn("h-10 w-full rounded-md border border-input bg-background px-3 text-sm", errors.province && "border-destructive")}
            >
              <option value="" disabled>Choose a province</option>
              {PROVINCES.map((p) => <option key={p}>{p}</option>)}
            </select>
            {errors.province && <p className="text-xs font-medium text-destructive">{errors.province}</p>}
          </div>
        </div>
      </section>

      <aside className="h-fit space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24" aria-label="Order summary">
        <h2 className="font-semibold">Your order</h2>
        <ul className="space-y-2 text-sm">
          {(quote?.lines ?? []).map((l) => (
            <li key={l.productId} className="flex justify-between gap-3">
              <span className="text-muted-foreground"><span className="tabular">{l.quantity} ×</span> {l.name}</span>
              <span className="tabular shrink-0">{formatZAR(l.lineTotalCents)}</span>
            </li>
          ))}
        </ul>
        {quote ? <OrderTotals {...quote} /> : <Skeleton className="h-28" />}
        {formError && <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{formError}</p>}
        {quote && !quote.ok && <p className="text-sm text-destructive">Some items need attention. <Link className="underline" href="/cart">Review your cart</Link>.</p>}
        <Button type="submit" size="lg" className="w-full" disabled={submitting || !quote?.ok}>
          {submitting ? <Loader2 className="animate-spin" /> : <Lock />} {submitting ? "Redirecting to PayFast…" : "Pay with PayFast"}
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Demo store: this uses PayFast&apos;s <strong>sandbox</strong>, so no real money is charged. Your items are held for 30 minutes while you pay.
        </p>
      </aside>
    </form>
  )
}
