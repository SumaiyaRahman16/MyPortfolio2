
import { Link } from "react-router-dom"
import { ArrowRight, Briefcase, Palette, Smartphone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectMedia } from "@/components/shared/ProjectMedia"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { internshipProject as p } from "@/data/projects"
import { AnimatedGridPattern } from "../ui/animated-grid-pattern"
import { cn } from "@/lib/utils"

const HIGHLIGHT_ICONS = [Smartphone, Palette]

export function InternshipProject() {
  return (
    <section
      id="internship"
      className="container relative isolate mx-auto scroll-mt-16 overflow-hidden px-6 py-20"
    >
      {/* Animated Background */}
      <AnimatedGridPattern
        numSquares={100}
        maxSpeed={1.5}
        className={cn(
          "absolute inset-0 z-0 h-full w-full opacity-100",
          "[mask-image:linear-gradient(to_bottom,white,transparent_15%,transparent_85%,white)]",
        )}
      />

      {/* Foreground Content */}
      <div className="relative z-10">
        <SectionHeading light="Internship" bold="Project" />

        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[auto_1fr]">

          {/* Phone frame for the portrait video */}
          <div className="border-foreground mx-auto h-[560px] w-72 overflow-hidden rounded-[2.5rem] border-[10px] bg-black shadow-xl">
            <ProjectMedia project={p} className="size-full object-contain" />
          </div>

          {/* Project Information */}
          <div className="space-y-6">
            <Badge>
              <Briefcase /> {p.labels[0]}
            </Badge>

            <div>
              <h3 className="text-3xl font-extrabold md:text-4xl">
                {p.title}
              </h3>
              <p className="text-muted-foreground font-medium">
                {p.subtitle}
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {p.description}
            </p>

            {/* Highlights */}
            <div className="grid gap-4 sm:grid-cols-2">
              {p.highlights.map((h, i) => {
                const Icon = HIGHLIGHT_ICONS[i] || Smartphone

                return (
                  <div
                    key={h.title}
                    className="border-foreground rounded-md border-2 p-4"
                  >
                    <div className="mb-1 flex items-center gap-2 font-semibold">
                      <Icon className="size-4" />
                      {h.title}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {h.text}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>

            {/* Details Button */}
            <Button asChild>
              <Link to={`/projects/${p.slug}`}>
                View Details <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
