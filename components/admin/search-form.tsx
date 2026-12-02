import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

/** A plain GET form: works without JavaScript and keeps the query in the URL. */
export function SearchForm({ defaultValue, placeholder, hidden = {} }: { defaultValue?: string; placeholder: string; hidden?: Record<string, string | undefined> }) {
  return (
    <form role="search" className="relative w-full max-w-xs">
      {Object.entries(hidden).map(([k, v]) => v && <input key={k} type="hidden" name={k} value={v} />)}
      <label htmlFor="admin-q" className="sr-only">{placeholder}</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input id="admin-q" name="q" type="search" defaultValue={defaultValue} placeholder={placeholder} className="bg-background pl-9" />
    </form>
  )
}
