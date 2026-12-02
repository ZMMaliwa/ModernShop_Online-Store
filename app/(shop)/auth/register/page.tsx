import type { Metadata } from "next"
import { Suspense } from "react"
import { AuthForm } from "@/components/shop/auth-form"

export const metadata: Metadata = { title: "Create your account" }

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mb-8 mt-2 text-muted-foreground">Track orders and check out faster.</p>
      <Suspense>
        <AuthForm mode="register" />
      </Suspense>
    </div>
  )
}
