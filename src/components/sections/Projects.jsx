import { Link } from "react-router-dom"
import { ArrowRight, ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectMedia } from "@/components/shared/ProjectMedia"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { projects } from "@/data/projects"
import { cn } from "@/lib/utils"

export function ProjectLinks({ project, showDetails = true }) {
  return (
    <div className="flex flex-wrap gap-3">
      {showDetails && (
        <Button asChild>
          <Link to={`/projects/${project.slug}`}>
            View Details <ArrowRight />
          </Link>
        </Button>
      )}
      {project.liveUrl && (
        <Button asChild variant="outline">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            <ExternalLink /> Live Demo
          </a>
        </Button>
      )}
      {project.codeUrl && (
        <Button asChild variant="outline">
          <a href={project.codeUrl} target="_blank" rel="noreferrer">
            <FaGithub /> View Code
          </a>
        </Button>
      )}
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="dark bg-background text-foreground scroll-mt-16 py-20">
      <div className="container mx-auto px-6">
        <SectionHeading bold="Projects" />

        <div className="mx-auto max-w-6xl space-y-20">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={cn("overflow-hidden rounded-xl border", i % 2 === 1 && "lg:order-2")}>
                <ProjectMedia project={p} className="aspect-video w-full" />
              </div>

              <div className="space-y-5">
                <div className="text-background text-5xl font-extrabold [-webkit-text-stroke:1.5px_var(--foreground)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                {p.labels?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {p.labels.map((l) => (
                      <Badge key={l}>{l}</Badge>
                    ))}
                  </div>
                )}
                <h3 className="text-2xl font-bold md:text-3xl">{p.title}</h3>
                <p className="text-muted-foreground line-clamp-4 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
                <ProjectLinks project={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
