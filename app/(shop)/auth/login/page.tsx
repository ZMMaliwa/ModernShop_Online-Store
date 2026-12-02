import type { Metadata } from "next"
import { Suspense } from "react"
import { AuthForm } from "@/components/shop/auth-form"

export const metadata: Metadata = { title: "Sign in" }

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold">Sign in</h1>
      <p className="mb-8 mt-2 text-muted-foreground">Welcome back. Sign in to check out and track your orders.</p>
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  )
}
