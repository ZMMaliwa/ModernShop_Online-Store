"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useRef, useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/form-field"

/** Only allow redirects to paths on this site (no open redirects). */
function safeNext(raw: string | null) {
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/account"
}

const DEMOS = [
  { label: "Demo customer", email: "customer@modernshop.dev", password: "Demo1234!" },
  { label: "Demo admin (read-only)", email: "admin@modernshop.dev", password: "Admin1234!" },
]

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter()
  const params = useSearchParams()
  const next = safeNext(params.get("next"))
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(body: Record<string, string>) {
    setBusy(true)
    setErrors({})
    setFormError(null)
    try {
      const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      const data = await res.json()
      if (!res.ok) {
        setErrors(data.fields ?? {})
        setFormError(data.error)
        setBusy(false)
        return
      }
      router.push(data.user.role === "admin" && next === "/account" ? "/admin" : next)
      router.refresh()
    } catch {
      setFormError("Network error. Please try again.")
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <form
        ref={formRef}
        noValidate
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          submit(Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>)
        }}
      >
        {mode === "register" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} required />
            <Field label="Last name" name="lastName" autoComplete="family-name" error={errors.lastName} required />
          </div>
        )}
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} required />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          hint={mode === "register" ? "At least 8 characters, with a letter and a number." : undefined}
          error={errors.password}
          required
        />
        {formError && <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{formError}</p>}
        <Button type="submit" className="w-full" size="lg" disabled={busy}>
          {busy && <Loader2 className="animate-spin" />} {mode === "login" ? "Sign in" : "Create account"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {mode === "login" ? "New here? " : "Already have an account? "}
        <Link href={`/auth/${mode === "login" ? "register" : "login"}?next=${encodeURIComponent(next)}`} className="font-medium text-primary underline-offset-4 hover:underline">
          {mode === "login" ? "Create an account" : "Sign in"}
        </Link>
      </p>

      {mode === "login" && (
        <div className="rounded-xl border bg-muted/40 p-4">
          <p className="mb-3 text-sm font-medium">Try the demo</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {DEMOS.map((d) => (
              <Button key={d.email} type="button" variant="outline" size="sm" disabled={busy} onClick={() => submit({ email: d.email, password: d.password })}>
                {d.label}
              </Button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Customer: customer@modernshop.dev / Demo1234! · Admin: admin@modernshop.dev / Admin1234!
          </p>
        </div>
      )}
    </div>
  )
}
