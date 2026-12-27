import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Download, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { navLinks, profile } from "@/data/profile"
import { useSectionNav } from "@/hooks/use-section-nav"
import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-bold">
      {/* <span className="bg-foreground text-background grid size-8 place-items-center rounded-md text-sm font-extrabold">
        {profile.firstName[0]}
      </span> */}
      <span>{profile.firstName}</span>
    </Link>
  )
}

function ResumeButton({ className }) {
  return (
    <Button asChild className={className}>
      <a href={asset(profile.cv.file)} download={profile.cv.downloadName}>
        Resume <Download />
      </a>
    </Button>
  )
}

export function Navbar() {
  const goTo = useSectionNav()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "bg-background/90 sticky top-0 z-40 backdrop-blur transition-[border-color]",
        scrolled ? "border-b" : "border-b border-transparent"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Button key={l.id} variant="ghost" size="sm" onClick={() => goTo(l.id)}>
              {l.label}
            </Button>
          ))}
        </nav>

        <ResumeButton className="hidden lg:inline-flex" />

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <Separator />
            <nav className="flex flex-col gap-1 px-4">
              {navLinks.map((l) => (
                <SheetClose asChild key={l.id}>
                  <Button variant="ghost" className="justify-start" onClick={() => goTo(l.id)}>
                    {l.label}
                  </Button>
                </SheetClose>
              ))}
            </nav>
            <div className="px-4">
              <ResumeButton className="w-full" />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
