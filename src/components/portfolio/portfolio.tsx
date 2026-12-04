"use client"

// The portfolio — a whole one-page portfolio. A quiet
// paper page with a sticky profile sidebar (portrait, bio, a signature that
// writes itself, details, socials, a CV download) and a reading column: a
// line-drawn hero with little things orbiting the developer, About with key
// skills, an Experience timeline, Projects, Education, Skills by group and
// Contact.
//
// It is meant to be used, not just looked at. The nav follows the scroll and
// glides between sections. Click a key skill and the timeline lights up the
// roles that used it. Click the hero and it tells you what just shipped. The
// mail button copies your address, Contact Me opens a small compose sheet,
// and the moon flips the page dark. Everything is drawn here: no fonts, images
// or packages. Its styles live beside it in portfolio.css.
//
// Adapted from sidebar-portfolio-template by Kedhareswer Naidu
// (https://kedhar.pages.dev), MIT licensed.
import * as React from "react"
import Image from "next/image"
import { useNow } from "@/hooks/use-now"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { spanLabel } from "@/lib/dates"
import { signatureOf } from "@/lib/signature"
import { countRolesUsing, roleUses, sameSkill } from "@/lib/skills"
import type { Resume } from "@/types/resume"
import { HeroArt } from "./graphics/hero-art"
import { DetailIcon, DownloadIcon, SocialIcon } from "./graphics/icons"
import { LogoTile } from "./graphics/logo-tile"
import { Portrait } from "./graphics/portrait"
import "./portfolio.css"

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

/* ---------- component ---------- */

type Toast = { id: number; text: string }
type Quip = { id: number; text: string }
type Key = "about" | "experience" | "projects" | "education" | "skills" | "contact"

