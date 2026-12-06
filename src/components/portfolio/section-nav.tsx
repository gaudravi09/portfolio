import Image from 'next/image';
import * as React from 'react';
import { Icon } from '@/components/icons';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';

export type NavItem<K extends string> = { key: K; label: string };

type SectionNavProps<K extends string> = {
  items: NavItem<K>[];
  /** The section being read, which gets the pill. */
  active: K | null;
  /** Whether the page has scrolled, which draws the nav's bottom border. */
  stuck: boolean;
  /** A photo for the back-to-top button, in place of its icon. */
  photoSrc?: string;
  onNavigate: (key: K) => void;
  onTop: () => void;
  onContact: (e: React.MouseEvent<HTMLElement>) => void;
};

/** Scrolls the link bar sideways, just enough to show `link` in full with a little room beside it. */
function revealLink(links: HTMLElement, link: HTMLElement) {
  const room = 24;
  const left = link.offsetLeft - room;
  const right = link.offsetLeft + link.offsetWidth + room - links.clientWidth;
  const target = left < links.scrollLeft ? left : right > links.scrollLeft ? right : null;
  if (target === null) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  links.scrollTo({ left: Math.max(0, target), behavior: calm ? 'auto' : 'smooth' });
}

/** The sticky bar over the reading column: section links, the theme toggle and Contact Me. */
export function SectionNav<K extends string>({ items, active: spied, stuck, photoSrc, onNavigate, onTop, onContact }: SectionNavProps<K>) {
  const pillRef = React.useRef<HTMLLIElement | null>(null);
  const linksRef = React.useRef<HTMLUListElement | null>(null);

  // After a click the page scrolls past the sections in between. Those must not
  // take the pill, so the clicked link holds it until the page arrives.
  const [clicked, setClicked] = React.useState<K | null>(null);
  const active = clicked ?? spied;
  React.useEffect(() => {
    if (clicked === null) return;
    // Let go as soon as the page arrives. A short last section never becomes the
    // spied one, so do not wait forever either.
    const timer = setTimeout(() => setClicked(null), spied === clicked ? 0 : 1500);
    return () => clearTimeout(timer);
  }, [clicked, spied]);

  // Slide the pill under the active link, and keep it there when the bar resizes.
  React.useLayoutEffect(() => {
    const pill = pillRef.current;
    const links = linksRef.current;
    if (!links || !pill) return;

    const place = () => {
      const link = links.querySelector<HTMLElement>('a[aria-current="true"]');
      pill.style.opacity = link ? '1' : '0';
      pill.style.width = (link?.offsetWidth ?? 0) + 'px';
      pill.style.transform = 'translateX(' + (link?.offsetLeft ?? 0) + 'px)';
    };

    place();
    // Keep the active link in view when the bar is narrower than all the links.
    const current = links.querySelector<HTMLElement>('a[aria-current="true"]');
    if (current) revealLink(links, current);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(place);
    ro.observe(links);
    return () => ro.disconnect();
  }, [active]);

  return (
    <nav className="spt-nav" data-stuck={stuck ? '' : undefined} aria-label="Sections">
      <button type="button" className="spt-mark" aria-label="Back to top" onClick={onTop}>
        {photoSrc ? <Image src={photoSrc} alt="" width={56} height={56} /> : <Icon name="user" />}
      </button>

      <ul className="spt-links" ref={linksRef}>
        <li ref={pillRef} className="spt-pill" aria-hidden="true" />
        {items.map((item) => (
          <li key={item.key}>
            <a
              href={'#' + item.key}
              aria-current={active === item.key ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                setClicked(item.key);
                onNavigate(item.key);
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
          <Icon name="chat" size={13} />
          <span className="spt-cm-label">Contact Me</span>
        </button>
      </div>
    </nav>
  );
}
