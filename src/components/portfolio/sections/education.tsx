import * as React from "react"
import type { School } from "@/types/resume"
import { LogoTile } from "../graphics/logo-tile"
import { DateRange } from "./date-range"
import { Section } from "./section"

export function Education({ id, education }: { id: string; education: School[] }) {
  const foldId = React.useId()
  // one school's notes are open at a time
  const [open, setOpen] = React.useState<number | null>(null)

  return (
    <Section id={id} title="Education">
      <ul className="spt-cards">
        {education.map((school, i) => {
          const isOpen = open === i
          const fold = foldId + "-" + i
          return (
            <li key={i} className="spt-card">
              <LogoTile logo={school.logo} name={school.school} />
              <div>
                <div className="spt-role-head">
                  <div>
                    <h3 className="spt-serif">{school.degree}</h3>
                    <p className="spt-meta">{school.school}</p>
                  </div>
                  <DateRange start={school.start} end={school.end} />
                </div>
                {school.summary && <p className="spt-p">{school.summary}</p>}
                {school.notes && school.notes.length > 0 && (
                  <>
                    <div className="spt-fold" id={fold} data-open={isOpen ? "" : undefined}>
                      <div>
                        <ul className="spt-bul">
                          {school.notes.map((note, ni) => (
                            <li key={ni}>{note}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <button type="button" className="spt-more" aria-expanded={isOpen} aria-controls={fold} onClick={() => setOpen(isOpen ? null : i)}>
                      {isOpen ? "Less" : "Highlights"}
                      <svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
                        <path d="m2 3.5 3 3 3-3" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
