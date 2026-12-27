// ============================================
// PERSONAL INFO — edit everything about "you" here.
// Image paths are relative to the /public folder.
// ============================================
export const profile = {
  firstName: "Sumaiya",
  lastName: "Rahman",
  role: "Software",
  roleOutlined: "Engineer", // shown in outlined text in the hero
  basedIn: "Bangladesh",
  tagline:
    "Software Engineering student at SUST with 1.5+ years of professional experience building web and mobile applications, developing APIs and implementing automated testing solutions.",
  about: [
  "With a background in Software Engineering from SUST, I bring 1.5+ years of professional experience across Full-Stack Development, Mobile Development and Quality Assurance. I have worked on production applications, built scalable APIs, developed cross-platform mobile applications and implemented automated testing solutions.",

  "Beyond professional experience, I have actively participated in hackathons and software development competitions, collaborating with teams to build innovative solutions and earning recognition for some of our projects.",

  "Proficient in Git version control and experienced in modern professional development workflows, I focus on building reliable, maintainable software solutions while continuously exploring new technologies and improving my engineering skills."
],
  stats: [
    { value: "3.7", label: "Current CGPA" },
    { value: "8+", label: "Projects Completed" },
    { value: "2", label: "Awards Won" },
  ],
  email: "rsumaiya1602@gmail.com",
  phone: "01740392161",
  location: "Mirpur, Dhaka, Bangladesh",
  cv: { file: "resPic/SumaiyaRahmanCV4.pdf", downloadName: "SumaiyaRahmanCV.pdf" },

  // Cartoon / illustration images (black & white line-art style looks best).
  // Put the files in public/resPic/illustrations/ with these names.
  illustrations: {
    hero: "resPic/illustrations/hero2.jpeg",
    about: "resPic/illustrations/about.jpeg",
    contact: "resPic/illustrations/contact.jpg",
  },

  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/sumaiya-rahman-0865362a7/", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com/SumaiyaRahman16", icon: "github" },
    { name: "LeetCode", url: "https://leetcode.com/u/80l3AGpQ5X/", icon: "leetcode" },
    { name: "Codeforces", url: "https://codeforces.com/profile/rsumaiya1602", icon: "codeforces" },
  ],
}

// Navbar links (id = section id on the home page)
export const navLinks = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Achievements" },
  { id: "contact", label: "Contact Me" },
]
