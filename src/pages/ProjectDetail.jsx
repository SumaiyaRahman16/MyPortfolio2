import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BackButton } from "@/components/shared/BackButton"
import { DetailContent } from "@/components/shared/DetailContent"
import { ProjectMedia } from "@/components/shared/ProjectMedia"
import { ProjectLinks } from "@/components/sections/Projects"
import { allProjects } from "@/data/projects"
import { cn } from "@/lib/utils"
import NotFound from "@/pages/NotFound"

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = allProjects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />

  const p = allProjects[index]
  const prev = allProjects[index - 1]
  const next = allProjects[index + 1]
  const portrait = p.media?.portrait

  return (
    <article className="container mx-auto max-w-4xl px-6 py-10 md:py-16">
      <BackButton section={slug === "daktar-ai" ? "internship" : "projects"} label="Back to Projects" />

      <header className="mt-8 space-y-4">
        {p.labels?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {p.labels.map((l) => (
              <Badge key={l}>{l}</Badge>
            ))}
          </div>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">{p.title}</h1>
        {p.subtitle && <p className="text-muted-foreground text-lg">{p.subtitle}</p>}
      </header>

      <div
        className={cn(
          "mt-8 overflow-hidden",
          portrait
            ? "border-foreground mx-auto h-[560px] w-72 rounded-[2.5rem] border-[10px] bg-black"
            : "rounded-xl border"
        )}
      >
        <ProjectMedia project={p} className={portrait ? "size-full object-contain" : "aspect-video w-full"} />
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>

      <div className="mt-6">
        <ProjectLinks project={p} showDetails={false} />
      </div>

      <Separator className="my-10" />

      <h2 className="mb-4 text-2xl font-bold">Overview</h2>
      <p className="text-muted-foreground leading-relaxed">{p.description}</p>

      <h2 className="mt-10 mb-6 text-2xl font-bold">Details</h2>
      <DetailContent details={p.details} />

      <Separator className="my-10" />

      <nav className="flex justify-between gap-4">
        {prev ? (
          <Button asChild variant="outline" className="max-w-[48%]">
            <Link to={`/projects/${prev.slug}`}>
              <ArrowLeft /> <span className="truncate">{prev.title}</span>
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button asChild variant="outline" className="max-w-[48%]">
            <Link to={`/projects/${next.slug}`}>
              <span className="truncate">{next.title}</span> <ArrowRight />
            </Link>
          </Button>
        )}
      </nav>
    </article>
  )
}
