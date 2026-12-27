// Lucide icons that the data files can refer to by name.
// Need another one? Import it here and add it to the map. (https://lucide.dev/icons)
import {
  Clock,
  Code2,
  MessageCircle,
  Puzzle,
  RefreshCw,
  Rocket,
  ScanSearch,
  Sparkles,
  Users,
} from "lucide-react"

export const iconMap = { Clock, Code2, MessageCircle, Puzzle, RefreshCw, Rocket, ScanSearch, Sparkles, Users }

export const getIcon = (name, fallback = Sparkles) => iconMap[name] || fallback
