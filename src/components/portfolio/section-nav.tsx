import * as React from "react"
import { ThemeToggle } from "./theme-toggle"

export type NavItem<K extends string> = { key: K; label: string }

type SectionNavProps<K extends string> = {
  items: NavItem<K>[]
  /** The section being read, which gets the pill. */
  active: K | null
  /** Whether the page has scrolled, which draws the nav's bottom border. */
  stuck: boolean
  onNavigate: (key: K) => void
  onTop: () => void
  onContact: (e: React.MouseEvent<HTMLElement>) => void
}

/** The sticky bar over the reading column: section links, the theme toggle and Contact Me. */
export function SectionNav<K extends string>({ items, active, stuck, onNavigate, onTop, onContact }: SectionNavProps<K>) {
  const linksRef = React.useRef<HTMLUListElement | null>(null)
  const pillRef = React.useRef<HTMLLIElement | null>(null)

  // Slide the pill under the active link, and keep it there when the bar resizes.
  React.useLayoutEffect(() => {
    const links = linksRef.current
    const pill = pillRef.current
    if (!links || !pill) return
    const place = () => {
      const link = links.querySelector<HTMLElement>('a[aria-current="true"]')
      pill.style.opacity = link ? "1" : "0"
      pill.style.width = (link?.offsetWidth ?? 0) + "px"
      pill.style.transform = "translateX(" + (link?.offsetLeft ?? 0) + "px)"
    }
    place()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(place)
    ro.observe(links)
    return () => ro.disconnect()
  }, [active])

  return (
    <nav className="spt-nav" data-stuck={stuck ? "" : undefined} aria-label="Sections">
      <button type="button" className="spt-mark" aria-label="Back to top" onClick={onTop}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="9.6" r="3.4" />
          <path d="M5.6 18.8c1.4-2.8 3.8-4.2 6.4-4.2s5 1.4 6.4 4.2" strokeLinecap="round" />
        </svg>
      </button>
      <ul className="spt-links" ref={linksRef}>
        <li ref={pillRef} className="spt-pill" aria-hidden="true" />
        {items.map((item) => (
          <li key={item.key}>
            <a
              href={"#" + item.key}
              aria-current={active === item.key ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.key)
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="spt-nav-end">
        <ThemeToggle />
        <button type="button" className="spt-btn spt-btn-dark spt-contact-btn" onClick={onContact} aria-label="Contact Me">
          <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round">
            <path d="M7 1.6c3 0 5.4 2 5.4 4.6S10 10.8 7 10.8c-.6 0-1.2-.1-1.8-.2L2.4 12l.7-2.4C2.1 8.7 1.6 7.5 1.6 6.2 1.6 3.6 4 1.6 7 1.6Z" />
          </svg>
          <span className="spt-cm-label">Contact Me</span>
        </button>
      </div>
    </nav>
  )
}
