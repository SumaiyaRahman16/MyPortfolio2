import { useState } from "react"
import { ImageIcon } from "lucide-react"

import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

// Shows the image, or — if the file is not added yet — a dashed box with the
// expected file name, so you know exactly what to put in /public.
export function SmartImage({ src, alt, className, fallback, placeholderClassName }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    if (fallback) return fallback
    return (
      <div
        className={cn(
          "text-muted-foreground flex flex-col items-center justify-center gap-2 border-2 border-dashed p-4 text-center text-xs",
          className,
          placeholderClassName
        )}
      >
        <ImageIcon className="size-6" />
        <span className="break-all">{src ? `add: public/${src}` : alt}</span>
      </div>
    )
  }

  return <img src={asset(src)} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />
}
