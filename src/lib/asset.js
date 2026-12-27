// Builds a URL for a file inside /public (resPic, resVid ...).
// Works on localhost and on GitHub Pages sub-paths.
export function asset(path) {
  if (!path) return ""
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`
}
