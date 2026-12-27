
import { useEffect, useState } from "react"
import { Code2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { profile } from "@/data/profile"
import { skillGroups, softSkills } from "@/data/skills"
import { getIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

// One ring per skill group (inner → outer). Rings alternate direction.
const RINGS = [
  { radius: 80, iconSize: 38, duration: 35 },
  { radius: 150, iconSize: 42, duration: 45 },
  { radius: 220, iconSize: 44, duration: 55 },
  { radius: 290, iconSize: 46, duration: 65 },
]

// Shrinks the orbit on smaller screens so it always fits
function useOrbitScale() {
  const get = () =>
    typeof window === "undefined"
      ? 1
      : window.innerWidth < 640
        ? 0.52
        : window.innerWidth < 1024
          ? 0.75
          : 1

  const [scale, setScale] = useState(get)

  useEffect(() => {
    const onResize = () => setScale(get())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return scale
}

function SkillLogo({ src, name }) {
  const [failed, setFailed] = useState(!src)

  return (
    <span
      title={name}
      className="grid size-full place-items-center rounded-full border bg-white p-[18%] text-black shadow-sm"
    >
      {failed ? (
        <Code2 className="size-full" />
      ) : (
        <img
          src={src}
          alt={name}
          className="size-full object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  )
}

export function Skills() {
  const scale = useOrbitScale()
  const outer = RINGS[RINGS.length - 1]
  const size = (outer.radius * 2 + outer.iconSize + 16) * scale

  return (
    <section
      id="skills"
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

      {/* Section content */}
      <div className="relative z-10">
        <SectionHeading bold="Skills" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[auto_1fr]">
          {/* Orbit */}
          <div
            className="relative mx-auto flex items-center justify-center overflow-hidden"
            style={{ width: size, height: size }}
          >
            <span className="bg-foreground text-background z-10 grid size-20 place-items-center rounded-full text-center text-xs leading-tight font-bold sm:size-24 sm:text-sm">
              {profile.firstName}'s
              <br />
              Stack
            </span>

            {skillGroups.slice(0, RINGS.length).map((group, i) => {
              const ring = RINGS[i]

              return (
                <OrbitingCircles
                  key={group.title}
                  radius={ring.radius * scale}
                  iconSize={ring.iconSize * scale}
                  duration={ring.duration}
                  reverse={i % 2 === 1}
                >
                  {group.skills.map((s) => (
                    <SkillLogo
                      key={s.name}
                      src={s.icon}
                      name={s.name}
                    />
                  ))}
                </OrbitingCircles>
              )
            })}
          </div>

          {/* Labelled list */}
          <div className="space-y-6">
            {skillGroups.map((group, i) => (
              <div key={group.title}>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-widest uppercase">
                  <span className="bg-foreground text-background grid size-5 place-items-center rounded-full text-[10px]">
                    {i + 1}
                  </span>
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <Badge
                      key={s.name}
                      variant="outline"
                      className="border-foreground px-2.5 py-1 text-sm"
                    >
                      {s.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}

            {/* Soft Skills */}
            <div>
              <h3 className="mb-3 text-sm font-semibold tracking-widest uppercase">
                Soft Skills
              </h3>

              <div className="flex flex-wrap gap-2">
                {softSkills.map((s) => {
                  const Icon = getIcon(s.icon)

                  return (
                    <Badge key={s.name} className="px-2.5 py-1 text-sm">
                      <Icon /> {s.name}
                    </Badge>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
