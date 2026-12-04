import type * as React from "react"
import { useNow } from "@/hooks/use-now"
import { localTime } from "@/lib/dates"
import { SocialIcon } from "../graphics/icons"
import { Section } from "./section"

type ContactProps = {
  id: string
  title: string
  text: string
  email: string
  /** For the copyright line. */
  name: string
  city: string
  timeZone: string
  onCopyEmail: () => void
  onContact: (e: React.MouseEvent<HTMLElement>) => void
}

/** The last section, which also carries the page footer. */
export function Contact({ id, title, text, email, name, city, timeZone, onCopyEmail, onContact }: ContactProps) {
  const now = useNow()
  const clock = now ? localTime(now, timeZone) : ""

  return (
    <Section id={id} title={title} className="spt-contact">
      <p className="spt-p">{text}</p>
      <div className="spt-mailrow">
        <button type="button" className="spt-email" onClick={onCopyEmail}>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <SocialIcon icon="mail" />
          </svg>
          {email}
          <span className="spt-copy">Copy</span>
        </button>
        <button type="button" className="spt-btn spt-btn-dark" onClick={onContact}>
          Contact Me
        </button>
      </div>
      <footer className="spt-foot">
        <span>
          © {now ? now.getFullYear() : ""} {name}
        </span>
        {clock && (
          <span>
            {city ? city + " · " : ""}
            {clock} local time
          </span>
        )}
      </footer>
    </Section>
  )
}
