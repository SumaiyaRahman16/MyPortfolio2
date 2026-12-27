import { useCallback } from "react"
import { useLocation, useNavigate } from "react-router-dom"

// Scrolls to a section on the home page — works from any route.
export function useSectionNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return useCallback(
    (id) => {
      if (location.pathname !== "/") {
        navigate("/", { state: { scrollTo: id } })
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    },
    [location.pathname, navigate]
  )
}
