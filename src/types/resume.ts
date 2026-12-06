export type GlyphName = 'cap' | 'cube';
export type DetailIconName = 'pin' | 'briefcase' | 'spark';
export type SocialIconName = 'linkedin' | 'github' | 'stackoverflow' | 'mail';

export type Detail = { icon: DetailIconName; label: string };
export type Social = { label: string; href: string; icon: SocialIconName };

/**
 * A company, project or school mark: a coloured tile with a logo image, a drawn glyph, or its initial.
 * `src` is an image in /public, e.g. "/logos/acme.svg". It wins over `glyph` and `text`.
 */
export type Logo = { color: string; src?: string; glyph?: GlyphName; text?: string };
export type Role = {
  title: string;
  /** Who the work was for, shown after the company name and linked when there is an `href`. */
  client?: { name: string; href?: string; logo?: Logo };
  /** "Jan 2025", "2021" or "Present". */
  start: string;
  end: string;
  summary?: string;
  highlights?: string[];
  /** Match `keySkills` labels so the About chips can light this role up. */
  skills?: string[];
};

export type Company = { company: string; logo?: Logo; roles: Role[] };
export type Project = {
  name: string;
  /** What sort of project it is, e.g. "Open Source". */
  kind: string;
  links?: { label: string; href: string }[];
  highlights?: string[];
  /** The stack, shown as tags. */
  tech?: string[];
  logo?: Logo;
};

export type School = {
  school: string;
  degree: string;
  start: string;
  end: string;
  summary?: string;
  notes?: string[];
  logo?: Logo;
};

export type SkillGroup = { name: string; items: string[] };

/** Everything the portfolio page shows. The content itself is in src/data/resume.ts. */
/** One pen stroke of the signature. */
export interface SignatureStroke {
  /** SVG path data along the centre of the stroke, from where the pen lands to where it lifts. */
  d: string;
  /** Pen thickness, in the drawing's own units. */
  width: number;
  /** How long the stroke takes to write. */
  seconds: number;
}

/** A handwritten signature as pen strokes, in the order they are written. */
export interface SignatureArt {
  width: number;
  height: number;
  strokes: SignatureStroke[];
}

export interface Resume {
  name: string;
  role: string;
  bio: string;
  /** A photo in /public, e.g. "/me.jpg". Without one, an illustrated portrait is drawn. */
  avatarSrc?: string;
  /** The signature under the bio. Left out, none is shown. */
  signature?: SignatureArt;
  details: Detail[];
  socials: Social[];
  email: string;
  /** The CV behind Download CV, e.g. a PDF in /public. */
  cvUrl: string;
  headline: string;
  tagline: string;
  /** What floats up when the hero drawing is clicked. */
  heroQuips: string[];
  about: string[];
  keySkills: string[];
  experience: Company[];
  projects: Project[];
  education: School[];
  skills: SkillGroup[];
  contactTitle: string;
  contactText: string;
  /** IANA zone for the local-time line in Contact, e.g. "Asia/Kolkata". */
  timeZone: string;
  city: string;
}
