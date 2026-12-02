"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useCart } from "./cart-provider"

/** Re-render the server page every few seconds (e.g. while waiting for PayFast's notification). */
export function AutoRefresh({ every = 3000, max = 20 }: { every?: number; max?: number }) {
  const router = useRouter()
  useEffect(() => {
    let n = 0
    const id: ReturnType<typeof setInterval> = setInterval(() => (++n > max ? clearInterval(id) : router.refresh()), every)
    return () => clearInterval(id)
  }, [router, every, max])
  return null
}

export function ClearCart() {
  const { clear } = useCart()
  useEffect(() => clear(), [clear])
  return null
}
