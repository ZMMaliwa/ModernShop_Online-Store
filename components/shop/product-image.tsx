"use client"
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react"
import { ImageOff } from "lucide-react"
import { cn } from "@/lib/utils"

/** Plain <img> with lazy loading (images may live on any https host), and a tidy fallback if one fails to load. */
export function ProductImage({ src, alt, className, eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(!src)
  const ref = useRef<HTMLImageElement>(null)
  // An image can fail before React hydrates and attaches onError, so check once on mount too.
  useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [])
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-muted-foreground/60" role={alt ? "img" : undefined} aria-label={alt || undefined}>
          <ImageOff className="size-1/4 max-h-10 max-w-10" aria-hidden />
        </div>
      ) : (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </div>
  )
}
