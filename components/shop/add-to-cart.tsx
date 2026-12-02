"use client"

import { useState } from "react"
import { Check, Minus, Plus, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "./cart-provider"
import type { Product } from "@/lib/server/catalog"
import { MAX_QTY_PER_ITEM } from "@/lib/money"
import Link from "next/link"

type P = Pick<Product, "id" | "slug" | "name" | "priceCents" | "imageUrl" | "stock">
const toLine = (p: P) => ({ productId: p.id, slug: p.slug, name: p.name, priceCents: p.priceCents, imageUrl: p.imageUrl })

export function QuickAdd({ product }: { product: P }) {
  const { add } = useCart()
  const { toast } = useToast()
  const [added, setAdded] = useState(false)
  if (product.stock === 0) return <Button variant="secondary" size="sm" className="w-full" disabled>Sold out</Button>
  return (
    <Button
      size="sm"
      variant="outline"
      className="w-full"
      onClick={() => {
        add(toLine(product))
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
        toast({ title: "Added to cart", description: product.name })
      }}
    >
      {added ? <Check /> : <ShoppingBag />} {added ? "Added" : "Add to cart"}
    </Button>
  )
}

export function AddToCartPanel({ product }: { product: P }) {
  const { add, lines } = useCart()
  const { toast } = useToast()
  const inCart = lines.find((l) => l.productId === product.id)?.quantity ?? 0
  const max = Math.max(0, Math.min(product.stock, MAX_QTY_PER_ITEM) - inCart)
  const [qty, setQty] = useState(1)

  if (product.stock === 0) return <Button size="lg" className="w-full sm:w-auto" disabled>Out of stock</Button>

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-11 items-center rounded-md border" role="group" aria-label="Quantity">
          <Button variant="ghost" size="icon" className="h-11 rounded-r-none" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)}>
            <Minus />
          </Button>
          <span className="tabular w-10 text-center text-sm font-medium" aria-live="polite">{qty}</span>
          <Button variant="ghost" size="icon" className="h-11 rounded-l-none" aria-label="Increase quantity" disabled={qty >= max} onClick={() => setQty((q) => q + 1)}>
            <Plus />
          </Button>
        </div>
        <Button
          size="lg"
          className="flex-1 sm:flex-none"
          disabled={max === 0}
          onClick={() => {
            add(toLine(product), qty)
            toast({ title: "Added to cart", description: `${qty} × ${product.name}` })
            setQty(1)
          }}
        >
          <ShoppingBag /> Add to cart
        </Button>
      </div>
      {inCart > 0 && (
        <p className="text-sm text-muted-foreground">
          {inCart} in your cart · <Link href="/cart" className="font-medium text-primary underline-offset-4 hover:underline">View cart</Link>
        </p>
      )}
    </div>
  )
}
