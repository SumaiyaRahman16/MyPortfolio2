import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSectionNav } from "@/hooks/use-section-nav"
import {ShimmerButton} from '@/components/ui/shimmer-button'

export function BackButton({ section, label = "Back" }) {
  const goTo = useSectionNav()
  return (
    <ShimmerButton variant="ghost" className="-ml-3" onClick={() => goTo(section)}>
      <ArrowLeft /> {label}
    </ShimmerButton>
  )
}
