import { useState } from "react"
import { Code2 } from "lucide-react"

import { asset } from "@/lib/asset"
import { getIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

// Video / image / placeholder block for a project
export function ProjectMedia({ project, className }) {
  const { media = {} } = project
  const [failed, setFailed] = useState(false)

  if (media.type === "video" && !failed) {
    return (
      <video
        controls
        muted
        playsInline
        preload="metadata"
        className={cn("bg-black object-cover", className)}
      >
        {/* onError on the LAST <source> fires when no source could be played */}
        <source
          src={asset(media.src)}
          type="video/mp4"
          onError={media.fallbackSrc ? undefined : () => setFailed(true)}
        />
        {media.fallbackSrc && (
          <source src={asset(media.fallbackSrc)} type="video/mp4" onError={() => setFailed(true)} />
        )}
      </video>
    )
  }

  if (media.type === "image" && !failed) {
    return (
      <img
        src={asset(media.src)}
        alt={project.title}
        loading="lazy"
        className={cn("object-cover", className)}
        onError={() => setFailed(true)}
      />
    )
  }

  const Icon = getIcon(media.icon, Code2)
  return (
    <div
      className={cn(
        "bg-muted text-foreground flex flex-col items-center justify-center gap-3 border border-dashed p-6 text-center",
        className
      )}
    >
      <Icon className="size-12" strokeWidth={1.5} />
      <div className="text-lg font-bold">{project.title}</div>
      {project.subtitle && <div className="text-muted-foreground text-sm">{project.subtitle}</div>}
      {failed && media.src && <div className="text-muted-foreground text-xs">add: public/{media.src}</div>}
    </div>
  )
}
