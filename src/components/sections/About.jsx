
// import { Mail, MapPin, Phone } from "lucide-react"

// import { SmartImage } from "@/components/shared/SmartImage"
// import { profile } from "@/data/profile"
// import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
// import { cn } from "@/lib/utils"

// export function About() {
//   const contacts = [
//     { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
//     { icon: MapPin, text: profile.location },
//     { icon: Phone, text: profile.phone, href: `tel:${profile.phone}` },
//   ]

//   return (
//     <section
//       id="about"
//       className="container relative isolate mx-auto scroll-mt-16 overflow-hidden px-6 py-20"
//     >
//       {/* Background */}
//       <AnimatedGridPattern
//         numSquares={100}
//         maxSpeed={1.5}
//         className={cn(
//           "pointer-events-none absolute inset-0 z-0 h-full w-full opacity-40",
//           "[mask-image:linear-gradient(to_bottom,transparent,white_15%,white_85%,transparent)]",
//         )}
//       />

//       {/* Main Content */}
//       <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">

//         {/* Illustration */}
//         <div className="flex w-full justify-center">
//           <div className="relative w-full max-w-sm border-2 border-foreground p-4">
//             <SmartImage
//               src={profile.illustrations.about}
//               alt="About illustration"
//               className="h-80 w-full object-contain sm:h-96"
//             />
//           </div>
//         </div>

//         {/* About Content */}
//         <div className="flex flex-col space-y-6">
//           <h2 className="text-3xl tracking-tight md:text-5xl">
//             <span className="font-light">About </span>
//             <span className="font-extrabold">Me</span>
//           </h2>

//           <div className="space-y-4">
//             {profile.about.map((p, i) => (
//               <p
//                 key={i}
//                 className="text-muted-foreground leading-relaxed"
//               >
//                 {p}
//               </p>
//             ))}
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-3 sm:gap-4">
//             {profile.stats.map((s) => (
//               <div
//                 key={s.label}
//                 className="group rounded-md border-2 border-foreground p-3 text-center transition-colors hover:bg-foreground hover:text-background sm:p-4"
//               >
//                 <div className="text-2xl font-extrabold md:text-3xl">
//                   {s.value}
//                 </div>
//                 <div className="text-xs text-muted-foreground transition-colors group-hover:text-background/70 sm:text-sm">
//                   {s.label}
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Contact Information */}
//           <ul className="space-y-3">
//             {contacts.map(({ icon: Icon, text, href }) => (
//               <li
//                 key={text}
//                 className="flex min-w-0 items-center gap-3"
//               >
//                 <span className="grid size-9 shrink-0 place-items-center rounded-md bg-foreground text-background">
//                   <Icon className="size-4" />
//                 </span>

//                 {href ? (
//                   <a
//                     href={href}
//                     className="min-w-0 break-all transition-colors hover:underline"
//                   >
//                     {text}
//                   </a>
//                 ) : (
//                   <span className="min-w-0">{text}</span>
//                 )}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </section>
//   )
// }
import { Mail, MapPin, Phone } from "lucide-react"

import { SmartImage } from "@/components/shared/SmartImage"
import { profile } from "@/data/profile"

export function About() {
  const contacts = [
    { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, text: profile.location },
    { icon: Phone, text: profile.phone, href: `tel:${profile.phone}` },
  ]

  return (
    <section id="about" className="container mx-auto scroll-mt-16 px-6 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
        {/* Illustration in a frame (like the reference) */}
        <div className="mx-auto w-full max-w-sm">
          <div className="border-foreground relative border-2 p-4">
            <SmartImage src={profile.illustrations.about} alt="About illustration" className="h-96 w-full object-contain" />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl tracking-tight md:text-5xl">
            <span className="font-light">About </span>
            <span className="font-extrabold">Me</span>
          </h2>

          {profile.about.map((p, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed">
              {p}
            </p>
          ))}

          <div className="grid grid-cols-3 gap-4">
            {profile.stats.map((s) => (
              <div
                key={s.label}
                className="border-foreground hover:bg-foreground hover:text-background group rounded-md border-2 p-4 text-center transition-colors"
              >
                <div className="text-2xl font-extrabold md:text-3xl">{s.value}</div>
                <div className="text-muted-foreground group-hover:text-background/70 text-xs md:text-sm">{s.label}</div>
              </div>
            ))}
          </div>

          <ul className="space-y-3">
            {contacts.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="bg-foreground text-background grid size-9 place-items-center rounded-md">
                  <Icon className="size-4" />
                </span>
                {href ? (
                  <a href={href} className="hover:underline">
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
