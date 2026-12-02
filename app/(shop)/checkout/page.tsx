import type { Metadata } from "next"
import { requireUser } from "@/lib/server/session"
import { CheckoutForm } from "./checkout-form"

export const metadata: Metadata = { title: "Checkout" }
export const dynamic = "force-dynamic"

export default async function CheckoutPage() {
  const user = await requireUser("/checkout")
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 text-3xl font-semibold">Checkout</h1>
      <p className="mb-8 text-muted-foreground">Signed in as {user.email}. You&apos;ll pay securely on PayFast.</p>
      <CheckoutForm defaultName={`${user.firstName} ${user.lastName}`} />
    </div>
  )
}
