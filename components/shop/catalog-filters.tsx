"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useTransition } from "react"
import { Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const SORTS = [
  ["featured", "Featured"],
  ["newest", "Newest"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["name", "Name A–Z"],
] as const

const selectCls = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm"

export function CatalogFilters({ categories }: { categories: { slug: string; name: string; productCount: number }[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [pending, startTransition] = useTransition()

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString())
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k)
    next.delete("page")
    startTransition(() => router.push(`${pathname}?${next.toString()}`, { scroll: false }))
  }

  const active = ["q", "category", "min", "max", "instock"].some((k) => params.get(k))

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        const f = new FormData(e.currentTarget)
        update({ q: String(f.get("q") || "") || null, min: String(f.get("min") || "") || null, max: String(f.get("max") || "") || null })
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="f-q">Search</Label>
        <Input id="f-q" name="q" type="search" defaultValue={params.get("q") ?? ""} placeholder="e.g. headphones" key={params.get("q")} />
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">Category</legend>
        <div className="grid gap-0.5">
          {[{ slug: "", name: "All categories", productCount: -1 }, ...categories].map((c) => {
            const selected = (params.get("category") ?? "") === c.slug
            return (
              <button
                key={c.slug || "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => update({ category: c.slug || null })}
                className={cn(
                  "flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-muted",
                  selected ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground",
                )}
              >
                {c.name}
                {c.productCount >= 0 && <span className="tabular text-xs">{c.productCount}</span>}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium">Price (R)</legend>
        <div className="flex items-center gap-2">
          <Label htmlFor="f-min" className="sr-only">Minimum price</Label>
          <Input id="f-min" name="min" type="number" min={0} inputMode="numeric" placeholder="Min" defaultValue={params.get("min") ?? ""} key={"min" + params.get("min")} />
          <span className="text-muted-foreground" aria-hidden>–</span>
          <Label htmlFor="f-max" className="sr-only">Maximum price</Label>
          <Input id="f-max" name="max" type="number" min={0} inputMode="numeric" placeholder="Max" defaultValue={params.get("max") ?? ""} key={"max" + params.get("max")} />
        </div>
      </fieldset>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-[hsl(var(--primary))]"
          checked={params.get("instock") === "1"}
          onChange={(e) => update({ instock: e.target.checked ? "1" : null })}
        />
        In stock only
      </label>

      <div className="flex gap-2">
        <Button type="submit" className="flex-1">{pending && <Loader2 className="animate-spin" />} Apply</Button>
        {active && (
          <Button type="button" variant="ghost" onClick={() => startTransition(() => router.push(pathname))}>
            <X /> Clear
          </Button>
        )}
      </div>
    </form>
  )
}

export function SortSelect() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="sort" className="whitespace-nowrap text-sm text-muted-foreground">Sort by</Label>
      <select
        id="sort"
        className={cn(selectCls, "w-auto")}
        value={params.get("sort") ?? "featured"}
        onChange={(e) => {
          const next = new URLSearchParams(params.toString())
          next.set("sort", e.target.value)
          next.delete("page")
          router.push(`${pathname}?${next.toString()}`, { scroll: false })
        }}
      >
        {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  )
}
