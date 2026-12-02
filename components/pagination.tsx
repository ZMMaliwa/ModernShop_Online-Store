import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function Pagination({ page, pageCount, hrefFor }: { page: number; pageCount: number; hrefFor: (p: number) => string }) {
  if (pageCount <= 1) return null
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter((p) => p === 1 || p === pageCount || Math.abs(p - page) <= 1)
  const item = "grid h-9 min-w-9 place-items-center rounded-md border px-2 text-sm transition-colors"
  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      {page > 1 ? (
        <Link className={cn(item, "hover:bg-muted")} href={hrefFor(page - 1)} aria-label="Previous page"><ChevronLeft className="size-4" /></Link>
      ) : (
        <span className={cn(item, "opacity-40")} aria-hidden><ChevronLeft className="size-4" /></span>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-1">
          {i > 0 && p - pages[i - 1] > 1 && <span className="px-1 text-muted-foreground">…</span>}
          <Link
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(item, "tabular", p === page ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}
          >
            {p}
          </Link>
        </span>
      ))}
      {page < pageCount ? (
        <Link className={cn(item, "hover:bg-muted")} href={hrefFor(page + 1)} aria-label="Next page"><ChevronRight className="size-4" /></Link>
      ) : (
        <span className={cn(item, "opacity-40")} aria-hidden><ChevronRight className="size-4" /></span>
      )}
    </nav>
  )
}
