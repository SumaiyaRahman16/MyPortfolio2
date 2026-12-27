
import { Award } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { certificates } from "@/data/achievements"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { cn } from "@/lib/utils"

export function Certificates() {
  return (
    <section
      id="certificates"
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
        <SectionHeading bold="Certificates" />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {certificates.map((c) => (
            <Card
              key={c.title}
              className="border-foreground hover:bg-foreground hover:text-background group border-2 shadow-none transition-colors"
            >
              <CardContent className="flex items-center gap-4">
                <span className="bg-foreground text-background group-hover:bg-background group-hover:text-foreground grid size-12 shrink-0 place-items-center rounded-md transition-colors">
                  <Award className="size-6" />
                </span>
                <div>
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="text-muted-foreground group-hover:text-background/70 text-sm">
                    {c.issuer}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
