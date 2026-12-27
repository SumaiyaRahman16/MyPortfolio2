// Renders the long "details" text of a project / experience.
// In the data files, `details` is an array of paragraphs.
// You can also use { heading: "...", text: "..." } objects for sub-sections.
export function DetailContent({ details = [] }) {
  return (
    <div className="space-y-5">
      {details.map((d, i) =>
        typeof d === "string" ? (
          <p key={i} className="text-muted-foreground leading-relaxed">
            {d}
          </p>
        ) : (
          <div key={i} className="space-y-2">
            <h3 className="text-xl font-bold">{d.heading}</h3>
            <p className="text-muted-foreground leading-relaxed">{d.text}</p>
          </div>
        )
      )}
    </div>
  )
}
