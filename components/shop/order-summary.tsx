import { formatZAR, FREE_SHIPPING_FROM_CENTS, vatIncluded } from "@/lib/money"

export function OrderTotals({ subtotalCents, shippingCents, totalCents, showFreeHint = false }: { subtotalCents: number; shippingCents: number; totalCents: number; showFreeHint?: boolean }) {
  const toFree = FREE_SHIPPING_FROM_CENTS - subtotalCents
  return (
    <dl className="tabular space-y-2 text-sm">
      <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatZAR(subtotalCents)}</dd></div>
      <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{shippingCents === 0 ? "Free" : formatZAR(shippingCents)}</dd></div>
      {showFreeHint && shippingCents > 0 && toFree > 0 && (
        <p className="rounded-md bg-accent px-3 py-2 text-xs text-accent-foreground">Add {formatZAR(toFree)} more for free delivery.</p>
      )}
      <div className="flex justify-between border-t pt-3 text-base font-semibold"><dt>Total</dt><dd>{formatZAR(totalCents)}</dd></div>
      <p className="text-xs text-muted-foreground">Includes {formatZAR(vatIncluded(totalCents))} VAT</p>
    </dl>
  )
}
