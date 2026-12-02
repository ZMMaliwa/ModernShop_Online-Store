"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/form-field"
import { ProductImage } from "@/components/shop/product-image"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/server/catalog"

export function ProductForm({ product, categories, readOnly }: { product?: Product; categories: { id: number; name: string }[]; readOnly: boolean }) {
  const router = useRouter()
  const { toast } = useToast()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [image, setImage] = useState(product?.imageUrl ?? "")

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = {
      name: String(f.get("name")),
      description: String(f.get("description")),
      priceCents: Math.round(Number(f.get("price")) * 100),
      stock: Number(f.get("stock")),
      imageUrl: String(f.get("imageUrl")),
      categoryId: f.get("categoryId") ? Number(f.get("categoryId")) : null,
      featured: f.get("featured") === "on",
      active: f.get("active") === "on",
    }
    setBusy(true)
    setErrors({})
    const res = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
      method: product ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    setBusy(false)
    if (!res.ok) {
      const fields = { ...(data.fields ?? {}) }
      if (fields.priceCents) fields.price = fields.priceCents
      setErrors(fields)
      toast({ title: "Not saved", description: data.error, variant: "destructive" })
      return
    }
    toast({ title: product ? "Product updated" : "Product created" })
    router.push("/admin/products")
    router.refresh()
  }

  async function remove() {
    if (!product) return
    setBusy(true)
    const res = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" })
    const data = await res.json().catch(() => ({}))
    setBusy(false)
    if (!res.ok) return toast({ title: "Not deleted", description: data.error, variant: "destructive" })
    toast({ title: data.result === "archived" ? "Product hidden" : "Product deleted", description: data.result === "archived" ? "It appears in past orders, so it was hidden instead of deleted." : undefined })
    router.push("/admin/products")
    router.refresh()
  }

  return (
    <form onSubmit={save} noValidate className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <fieldset disabled={busy} className="space-y-5 rounded-xl border bg-card p-5">
        <Field label="Name" name="name" defaultValue={product?.name} error={errors.name} required />
        <div className="space-y-1.5">
          <Label htmlFor="f-description">Description</Label>
          <Textarea id="f-description" name="description" rows={5} defaultValue={product?.description} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Price (R, incl. VAT)" name="price" type="number" step="0.01" min="0.01" inputMode="decimal" defaultValue={product ? (product.priceCents / 100).toFixed(2) : ""} error={errors.price} required />
          <Field label="Stock" name="stock" type="number" min="0" step="1" inputMode="numeric" defaultValue={product?.stock ?? 0} error={errors.stock} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="f-categoryId">Category</Label>
          <select id="f-categoryId" name="categoryId" defaultValue={product?.categoryId ?? ""} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
            <option value="">No category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <Field label="Image URL" name="imageUrl" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" error={errors.imageUrl} hint="An https:// link, or a path like /my-image.png" />
      </fieldset>

      <div className="space-y-4">
        <div className="rounded-xl border bg-card p-4">
          <ProductImage src={image} alt="Preview" className="aspect-square rounded-lg" />
        </div>
        <fieldset disabled={busy} className="space-y-3 rounded-xl border bg-card p-4 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" name="active" defaultChecked={product?.active ?? true} className="size-4 accent-[hsl(var(--primary))]" /> Visible in the store</label>
          <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} className="size-4 accent-[hsl(var(--primary))]" /> Featured on the home page</label>
        </fieldset>
        <Button type="submit" className="w-full" disabled={busy || readOnly}>{busy && <Loader2 className="animate-spin" />} {product ? "Save changes" : "Create product"}</Button>
        {readOnly && <p className="text-center text-xs text-muted-foreground">Saving is disabled for the demo admin.</p>}
        {product && !readOnly && (
          <Button type="button" variant="ghost" className="w-full text-destructive hover:text-destructive" disabled={busy} onClick={remove}><Trash2 /> Delete product</Button>
        )}
      </div>
    </form>
  )
}
