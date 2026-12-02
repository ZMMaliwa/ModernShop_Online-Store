"use client"

import { useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** On phones the filters collapse behind a button; on large screens they're always visible. */
export function FiltersPanel({ children, activeCount }: { children: React.ReactNode; activeCount: number }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" className="w-full justify-between lg:hidden" aria-expanded={open} aria-controls="filters" onClick={() => setOpen((o) => !o)}>
        <span className="flex items-center gap-2"><SlidersHorizontal /> Filters{activeCount > 0 && ` (${activeCount})`}</span>
        <span className="text-xs text-muted-foreground">{open ? "Hide" : "Show"}</span>
      </Button>
      <div id="filters" className={cn("mt-4 rounded-xl border p-4 lg:mt-0 lg:block lg:border-0 lg:p-0", !open && "hidden")}>{children}</div>
    </>
  )
}
