"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import type { OrderStatus } from "@/lib/validation"

const ACTIONS: Partial<Record<OrderStatus, { to: OrderStatus; label: string; destructive?: boolean }[]>> = {
  pending: [{ to: "cancelled", label: "Cancel and restock", destructive: true }],
  paid: [{ to: "shipped", label: "Mark as shipped" }, { to: "cancelled", label: "Cancel and restock", destructive: true }],
  shipped: [{ to: "delivered", label: "Mark as delivered" }],
}

export function OrderActions({ orderId, status, readOnly }: { orderId: number; status: OrderStatus; readOnly: boolean }) {
  const router = useRouter()
  const { toast } = useToast()
  const [busy, setBusy] = useState<OrderStatus | null>(null)
  const [note, setNote] = useState("")
  const actions = ACTIONS[status] ?? []
  if (!actions.length) return <p className="text-sm text-muted-foreground">No further actions for {status} orders.</p>

  async function go(to: OrderStatus) {
    setBusy(to)
    const res = await fetch(`/api/admin/orders/${orderId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: to, note: note || undefined }) })
    const data = await res.json().catch(() => ({}))
    setBusy(null)
    if (!res.ok) return toast({ title: "Not updated", description: data.error, variant: "destructive" })
    setNote("")
    toast({ title: `Order ${to}` })
    router.refresh()
  }

  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <Label htmlFor="note">Note for the history (optional)</Label>
        <Input id="note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder="e.g. Courier tracking number" />
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map((a) => (
          <Button key={a.to} variant={a.destructive ? "outline" : "default"} className={a.destructive ? "text-destructive hover:text-destructive" : ""} disabled={!!busy || readOnly} onClick={() => go(a.to)}>
            {busy === a.to && <Loader2 className="animate-spin" />} {a.label}
          </Button>
        ))}
      </div>
      {readOnly && <p className="text-xs text-muted-foreground">Status changes are disabled for the demo admin.</p>}
    </div>
  )
}
