import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, Building2, CalendarDays } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { BackButton } from "@/components/shared/BackButton"
import { DetailContent } from "@/components/shared/DetailContent"
import { SmartImage } from "@/components/shared/SmartImage"
import { experiences } from "@/data/experience"
import NotFound from "@/pages/NotFound"

export default function ExperienceDetail() {
  const { slug } = useParams()
  const index = experiences.findIndex((e) => e.slug === slug)
  if (index === -1) return <NotFound />

  const exp = experiences[index]
  const prev = experiences[index - 1]
  const next = experiences[index + 1]

  return (
    <article className="container mx-auto max-w-4xl px-6 py-10 md:py-16">
      <BackButton section="experience" label="Back to Experience" />

      <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
        <SmartImage
          src={exp.logo}
          alt={exp.company}
          className="border-foreground size-20 rounded-md border-2 object-contain p-2"
          fallback={
            <span className="bg-foreground text-background grid size-20 shrink-0 place-items-center rounded-md">
              <Building2 className="size-9" />
            </span>
          }
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">{exp.role}</h1>
          <p className="text-lg font-medium">{exp.company}</p>
          <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-4" /> {exp.period}
            </span>
            <Badge>{exp.type}</Badge>
          </div>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {exp.tags.map((t) => (
          <Badge key={t} variant="outline">
            {t}
          </Badge>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {exp.highlights.map((h) => (
          <Card key={h.title} className="border-foreground border-2 shadow-none">
            <CardContent className="space-y-1">
              <h3 className="font-semibold">{h.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{h.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-10" />

      <h2 className="mb-6 text-2xl font-bold">Details</h2>
      <DetailContent details={exp.details} />

      <Separator className="my-10" />

      <nav className="flex justify-between gap-4">
        {prev ? (
          <Button asChild variant="outline">
            <Link to={`/experience/${prev.slug}`}>
              <ArrowLeft /> {prev.company}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button asChild variant="outline">
            <Link to={`/experience/${next.slug}`}>
              {next.company} <ArrowRight />
            </Link>
          </Button>
        )}
      </nav>
    </article>
  )
}
