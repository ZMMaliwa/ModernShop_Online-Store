import { cn } from "@/lib/utils"
import type { OrderStatus } from "@/lib/validation"

const STYLES: Record<OrderStatus, [string, string]> = {
  pending: ["Awaiting payment", "bg-warning/15 text-warning"],
  paid: ["Paid", "bg-primary/12 text-primary"],
  shipped: ["Shipped", "bg-chart-2/15 text-[hsl(var(--chart-2))]"],
  delivered: ["Delivered", "bg-success/15 text-success"],
  cancelled: ["Cancelled", "bg-muted text-muted-foreground"],
}

export function OrderStatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const [label, cls] = STYLES[status]
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", cls, className)}>{label}</span>
}

export const statusLabel = (s: OrderStatus) => STYLES[s][0]
