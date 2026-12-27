import { Link } from "react-router-dom"
import { ArrowRight, Building2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { SmartImage } from "@/components/shared/SmartImage"
import { experiences } from "@/data/experience"

export function Experience() {
  return (
    // "dark" flips the shadcn tokens → black section
    <section id="experience" className="dark bg-background text-foreground scroll-mt-16 py-20">
      <div className="container mx-auto px-6">
        <SectionHeading bold="Experience" />

        <div className="mx-auto max-w-5xl space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.slug} className="hover:border-foreground/50 transition-colors">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-4">
                  <SmartImage
                    src={exp.logo}
                    alt={exp.company}
                    className="size-11 rounded-md bg-white object-contain p-1"
                    fallback={
                      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-white text-black">
                        <Building2 className="size-5" />
                      </span>
                    }
                  />
                  <div>
                    <h3 className="text-lg font-semibold">
                      {exp.role} <span className="text-muted-foreground font-normal">at</span>{" "}
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noreferrer" className="hover:underline">
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                    </h3>
                    <Badge variant="secondary" className="mt-1">
                      {exp.type}
                    </Badge>
                  </div>
                </div>
                <span className="text-muted-foreground text-sm whitespace-nowrap">{exp.period}</span>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="text-muted-foreground space-y-2 text-sm leading-relaxed">
                  {exp.highlights.map((h) => (
                    <li key={h.title}>
                      <span className="text-foreground font-semibold">{h.title}: </span>
                      {h.text}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                <Button asChild variant="outline" size="sm">
                  <Link to={`/experience/${exp.slug}`}>
                    View Details <ArrowRight />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
