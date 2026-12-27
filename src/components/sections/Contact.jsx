
import { useState } from "react"
import { Mail, MapPin, Phone, Send, Copy, Check } from "lucide-react"
import { FaLinkedinIn } from "react-icons/fa"

import { Button } from "@/components/ui/button"
import { SmartImage } from "@/components/shared/SmartImage"
import { SocialIcons } from "@/components/shared/SocialIcons"
import { profile } from "@/data/profile"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { cn } from "@/lib/utils"

export function Contact() {
  const linkedin = profile.socials.find((s) => s.icon === "linkedin")

  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy email:", error)
    }
  }

  const items = [
    { icon: Mail, label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", text: profile.phone, href: `tel:${profile.phone}` },
    { icon: FaLinkedinIn, label: "LinkedIn", text: "Connect with me", href: linkedin?.url, external: true },
    { icon: MapPin, label: "Location", text: profile.location },
  ]

  return (
    <section
      id="contact"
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

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
        <SmartImage
          src={profile.illustrations.contact}
          alt="Contact illustration"
          className="mx-auto h-80 w-full max-w-md object-contain md:h-96"
        />

        <div className="space-y-6">
          <h2 className="text-3xl tracking-tight md:text-5xl">
            <span className="font-light">Let's </span>
            <span className="font-extrabold">Work Together</span>
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            If my portfolio sparks even a little curiosity, let's talk.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, text, href, external }) => {
              const body = (
                <>
                  <span className="bg-foreground text-background grid size-10 shrink-0 place-items-center rounded-md">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-muted-foreground block text-xs">{label}</span>
                    <span className="block truncate text-sm font-medium">{text}</span>
                  </span>
                </>
              )

              const cls =
                "border-foreground flex items-center gap-3 rounded-md border-2 p-3"

              return href ? (
                <div
                  key={label}
                  className={`${cls} hover:bg-muted transition-colors`}
                >
                  <a
                    href={href}
                    className="flex min-w-0 flex-1 items-center gap-3"
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {body}
                  </a>

                  {label === "Email" && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      title={copied ? "Copied!" : "Copy email"}
                      className="shrink-0 rounded-md p-2 hover:bg-background transition-colors"
                    >
                      {copied ? (
                        <Check className="size-4 text-green-500" />
                      ) : (
                        <Copy className="size-4 text-muted-foreground" />
                      )}
                    </button>
                  )}
                </div>
              ) : (
                <div key={label} className={cls}>
                  {body}
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Button size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                <Send /> Say Hello
              </a>
            </Button>
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  )
}
