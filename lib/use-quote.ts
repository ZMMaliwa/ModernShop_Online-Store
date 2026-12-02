"use client"

import { useEffect, useState } from "react"
import type { CartLine } from "@/components/shop/cart-provider"

export interface Quote {
  lines: { productId: number; slug: string; name: string; imageUrl: string; unitPriceCents: number; quantity: number; lineTotalCents: number; stock: number; problem: string | null }[]
  subtotalCents: number
  shippingCents: number
  totalCents: number
  ok: boolean
}

/** Ask the server to price the cart from the database whenever it changes. */
export function useQuote(lines: CartLine[], ready: boolean) {
  const [quote, setQuote] = useState<Quote | null>(null)
  const [error, setError] = useState<string | null>(null)
  const key = JSON.stringify(lines.map((l) => [l.productId, l.quantity]))

  useEffect(() => {
    if (!ready) return
    if (!lines.length) {
      setQuote({ lines: [], subtotalCents: 0, shippingCents: 0, totalCents: 0, ok: false })
      return
    }
    const ctrl = new AbortController()
    const t = setTimeout(async () => {
      try {
        const res = await fetch("/api/cart/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })) }),
          signal: ctrl.signal,
        })
        if (!res.ok) throw new Error((await res.json()).error)
        setQuote(await res.json())
        setError(null)
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError("Couldn't refresh prices. Check your connection.")
      }
    }, 150)
    return () => {
      clearTimeout(t)
      ctrl.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ready])

  return { quote, error }
}
