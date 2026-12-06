import * as React from 'react';
import { Icon } from '@/components/icons';
import { useLater } from '@/hooks/use-later';
import type { Company } from '@/types/resume';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { HeroArt } from '@/components/portfolio/graphics/hero-art';
import { LogoTile } from '@/components/portfolio/graphics/logo-tile';

type Quip = { id: number; text: string };

type HeroProps = {
  headline: string;
  tagline: string;
  /** What floats up from the drawing, on its own every few seconds and when it is clicked. */
  quips: string[];
  /** Their logos, and those of the clients worked for, sit on the View Experience button. */
  companies: Company[];
  onViewExperience: () => void;
};

/** The top of the page: the drawing, the headline and the way into Experience. */
export function Hero({ headline, tagline, quips: lines, companies, onViewExperience }: HeroProps) {
  const later = useLater();
  const seq = React.useRef(0);
  const boostRef = React.useRef(0);
  const reduced = useReducedMotion();
  const [quips, setQuips] = React.useState<Quip[]>([]);
  const artRef = React.useRef<HTMLDivElement | null>(null);

  // The marks on the button: each company, then the clients that have a logo.
  const marks = companies
    .flatMap((co) => [
      { logo: co.logo, name: co.company },
      ...co.roles.flatMap((role) => (role.client?.logo ? [{ logo: role.client.logo, name: role.client.name }] : []))
    ])
    .slice(0, 5);

  // Floats the next quip out of the laptop.
  const showQuip = React.useCallback(() => {
    if (!lines.length) return;
    const id = ++seq.current;
    setQuips((q) => [...q.slice(-2), { id, text: lines[id % lines.length] }]);
    later(() => setQuips((q) => q.filter((x) => x.id !== id)), 1800);
  }, [lines, later]);

  // A click spins the orbits up as well.
  const poke = () => {
    boostRef.current = 5;
    showQuip();
  };

  // Without a click, a quip floats out every few seconds, except for visitors who
  // prefer less motion, and while the tab is in the background.
  React.useEffect(() => {
    if (reduced !== false) return;
    const first = setTimeout(showQuip, 1200);
    const every = setInterval(() => {
      if (!document.hidden) showQuip();
    }, 3600);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [reduced, showQuip]);

  // The floating icons drift with the pointer, through two CSS variables.
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = artRef.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--spt-px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--spt-py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  const onPointerLeave = () => {
    artRef.current?.style.setProperty('--spt-px', '0');
    artRef.current?.style.setProperty('--spt-py', '0');
  };

  return (
    <header className="spt-hero">
      <div
        ref={artRef}
        tabIndex={0}
        role="button"
        onClick={poke}
        className="spt-art-wrap"
        aria-label="Say hi to the illustration"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            poke();
          }
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <HeroArt animate={reduced === false} boostRef={boostRef} />
        {quips.map((q) => (
          <span key={q.id} className="spt-quip" aria-hidden="true">
            {q.text}
          </span>
        ))}
      </div>

      <h2 className="spt-h1 spt-serif">{headline}</h2>

      <p className="spt-tagline">{tagline}</p>

      {companies.length > 0 && (
        <button type="button" className="spt-cta" onClick={onViewExperience}>
          <span className="spt-stack">
            {marks.map((mark, i) => (
              <LogoTile key={i} logo={mark.logo} name={mark.name} size={20} round />
            ))}
          </span>
          View Experience
          <Icon name="arrow-right" size={13} className="spt-cta-arrow" />
        </button>
      )}
    </header>
  );
}
