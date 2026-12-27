
import { GraduationCap, School } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { education } from "@/data/education"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { cn } from "@/lib/utils"

export function Education() {
  return (
    <section
      id="education"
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

      <div className="relative z-10">
        <SectionHeading bold="Education" />

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {education.map((ed, i) => {
            const Icon = i === 0 ? GraduationCap : School

            return (
              <Card key={ed.degree} className="border-foreground border-2 shadow-none">
                <CardContent className="flex gap-4">
                  <span className="bg-foreground text-background grid size-12 shrink-0 place-items-center rounded-md">
                    <Icon className="size-6" />
                  </span>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">{ed.degree}</h3>
                    <p className="font-medium">{ed.institution}</p>
                    <p className="text-muted-foreground text-sm">
                      {[ed.period, ed.location].filter(Boolean).join(" | ")}
                    </p>
                    <Badge className="mt-2">{ed.result}</Badge>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
