import { Trophy } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { SmartImage } from "@/components/shared/SmartImage"
import { achievements } from "@/data/achievements"

export function Achievements() {
  return (
    <section id="awards" className="dark bg-background text-foreground scroll-mt-16 py-20">
      <div className="container mx-auto px-6">
        <SectionHeading light="Achievements &" bold="Hackathons" />

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {achievements.map((a, i) => (
            <Card key={i} className={a.images.length ? "overflow-hidden pt-0" : "overflow-hidden"}>
              {a.images.length > 1 && (
                <div className="grid grid-cols-3 gap-1">
                  {a.images.map((img) => (
                    <SmartImage key={img} src={img} alt={a.title} className="h-40 w-full object-cover" />
                  ))}
                </div>
              )}
              {a.images.length === 1 && (
                <SmartImage src={a.images[0]} alt={a.title} className="h-64 w-full bg-white object-contain" />
              )}
              <CardHeader>
                <CardTitle className="flex items-start gap-3 text-lg leading-snug">
                  <Trophy className="mt-0.5 size-5 shrink-0" />
                  {a.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
