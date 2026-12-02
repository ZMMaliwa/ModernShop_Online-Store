"use client"

import Link from "next/link"
import { AlertTriangle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/empty-state"
import { useCart } from "@/components/shop/cart-provider"
import { ProductImage } from "@/components/shop/product-image"
import { OrderTotals } from "@/components/shop/order-summary"
import { formatZAR } from "@/lib/money"
import { useQuote } from "@/lib/use-quote"

export function CartView() {
  const { lines, ready, setQuantity, remove } = useCart()
  const { quote, error } = useQuote(lines, ready)

  if (!ready) return <Skeleton className="h-64 w-full rounded-xl" />
  if (!lines.length)
    return (
      <EmptyState icon={ShoppingBag} title="Your cart is empty" action={<Button asChild><Link href="/products">Start shopping</Link></Button>}>
        Items you add will appear here. Your cart is saved on this device.
      </EmptyState>
    )

  const byId = new Map(quote?.lines.map((l) => [l.productId, l]))

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y rounded-xl border bg-card">
        {lines.map((line) => {
          const q = byId.get(line.productId)
          const price = q?.unitPriceCents ?? line.priceCents
          return (
            <li key={line.productId} className="flex gap-4 p-4">
              <Link href={`/products/${line.slug}`} className="shrink-0">
                <ProductImage src={line.imageUrl} alt="" className="size-20 rounded-lg sm:size-24" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex justify-between gap-3">
                  <Link href={`/products/${line.slug}`} className="font-medium leading-snug hover:underline underline-offset-4">{q?.name ?? line.name}</Link>
                  <p className="tabular shrink-0 font-semibold">{formatZAR(price * line.quantity)}</p>
                </div>
                <p className="tabular text-sm text-muted-foreground">{formatZAR(price)} each</p>
                {q?.problem && (
                  <p className="flex items-center gap-1.5 text-sm text-destructive" role="alert"><AlertTriangle className="size-4" /> {q.problem}</p>
                )}
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex h-9 items-center rounded-md border" role="group" aria-label={`Quantity for ${line.name}`}>
                    <Button variant="ghost" size="icon" className="size-9 rounded-r-none" aria-label="Decrease quantity" onClick={() => setQuantity(line.productId, line.quantity - 1)}><Minus /></Button>
                    <span className="tabular w-9 text-center text-sm">{line.quantity}</span>
                    <Button variant="ghost" size="icon" className="size-9 rounded-l-none" aria-label="Increase quantity" disabled={q ? line.quantity >= Math.min(q.stock, 20) : false} onClick={() => setQuantity(line.productId, line.quantity + 1)}><Plus /></Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => remove(line.productId)}><Trash2 /> Remove</Button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <aside className="h-fit space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24" aria-label="Order summary">
        <h2 className="font-semibold">Order summary</h2>
        {quote ? <OrderTotals {...quote} showFreeHint /> : <Skeleton className="h-28" />}
        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
        {quote && !quote.ok && quote.lines.length > 0 && <p className="text-sm text-destructive">Fix the items marked above to continue.</p>}
        <Button asChild={!!quote?.ok} size="lg" className="w-full" disabled={!quote?.ok}>
          {quote?.ok ? <Link href="/checkout">Checkout</Link> : <span>Checkout</span>}
        </Button>
        <Button asChild variant="ghost" className="w-full"><Link href="/products">Continue shopping</Link></Button>
      </aside>
    </div>
  )
}
