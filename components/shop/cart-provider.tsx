"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { MAX_QTY_PER_ITEM } from "@/lib/money"

/**
 * The cart lives in the browser (localStorage) as product ids and quantities.
 * Name/price/image are kept only for instant display; the server re-prices
 * everything from the database at /api/cart/quote and again at checkout.
 */
export interface CartLine {
  productId: number
  slug: string
  name: string
  priceCents: number
  imageUrl: string
  quantity: number
}

interface CartContext {
  lines: CartLine[]
  count: number
  ready: boolean
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void
  setQuantity: (productId: number, quantity: number) => void
  remove: (productId: number) => void
  clear: () => void
}

const Ctx = createContext<CartContext | null>(null)
const KEY = "modernshop.cart.v2"

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]")
      if (Array.isArray(saved)) setLines(saved.filter((l) => Number.isInteger(l?.productId) && l.quantity > 0))
    } catch {}
    setReady(true)
    const sync = (e: StorageEvent) => {
      if (e.key === KEY) {
        try {
          setLines(JSON.parse(e.newValue ?? "[]"))
        } catch {}
      }
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {}
  }, [lines, ready])

  const add = useCallback<CartContext["add"]>((line, quantity = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.productId === line.productId)
      if (found) return prev.map((l) => (l === found ? { ...l, ...line, quantity: Math.min(l.quantity + quantity, MAX_QTY_PER_ITEM) } : l))
      return [...prev, { ...line, quantity: Math.min(quantity, MAX_QTY_PER_ITEM) }]
    })
  }, [])
  const setQuantity = useCallback((productId: number, quantity: number) => {
    setLines((prev) =>
      quantity <= 0 ? prev.filter((l) => l.productId !== productId) : prev.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(quantity, MAX_QTY_PER_ITEM) } : l)),
    )
  }, [])
  const remove = useCallback((productId: number) => setLines((prev) => prev.filter((l) => l.productId !== productId)), [])
  const clear = useCallback(() => setLines([]), [])

  const value = useMemo(
    () => ({ lines, ready, count: lines.reduce((n, l) => n + l.quantity, 0), add, setQuantity, remove, clear }),
    [lines, ready, add, setQuantity, remove, clear],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useCart must be used inside CartProvider")
  return ctx
}
