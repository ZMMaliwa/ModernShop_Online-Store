"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import { useCart, type CartItem } from "@/components/cart-provider"

interface AddToCartButtonProps {
  product: {
    id: string
    name: string
    price: number
    imageUrl?: string
    categoryId: string
    categoryName: string
    inventory: number
  }
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const incrementQuantity = () => {
    if (quantity < product.inventory) {
      setQuantity((prev) => prev + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl,
      categoryId: product.categoryId,
      categoryName: product.categoryName,
      inventory: product.inventory,
    }

    addItem(cartItem)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center">
        <Button variant="outline" size="icon" onClick={decrementQuantity} disabled={quantity <= 1}>
          <Minus className="h-4 w-4" />
          <span className="sr-only">Decrease quantity</span>
        </Button>
        <Input
          type="number"
          min="1"
          max={product.inventory}
          className="h-10 w-16 text-center"
          value={quantity}
          onChange={(e) => {
            const value = Number.parseInt(e.target.value)
            if (!isNaN(value) && value >= 1 && value <= product.inventory) {
              setQuantity(value)
            }
          }}
        />
        <Button variant="outline" size="icon" onClick={incrementQuantity} disabled={quantity >= product.inventory}>
          <Plus className="h-4 w-4" />
          <span className="sr-only">Increase quantity</span>
        </Button>
      </div>
      <Button className="w-full gap-2" size="lg" onClick={handleAddToCart} disabled={product.inventory === 0}>
        <ShoppingCart className="h-5 w-5" />
        {product.inventory > 0 ? "Add to Cart" : "Out of Stock"}
      </Button>
    </div>
  )
}
