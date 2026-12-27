import { cn } from "@/lib/utils"

// "My **Skills**" style heading used by every section
export function SectionHeading({ light = "My", bold, className }) {
  return (
    <h2 className={cn("mb-12 text-center text-3xl tracking-tight md:mb-16 md:text-5xl", className)}>
      <span className="font-light">{light} </span>
      <span className="font-extrabold">{bold}</span>
    </h2>
  )
}
