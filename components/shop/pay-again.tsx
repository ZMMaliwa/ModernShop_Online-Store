"use client"

import { useState } from "react"
import { Loader2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { submitPayment } from "@/lib/payfast-redirect"

export function PayAgainButton({ reference }: { reference: string }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <div className="space-y-2">
      <Button
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          setError(null)
          const res = await fetch(`/api/orders/${encodeURIComponent(reference)}/pay`, { method: "POST" })
          const data = await res.json().catch(() => ({}))
          if (!res.ok) {
            setError(data.error ?? "Couldn't start payment.")
            setBusy(false)
            return
          }
          submitPayment(data.payment)
        }}
      >
        {busy ? <Loader2 className="animate-spin" /> : <Lock />} Pay now
      </Button>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
