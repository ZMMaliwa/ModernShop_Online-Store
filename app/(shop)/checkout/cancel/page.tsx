import type { Metadata } from "next"
import Link from "next/link"
import { CircleSlash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PayAgainButton } from "@/components/shop/pay-again"
import { PENDING_ORDER_MINUTES } from "@/lib/server/orders"

export const metadata: Metadata = { title: "Payment cancelled" }

export default async function CancelPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const ref = (await searchParams).order
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <CircleSlash className="mx-auto mb-4 size-12 text-muted-foreground" />
      <h1 className="text-2xl font-semibold">Payment cancelled</h1>
      <p className="mt-3 text-muted-foreground">
        No money was taken. Your items stay reserved for {PENDING_ORDER_MINUTES} minutes in case you&apos;d like to try again.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {ref && <PayAgainButton reference={ref} />}
        <Button asChild variant="outline"><Link href="/cart">Back to cart</Link></Button>
      </div>
    </div>
  )
}
