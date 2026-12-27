import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { navLinks, profile } from "@/data/profile"
import { useSectionNav } from "@/hooks/use-section-nav"

export function Footer() {
  const goTo = useSectionNav()
  return (
    <footer className="dark bg-background text-foreground">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 font-bold">
            {/* <span className="bg-foreground text-background grid size-8 place-items-center rounded-md text-sm font-extrabold">
              {profile.firstName[0]}
            </span> */}
            {profile.firstName} {profile.lastName}
          </div>
          <nav className="flex flex-wrap justify-center gap-1">
            {navLinks.map((l) => (
              <Button key={l.id} variant="ghost" size="sm" onClick={() => goTo(l.id)}>
                {l.label}
              </Button>
            ))}
          </nav>
        </div>
        <Separator className="my-6" />
        <p className="text-muted-foreground text-center text-sm">
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