export default function Portfolio({
  name,
  role,
  bio,
  avatarSrc,
  details,
  socials,
  email,
  cvUrl,
  headline,
  tagline,
  heroQuips,
  about,
  keySkills,
  experience,
  projects,
  education,
  skills,
  contactTitle,
  contactText,
  timeZone,
  city,
}: Resume) {
  const uid = React.useId().replace(/:/g, "")
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const scrollRef = React.useRef(null as HTMLDivElement | null)
  const linksRef = React.useRef(null as HTMLUListElement | null)
  const artRef = React.useRef(null as HTMLDivElement | null)
  const openerRef = React.useRef(null as HTMLElement | null)
  const firstFieldRef = React.useRef(null as HTMLInputElement | null)
  const boost = React.useRef(0)
  const seq = React.useRef(0)
  const timers = React.useRef([] as number[])

  const reduced = useReducedMotion()
  const now = useNow()
  const [active, setActive] = React.useState(null as Key | null)
  const [stuck, setStuck] = React.useState(false)
  const [pill, setPill] = React.useState(null as { x: number; w: number } | null)
  const [focusSkill, setFocusSkill] = React.useState(null as string | null)
  const [openEdu, setOpenEdu] = React.useState(null as number | null)
  const [dialog, setDialog] = React.useState(false)
  const [draft, setDraft] = React.useState({ from: "", message: "" })
  const [toast, setToast] = React.useState(null as Toast | null)
  const [quips, setQuips] = React.useState([] as Quip[])
  const [sigRun, setSigRun] = React.useState(0)
  const [seen, setSeen] = React.useState({} as { [k: string]: boolean })

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const sig = React.useMemo(() => signatureOf(name), [name])
  const sections = (
    [
      ["about", "About", about.length > 0 || keySkills.length > 0],
      ["experience", "Experience", experience.length > 0],
      ["projects", "Projects", projects.length > 0],
      ["education", "Education", education.length > 0],
      ["skills", "Skills", skills.length > 0],
    ] as [Key, string, boolean][]
  ).filter((s) => s[2])
  const sid = (k: Key) => uid + "-" + k

  /* pending toasts and quips are dropped when the page goes away */
  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  /* scroll spy: the last section whose top has passed under the nav */
  const spy = React.useCallback(() => {
    const sc = scrollRef.current
    if (!sc) return
    setStuck(sc.scrollTop > 8)
    const top = sc.getBoundingClientRect().top
    let cur: Key | null = null
    for (const [k] of sections) {
      const el = document.getElementById(sid(k))
      if (el && el.getBoundingClientRect().top - top <= 140) cur = k
    }
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4 && sections.length) cur = sections[sections.length - 1][0]
    setActive(cur)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections.map((s) => s[0]).join(), uid])

  React.useEffect(() => {
    const sc = scrollRef.current
    if (!sc) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(spy)
    }
    spy()
    sc.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(raf)
      sc.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [spy])

  /* the pill under the active nav link */
  useIsoLayoutEffect(() => {
    const measure = () => {
      const a = linksRef.current?.querySelector<HTMLElement>('a[aria-current="true"]')
      setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : null)
    }
    measure()
    const el = rootRef.current
    if (!el || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [active])

  /* sections fade up as they scroll in */
  React.useEffect(() => {
    const sc = scrollRef.current
    if (!sc || reduced !== false || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).map((e) => (e.target as HTMLElement).dataset.reveal as string)
        if (hit.length) setSeen((s) => ({ ...s, ...Object.fromEntries(hit.map((h) => [h, true])) }))
      },
      { root: sc, threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    )
    sc.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [reduced, sections.length])

  /* dialog: focus in, Escape out, focus back */
  React.useEffect(() => {
    if (!dialog) return
    firstFieldRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [dialog])

  const say = (text: string) => {
    const id = ++seq.current
    setToast({ id, text })
    later(() => setToast((t) => (t && t.id === id ? null : t)), 2400)
  }

  const go = (k: Key) => {
    const sc = scrollRef.current
    const el = document.getElementById(sid(k))
    if (!sc || !el) return
    const y = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 56
    sc.scrollTo({ top: Math.max(0, y), behavior: reduced ? "auto" : "smooth" })
  }

  const copyEmail = () => {
    const done = () => say("Copied " + email)
    const fail = () => say(email)
    try {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(email).then(done, fail)
      else fail()
    } catch {
      fail()
    }
  }

  // The page is dark when <html> has the `dark` class. The root layout sets it
  // before first paint from this saved choice, or else from the system theme.
  const flipTheme = () => {
    const dark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {
      // storage is blocked: the choice lasts until the page is reloaded
    }
  }

  const openDialog = (e: React.MouseEvent<HTMLElement>) => {
    openerRef.current = e.currentTarget
    setDialog(true)
  }
  function closeDialog() {
    setDialog(false)
    openerRef.current?.focus()
  }

  const pickSkill = (s: string, jump: boolean) => {
    const next = focusSkill && sameSkill(focusSkill, s) ? null : s
    setFocusSkill(next)
    if (next && jump) later(() => go("experience"), 60)
  }

  const poke = () => {
    boost.current = 5
    if (!heroQuips.length) return
    const id = ++seq.current
    setQuips((q) => [...q.slice(-2), { id, text: heroQuips[id % heroQuips.length] }])
    later(() => setQuips((q) => q.filter((x) => x.id !== id)), 1800)
  }

  const onArtMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = artRef.current
    if (!el || reduced) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--spt-px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty("--spt-py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const onArtLeave = () => {
    artRef.current?.style.setProperty("--spt-px", "0")
    artRef.current?.style.setProperty("--spt-py", "0")
  }

  let clock = ""
  if (now) {
    try {
      clock = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone }).format(now)
    } catch {
      clock = ""
    }
  }

  const mailto =
    "mailto:" + email +
    "?subject=" + encodeURIComponent("Hello from " + (draft.from.trim() || "your portfolio")) +
    "&body=" + encodeURIComponent(draft.message)
  const reveal = (key: string) => ({ "data-reveal": key, "data-in": seen[key] ? "" : undefined, className: "spt-reveal" })
  const firstLogos = experience.slice(0, 3)

  return (
    <div ref={rootRef} className="spt-root" data-motion={reduced === false ? "on" : "off"}>
      <div className="spt-scroll" ref={scrollRef} aria-hidden={dialog || undefined}>
        <div className="spt-grid">
          {/* ---------- sidebar ---------- */}
          <aside className="spt-side" aria-label="Profile">
            <div className="spt-side-top">
              <div className="spt-avatar">
                {avatarSrc ? (
                  <Image src={avatarSrc} alt={name} width={76} height={76} />
                ) : (
                  <Portrait />
                )}
              </div>
              <div>
                <h2 className="spt-name spt-serif">{name}</h2>
                <p className="spt-role">{role}</p>
              </div>
            </div>
            <p className="spt-bio">{bio}</p>
            <button
              type="button"
              className="spt-sig"
              onClick={() => setSigRun((n) => n + 1)}
              aria-label={"Signature of " + name + ". Click to sign again."}
              title="Sign again"
            >
              <svg key={sigRun} viewBox={"0 0 " + sig.width + " 52"} width={sig.width * 1.25} height={65} aria-hidden="true">
                <path d={sig.d} pathLength={1} fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <hr className="spt-rule" />
            {details.length > 0 && (
              <ul className="spt-details">
                {details.map((d, i) => (
                  <li key={i}>
                    <DetailIcon icon={d.icon} />
                    {d.label}
                  </li>
                ))}
              </ul>
            )}
            <div className="spt-side-foot">
              {socials.length > 0 && (
                <ul className="spt-socials">
                  {socials.map((s, i) => (
                    <li key={i}>
                      <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                          <SocialIcon icon={s.icon} />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <div className="spt-actions">
                <a className="spt-btn spt-btn-dark" href={cvUrl} download target="_blank" rel="noreferrer">
                  <DownloadIcon />
                  Download CV
                </a>
                <button type="button" className="spt-btn spt-btn-soft" onClick={copyEmail} aria-label={"Copy " + email} title={"Copy " + email}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <SocialIcon icon="mail" />
                  </svg>
                </button>
              </div>
            </div>
          </aside>

          {/* ---------- reading column ---------- */}
          <div className="spt-main">
            <nav className="spt-nav" data-stuck={stuck ? "" : undefined} aria-label="Sections">
              <button
                type="button"
                className="spt-mark"
                aria-label="Back to top"
                onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6}>
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="9.6" r="3.4" />
                  <path d="M5.6 18.8c1.4-2.8 3.8-4.2 6.4-4.2s5 1.4 6.4 4.2" strokeLinecap="round" />
                </svg>
              </button>
              <ul className="spt-links" ref={linksRef}>
                <li className="spt-pill" aria-hidden="true" style={{ width: pill?.w ?? 0, transform: "translateX(" + (pill?.x ?? 0) + "px)", opacity: pill ? 1 : 0 }} />
                {sections.map(([k, label]) => (
                  <li key={k}>
                    <a
                      href={"#" + sid(k)}
                      aria-current={active === k ? "true" : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        go(k)
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="spt-nav-end">
                <button type="button" className="spt-theme" onClick={flipTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
                  <svg className="spt-moon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round">
                    <path d="M13.4 9.8A5.6 5.6 0 0 1 6.2 2.6a5.6 5.6 0 1 0 7.2 7.2Z" />
                  </svg>
                  <svg className="spt-sun" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
                    <circle cx="8" cy="8" r="3" />
                    <path d="M8 1.4v1.4M8 13.2v1.4M1.4 8h1.4M13.2 8h1.4M3.3 3.3l1 1M11.7 11.7l1 1M3.3 12.7l1-1M11.7 4.3l1-1" />
                  </svg>
                </button>
                <button type="button" className="spt-btn spt-btn-dark spt-contact-btn" onClick={openDialog} aria-label="Contact Me">
                  <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round">
                    <path d="M7 1.6c3 0 5.4 2 5.4 4.6S10 10.8 7 10.8c-.6 0-1.2-.1-1.8-.2L2.4 12l.7-2.4C2.1 8.7 1.6 7.5 1.6 6.2 1.6 3.6 4 1.6 7 1.6Z" />
                  </svg>
                  <span className="spt-cm-label">Contact Me</span>
                </button>
              </div>
            </nav>

            <div className="spt-col">
              {/* hero */}
              <header className="spt-hero">
                <div
                  ref={artRef}
                  className="spt-art-wrap"
                  role="button"
                  tabIndex={0}
                  aria-label="Say hi to the illustration"
                  onClick={poke}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      poke()
                    }
                  }}
                  onPointerMove={onArtMove}
                  onPointerLeave={onArtLeave}
                >
                  <HeroArt animate={reduced === false} boostRef={boost} />
                  {quips.map((q) => (
                    <span key={q.id} className="spt-quip" aria-hidden="true">
                      {q.text}
                    </span>
                  ))}
                </div>
                <h1 className="spt-h1 spt-serif">{headline}</h1>
                <p className="spt-tagline">{tagline}</p>
                {experience.length > 0 && (
                  <button type="button" className="spt-cta" onClick={() => go("experience")}>
                    <span className="spt-stack">
                      {firstLogos.map((co, i) => (
                        <LogoTile key={i} logo={co.logo} name={co.company} size={20} round />
                      ))}
                    </span>
                    View Experience
                    <svg className="spt-cta-arrow" viewBox="0 0 14 14" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
                    </svg>
                  </button>
                )}
              </header>

              {/* about */}
              {sections.some((s) => s[0] === "about") && (
                <section id={sid("about")} aria-labelledby={sid("about") + "-h"} className="spt-sec">
                  <div {...reveal("about")}>
                    <h2 id={sid("about") + "-h"} className="spt-h2 spt-serif">
                      About
                    </h2>
                    {about.map((p, i) => (
                      <p key={i} className="spt-p">
                        {p}
                      </p>
                    ))}
                    {keySkills.length > 0 && (
                      <>
                        <p className="spt-label">Key skills:</p>
                        <ul className="spt-chips">
                          {keySkills.map((s) => {
                            const n = countRolesUsing(experience, s)
                            const on = !!focusSkill && sameSkill(focusSkill, s)
                            return (
                              <li key={s}>
                                <button
                                  type="button"
                                  className="spt-chip"
                                  aria-pressed={on}
                                  onClick={() => pickSkill(s, n > 0)}
                                  title={n ? "Show the " + n + (n === 1 ? " role" : " roles") + " that used this" : undefined}
                                >
                                  {s}
                                  {on && n > 0 && <i>{n}</i>}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </>
                    )}
                  </div>
                </section>
              )}

              {/* experience */}
              {experience.length > 0 && (
                <section id={sid("experience")} aria-labelledby={sid("experience") + "-h"} className="spt-sec">
                  <div {...reveal("experience")}>
                    <h2 id={sid("experience") + "-h"} className="spt-h2 spt-serif">
                      Experience
                    </h2>
                    {focusSkill && (
                      <p className="spt-filter" role="status">
                        <span>
                          Highlighting roles with <b>{focusSkill}</b>
                        </span>
                        <button type="button" onClick={() => setFocusSkill(null)}>
                          Clear
                        </button>
                      </p>
                    )}
                    <ol className="spt-tl">
                      {experience.map((co, ci) => (
                        <li key={ci} className="spt-co" data-multi={co.roles.length > 1 ? "" : undefined}>
                          <LogoTile logo={co.logo} name={co.company} />
                          <div className="spt-roles">
                            {co.roles.map((r, ri) => {
                              const hit = focusSkill ? roleUses(r, focusSkill) : false
                              return (
                                <article key={ri} className="spt-role" data-hit={hit ? "" : undefined} data-dim={focusSkill && !hit ? "" : undefined}>
                                  <div className="spt-role-head">
                                    <div>
                                      <h3 className="spt-serif">{r.title}</h3>
                                      <p className="spt-meta">
                                        {co.company}
                                        {r.client && (
                                          <>
                                            <span aria-hidden="true">•</span>
                                            Client:{" "}
                                            {r.client.href ? (
                                              <a href={r.client.href} target="_blank" rel="noreferrer">
                                                {r.client.name}
                                              </a>
                                            ) : (
                                              r.client.name
                                            )}
                                          </>
                                        )}
                                      </p>
                                    </div>
                                    <p className="spt-date">
                                      {r.start} – {r.end}
                                      <small>{now ? spanLabel(r.start, r.end, now) : ""}</small>
                                    </p>
                                  </div>
                                  {r.summary && <p className="spt-p">{r.summary}</p>}
                                  {r.highlights && r.highlights.length > 0 && (
                                    <ul className="spt-bul">
                                      {r.highlights.map((h, hi) => (
                                        <li key={hi}>{h}</li>
                                      ))}
                                    </ul>
                                  )}
                                  {r.skills && r.skills.length > 0 && (
                                    <ul className="spt-tags" aria-label="Skills used">
                                      {r.skills.map((s) => (
                                        <li key={s}>
                                          <button type="button" aria-pressed={!!focusSkill && sameSkill(focusSkill, s)} onClick={() => pickSkill(s, false)}>
                                            {s}
                                          </button>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </article>
                              )
                            })}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              )}

              {/* projects */}
              {projects.length > 0 && (
                <section id={sid("projects")} aria-labelledby={sid("projects") + "-h"} className="spt-sec">
                  <div {...reveal("projects")}>
                    <h2 id={sid("projects") + "-h"} className="spt-h2 spt-serif">
                      Projects
                    </h2>
                    <ul className="spt-cards">
                      {projects.map((pr, i) => (
                        <li key={i} className="spt-card">
                          <LogoTile logo={pr.logo} name={pr.name} />
                          <div>
                            <h3 className="spt-serif">{pr.name}</h3>
                            <p className="spt-meta">
                              {pr.kind}
                              {pr.links?.map((l) => (
                                <React.Fragment key={l.href}>
                                  <span aria-hidden="true">•</span>
                                  <a href={l.href} target="_blank" rel="noreferrer">
                                    {l.label}
                                  </a>
                                </React.Fragment>
                              ))}
                            </p>
                            {pr.highlights && pr.highlights.length > 0 && (
                              <ul className="spt-bul">
                                {pr.highlights.map((h, hi) => (
                                  <li key={hi}>{h}</li>
                                ))}
                              </ul>
                            )}
                            {pr.tech && pr.tech.length > 0 && (
                              <ul className="spt-tags" aria-label="Built with">
                                {pr.tech.map((t) => (
                                  <li key={t}>
                                    <span>{t}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {/* education */}
              {education.length > 0 && (
                <section id={sid("education")} aria-labelledby={sid("education") + "-h"} className="spt-sec">
                  <div {...reveal("education")}>
                    <h2 id={sid("education") + "-h"} className="spt-h2 spt-serif">
                      Education
                    </h2>
                    <ul className="spt-cards">
                      {education.map((s, i) => {
                        const open = openEdu === i
                        const fold = uid + "-edu-" + i
                        return (
                          <li key={i} className="spt-card">
                            <LogoTile logo={s.logo} name={s.school} />
                            <div>
                              <div className="spt-role-head">
                                <div>
                                  <h3 className="spt-serif">{s.degree}</h3>
                                  <p className="spt-meta">{s.school}</p>
                                </div>
                                <p className="spt-date">
                                  {s.start} – {s.end}
                                  <small>{now ? spanLabel(s.start, s.end, now) : ""}</small>
                                </p>
                              </div>
                              {s.summary && <p className="spt-p">{s.summary}</p>}
                              {s.notes && s.notes.length > 0 && (
                                <>
                                  <div className="spt-fold" id={fold} data-open={open ? "" : undefined}>
                                    <div>
                                      <ul className="spt-bul">
                                        {s.notes.map((n, ni) => (
                                          <li key={ni}>{n}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                  <button type="button" className="spt-more" aria-expanded={open} aria-controls={fold} onClick={() => setOpenEdu(open ? null : i)}>
                                    {open ? "Less" : "Highlights"}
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
                  </div>
                </section>
              )}

              {/* skills */}
              {skills.length > 0 && (
                <section id={sid("skills")} aria-labelledby={sid("skills") + "-h"} className="spt-sec">
                  <div {...reveal("skills")}>
                    <h2 id={sid("skills") + "-h"} className="spt-h2 spt-serif">
                      Skills
                    </h2>
                    <dl className="spt-groups">
                      {skills.map((g) => (
                        <div key={g.name} className="spt-group">
                          <dt>{g.name}</dt>
                          <dd>
                            <ul className="spt-pills">
                              {g.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </section>
              )}

              {/* contact */}
              <section id={sid("contact")} aria-labelledby={sid("contact") + "-h"} className="spt-sec spt-contact">
                <div {...reveal("contact")}>
                  <h2 id={sid("contact") + "-h"} className="spt-h2 spt-serif">
                    {contactTitle}
                  </h2>
                  <p className="spt-p">{contactText}</p>
                  <div className="spt-mailrow">
                    <button type="button" className="spt-email" onClick={copyEmail}>
                      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                        <SocialIcon icon="mail" />
                      </svg>
                      {email}
                      <span className="spt-copy">Copy</span>
                    </button>
                    <button type="button" className="spt-btn spt-btn-dark" onClick={openDialog}>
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
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {dialog && (
        <div
          className="spt-overlay"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) closeDialog()
          }}
        >
          <div className="spt-dialog" role="dialog" aria-modal="true" aria-labelledby={uid + "-dlg"}>
            <div className="spt-dialog-head">
              <div>
                <h2 id={uid + "-dlg"} className="spt-serif">
                  Say hello
                </h2>
                <p className="spt-p" style={{ margin: "4px 0 0" }}>
                  This opens a draft to {email} in your mail app.
                </p>
              </div>
              <button type="button" className="spt-x" onClick={closeDialog} aria-label="Close">
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
                  <path d="m2.5 2.5 7 7M9.5 2.5l-7 7" />
                </svg>
              </button>
            </div>
            <label className="spt-field">
              Your name
              <input ref={firstFieldRef} value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} placeholder="Jane from Acme" />
            </label>
            <label className="spt-field">
              Message
              <textarea
                rows={4}
                value={draft.message}
                onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                placeholder="Hi! We're building…"
              />
            </label>
            <div className="spt-dialog-actions">
              <button type="button" className="spt-btn spt-btn-soft" onClick={copyEmail}>
                Copy email
              </button>
              <a className="spt-btn spt-btn-dark" href={mailto} onClick={() => later(closeDialog, 150)}>
                Open draft
              </a>
            </div>
          </div>
        </div>
      )}

      <div aria-live="polite" className="spt-sr">
        {toast?.text}
      </div>
      {toast && (
        <div key={toast.id} className="spt-toast" aria-hidden="true">
          <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 7.4 2.6 2.6L11 4.4" />
          </svg>
          {toast.text}
        </div>
      )}
    </div>
  )
}
