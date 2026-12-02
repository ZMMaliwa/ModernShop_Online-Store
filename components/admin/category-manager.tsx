"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field } from "@/components/form-field"
import { ProductImage } from "@/components/shop/product-image"
import { useToast } from "@/hooks/use-toast"
import type { Category } from "@/lib/server/catalog"

export function CategoryManager({ categories, readOnly }: { categories: Category[]; readOnly: boolean }) {
  const router = useRouter()
  const { toast } = useToast()
  const [editing, setEditing] = useState<Category | "new" | null>(null)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    const existing = editing !== "new" && editing
    const res = await fetch(existing ? `/api/admin/categories/${existing.id}` : "/api/admin/categories", {
      method: existing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(f),
    })
    const data = await res.json().catch(() => ({}))
    setBusy(false)
    if (!res.ok) {
      setErrors(data.fields ?? {})
      return toast({ title: "Not saved", description: data.error, variant: "destructive" })
    }
    setEditing(null)
    toast({ title: existing ? "Category updated" : "Category created" })
    router.refresh()
  }

  async function remove(c: Category) {
    const res = await fetch(`/api/admin/categories/${c.id}`, { method: "DELETE" })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return toast({ title: "Not deleted", description: data.error, variant: "destructive" })
    toast({ title: "Category deleted" })
    router.refresh()
  }

  const current = editing && editing !== "new" ? editing : null
  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => { setErrors({}); setEditing("new") }} disabled={readOnly}><Plus /> Add category</Button>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => (
          <li key={c.id} className="flex gap-4 rounded-xl border bg-card p-4">
            <ProductImage src={c.imageUrl} alt="" className="size-16 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">{c.name}</p>
              <p className="line-clamp-2 text-sm text-muted-foreground">{c.description || "No description"}</p>
              <p className="tabular mt-1 text-xs text-muted-foreground">{c.productCount} product{c.productCount === 1 ? "" : "s"}</p>
            </div>
            <div className="flex flex-col gap-1">
              <Button variant="ghost" size="icon" aria-label={`Edit ${c.name}`} disabled={readOnly} onClick={() => { setErrors({}); setEditing(c) }}><Pencil /></Button>
              <Button variant="ghost" size="icon" aria-label={`Delete ${c.name}`} disabled={readOnly || c.productCount > 0} title={c.productCount > 0 ? "Has products" : undefined} onClick={() => remove(c)}><Trash2 /></Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{current ? "Edit category" : "New category"}</DialogTitle></DialogHeader>
          <form id="cat-form" onSubmit={save} noValidate className="space-y-4" key={current?.id ?? "new"}>
            <Field label="Name" name="name" defaultValue={current?.name} error={errors.name} required />
            <Field label="Description" name="description" defaultValue={current?.description} error={errors.description} />
            <Field label="Image URL" name="imageUrl" defaultValue={current?.imageUrl} error={errors.imageUrl} placeholder="https://…" />
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button type="submit" form="cat-form" disabled={busy}>{busy && <Loader2 className="animate-spin" />} Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
