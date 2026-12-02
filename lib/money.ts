/** Prices are stored as integer cents. Format for display as South African rand, e.g. "R 1,299.00". */
export function formatZAR(cents: number): string {
  return "R " + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/** Free delivery from R500; otherwise a flat R65 courier fee. */
export const FREE_SHIPPING_FROM_CENTS = 500_00
export const SHIPPING_FEE_CENTS = 65_00
export const MAX_QTY_PER_ITEM = 20

export function shippingFor(subtotalCents: number): number {
  return subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_FEE_CENTS
}

/** Prices include 15% VAT; this is the VAT portion of a VAT-inclusive amount. */
export const vatIncluded = (totalCents: number) => Math.round(totalCents - totalCents / 1.15)
