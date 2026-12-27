import { ArrowRight, Download } from "lucide-react"

import {ShimmerButton} from '@/components/ui/shimmer-button'
import { SmartImage } from "@/components/shared/SmartImage"
import { SocialIcons } from "@/components/shared/SocialIcons"
import { profile } from "@/data/profile"
import { useSectionNav } from "@/hooks/use-section-nav"
import { asset } from "@/lib/asset"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { cn } from "@/lib/utils"

export function Hero() {
  const goTo = useSectionNav()

  return (
    <section
      id="home"
      className="container relative isolate mx-auto overflow-hidden px-6 pt-12 pb-16 md:pt-20"
    >
      {/* Background */}
      <AnimatedGridPattern
        numSquares={100}
        maxSpeed={1.5}
        className={cn(
          "absolute inset-0 z-0 h-full w-full opacity-100",
          "[mask-image:linear-gradient(to_bottom,white,transparent_15%,transparent_85%,white)]",
        )}
      />

      {/* Foreground content */}
      <div className="relative z-10 grid items-end gap-12 lg:grid-cols-2">

        {/* Text */}
        <div className="animate-in fade-in slide-in-from-bottom-4 space-y-8 duration-700">
          <h1 className="space-y-2 text-4xl leading-tight tracking-tight md:text-5xl xl:text-6xl">
            <span className="block">
              <span className="font-light">Hello I'm </span>
              <span className="font-extrabold">
                {profile.firstName} {profile.lastName}.
              </span>
            </span>

            <span className="block">
              <span className="font-extrabold">{profile.role} </span>
              <span className="text-background font-extrabold [-webkit-text-stroke:1.5px_var(--foreground)]">
                {profile.roleOutlined}
              </span>
            </span>

            <span className="block">
              <span className="font-light">Based In </span>
              <span className="font-extrabold">{profile.basedIn}.</span>
            </span>
          </h1>

          <p className="text-muted-foreground max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap gap-3">
            <ShimmerButton size="lg" onClick={() => goTo("projects")}>
              View My Work <ArrowRight />
            </ShimmerButton>

            <ShimmerButton
              size="lg"
              variant="outline"
              className="border-foreground border-2"
              onClick={() => goTo("contact")}
            >
              Get In Touch
            </ShimmerButton>

            <ShimmerButton size="lg" variant="secondary" asChild>
              <a href={asset(profile.cv.file)} download={profile.cv.downloadName}>
                <Download /> Download CV
              </a>
            </ShimmerButton>
          </div>

          <SocialIcons />
        </div>

        {/* Illustration */}
        <div className="animate-in fade-in zoom-in-95 border-foreground flex justify-center border-b-2 duration-700">
          <SmartImage
            src={profile.illustrations.hero}
            alt="Illustration"
            className="h-80 w-full max-w-md object-contain md:h-[440px]"
          />
        </div>

      </div>
    </section>
  )
}