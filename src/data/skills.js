// ============================================
// SKILLS — logos come from the free Devicon CDN (coloured logos).
// If a logo is missing (icon: null) a neutral icon is shown instead.
// Browse logos: https://devicon.dev
// ============================================
const dev = (name, file = `${name}-original`) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${file}.svg`

export const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: dev("c") },
      { name: "C++", icon: dev("cplusplus") },
      { name: "Java", icon: dev("java") },
      { name: "Python", icon: dev("python") },
      { name: "TypeScript", icon: dev("typescript") },
      { name: "Flutter", icon: dev("flutter") },
    ],
  },
  {
    title: "Frontend Technologies",
    skills: [
      { name: "HTML5", icon: dev("html5") },
      { name: "CSS3", icon: dev("css3") },
      { name: "JavaScript", icon: dev("javascript") },
      { name: "React", icon: dev("react") },
      { name: "Bootstrap", icon: dev("bootstrap") },
      { name: "Tailwind CSS", icon: dev("tailwindcss") },
      { name: "Spring Boot", icon: dev("spring") },
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: dev("nodejs") },
      { name: "Flask", icon: dev("flask") },
      { name: "MySQL", icon: dev("mysql") },
      { name: "MongoDB", icon: dev("mongodb") },
      { name: "Firebase", icon: dev("firebase", "firebase-plain") },
      { name: "Postman", icon: dev("postman") },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: dev("git") },
      { name: "GitHub", icon: dev("github") },
      { name: "VS Code", icon: dev("vscode") },
      { name: "Cursor", icon: null },
      { name: "Playwright", icon: dev("playwright") },
      { name: "IntelliJ", icon: dev("intellij") },
      { name: "Docker", icon: dev("docker") },
      { name: "n8n", icon: null },
      { name: "Jira", icon: dev("jira") },
    ],
  },
]

// Soft skills use Lucide icon names (https://lucide.dev/icons)
export const softSkills = [
  { name: "Communication", icon: "MessageCircle" },
  { name: "Teamwork", icon: "Users" },
  { name: "Time Management", icon: "Clock" },
  { name: "Problem-Solving", icon: "Puzzle" },
  { name: "Adaptability", icon: "RefreshCw" },
  { name: "Attention to Detail", icon: "ScanSearch" },
  { name: "Proactive Attitude", icon: "Rocket" },
]
