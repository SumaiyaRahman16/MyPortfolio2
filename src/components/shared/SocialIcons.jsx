import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { SiCodeforces, SiLeetcode } from "react-icons/si"

import { Button } from "@/components/ui/button"
import { profile } from "@/data/profile"

const ICONS = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
}

// Row of square social buttons — first one filled, rest outlined (like the reference)
export function SocialIcons({ className }) {
  return (
    <div className={className}>
      <div className="flex gap-3">
        {profile.socials.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <Button
              key={s.name}
              asChild
              size="icon"
              variant={i === 0 ? "default" : "outline"}
              className="border-foreground border-2"
            >
              <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name}>
                <Icon />
              </a>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
