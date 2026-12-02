"use client"

import { Button } from "@/components/ui/button"

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-[60dvh] place-items-center px-4">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">Please try again. If it keeps happening, come back in a minute.</p>
        <Button className="mt-6" onClick={reset}>Try again</Button>
      </div>
    </div>
  )
}
