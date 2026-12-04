export type DetailIconName = "pin" | "briefcase" | "spark"
export type SocialIconName = "linkedin" | "github" | "stackoverflow" | "mail"
export type GlyphName = "cap" | "cube"

export type Detail = { icon: DetailIconName; label: string }
export type Social = { label: string; href: string; icon: SocialIconName }
/** A company, project or school mark: a coloured tile with a drawn glyph, or its initial. */
export type Logo = { color: string; glyph?: GlyphName; text?: string }
export type Role = {
  title: string
  /** Who the work was for, shown after the company name and linked when there is an `href`. */
  client?: { name: string; href?: string }
  /** "Jan 2025", "2021" or "Present". */
  start: string
  end: string
  summary?: string
  highlights?: string[]
  /** Match `keySkills` labels so the About chips can light this role up. */
  skills?: string[]
}
export type Company = { company: string; logo?: Logo; roles: Role[] }
export type Project = {
  name: string
  /** What sort of project it is, e.g. "Open Source". */
  kind: string
  links?: { label: string; href: string }[]
  highlights?: string[]
  /** The stack, shown as tags. */
  tech?: string[]
  logo?: Logo
}
export type School = {
  school: string
  degree: string
  start: string
  end: string
  summary?: string
  notes?: string[]
  logo?: Logo
}
export type SkillGroup = { name: string; items: string[] }

/** Everything the portfolio page shows. The content itself is in src/data/resume.ts. */
export interface Resume {
  name: string
  role: string
  bio: string
  /** A photo in /public, e.g. "/me.jpg". Without one, an illustrated portrait is drawn. */
  avatarSrc?: string
  details: Detail[]
  socials: Social[]
  email: string
  /** The CV behind Download CV, e.g. a PDF in /public. */
  cvUrl: string
  headline: string
  tagline: string
  /** What floats up when the hero drawing is clicked. */
  heroQuips: string[]
  about: string[]
  keySkills: string[]
  experience: Company[]
  projects: Project[]
  education: School[]
  skills: SkillGroup[]
  contactTitle: string
  contactText: string
  /** IANA zone for the local-time line in Contact, e.g. "Asia/Kolkata". */
  timeZone: string
  city: string
}
