import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"

import { About } from "@/components/sections/About"
import { Achievements } from "@/components/sections/Achievements"
import { Certificates } from "@/components/sections/Certificates"
import { Contact } from "@/components/sections/Contact"
import { Education } from "@/components/sections/Education"
import { Experience } from "@/components/sections/Experience"
import { Hero } from "@/components/sections/Hero"
import { InternshipProject } from "@/components/sections/InternshipProject"
import { Projects } from "@/components/sections/Projects"
import { Skills } from "@/components/sections/Skills"

// Same section order as the previous portfolio
export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()

  // Coming back from a details page → jump to the requested section
  useEffect(() => {
    const id = location.state?.scrollTo
    if (!id) return
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }))
    navigate(".", { replace: true, state: null })
  }, [location.state, navigate])

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <InternshipProject />
      <Achievements />
      <Certificates />
      <Contact />
    </>
  )
}
