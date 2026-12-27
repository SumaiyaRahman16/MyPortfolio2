# Sumaiya Rahman — Portfolio (React + Tailwind + shadcn/ui)

Black & white, illustration-based portfolio. Built with **Vite + React 19**, **Tailwind CSS v4** and **shadcn/ui**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the build
```

## 1. Add your pictures and videos

Copy your existing folders into `public/`:

```
public/
├── resPic/          ← copy your whole old resPic folder here
│   ├── SumaiyaRahmanCV.pdf
│   ├── uihp/ neub/ uap/ cuet/ astha/ …   (achievement photos — same names as before)
│   ├── illustrations/   ← NEW: cartoon / line-art pictures
│   │   ├── hero.png       (hero section, right side)
│   │   ├── about.png      (About Me, framed box)
│   │   └── contact.png    (Let's Work Together)
│   └── logos/           ← NEW (optional): company logos for Experience
│       ├── azai-labs.png
│       ├── projukti-lipi.png
│       └── fayeem.png
└── resVid/          ← copy your whole old resVid folder here
```

Until a file exists, the site shows a dashed box saying `add: public/...` so you can see exactly which file is missing.
Black-and-white line-art illustrations (transparent PNG or SVG) match the style best. Free sources: Open Peeps, Humaaans, unDraw (set the colour to black).

## 2. Edit content — everything lives in `src/data/`

| File | What it controls |
|---|---|
| `profile.js` | Name, hero text, about, stats, contact, socials, CV path, illustration paths, navbar links |
| `experience.js` | Experience cards **and** their details pages |
| `education.js` | Education cards |
| `skills.js` | Skill tiles (logos from devicon.dev) + soft skills |
| `projects.js` | Projects, the Daktar AI internship project, **and** their details pages |
| `achievements.js` | Achievements/hackathons + certificates |

### Writing the long "details" text
Every experience and project has a `details` array (currently `["content. to add"]`). Each string is one paragraph:

```js
details: [
  "First paragraph…",
  "Second paragraph…",
  { heading: "Challenges", text: "What was hard and how I solved it…" },
],
```

Details pages:
- `/#/experience/<slug>` — e.g. `/#/experience/azai-labs`
- `/#/projects/<slug>` — e.g. `/#/projects/eduai`, `/#/projects/daktar-ai`

## Project structure

```
src/
├── components/
│   ├── ui/          shadcn/ui components (button, card, badge, separator, sheet)
│   ├── layout/      Navbar, Footer
│   ├── sections/    Hero, About, Experience, Education, Skills, Projects,
│   │                InternshipProject, Achievements, Certificates, Contact
│   └── shared/      SectionHeading, SmartImage, ProjectMedia, SocialIcons, …
├── data/            ← all your content
├── hooks/           use-section-nav (scroll to sections from any page)
├── lib/             utils (cn), asset (public paths), icons
├── pages/           Home, ExperienceDetail, ProjectDetail, NotFound
├── App.jsx          routes
├── main.jsx
└── index.css        Tailwind + shadcn theme (black/white tokens)
```

Section order is the same as the old portfolio:
Hero → About → Experience → Education → Skills → Projects → Internship Project → Achievements & Hackathons → Certificates → Contact.

Black sections use shadcn's dark tokens by adding `className="dark"` to the section — no custom colours.

### Adding more shadcn components
`components.json` is set up, so the CLI works:
```bash
npx shadcn@latest add dialog tabs tooltip
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Source: GitHub Actions**.

The app uses `HashRouter` and a relative `base`, so it works under any repo name with no extra config.

## Notes
- `.mov` videos only play in Chrome/Firefox if they are H.264-encoded. If a video doesn't play, convert it to `.mp4` (e.g. HandBrake) and update the path in `projects.js`.
- GitHub Pages file names are case-sensitive: `EduAi.MOV` and `EduAi.mov` are different files.
