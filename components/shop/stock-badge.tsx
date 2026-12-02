import { cn } from "@/lib/utils"

export function StockBadge({ stock, className }: { stock: number; className?: string }) {
  const [label, tone] =
    stock === 0 ? ["Out of stock", "text-destructive"] : stock <= 5 ? [`Only ${stock} left`, "text-warning"] : ["In stock", "text-success"]
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", tone, className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  )
}
