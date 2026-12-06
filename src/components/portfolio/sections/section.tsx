import * as React from 'react';
import { useRevealed } from '@/hooks/use-revealed';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

type SectionProps = {
  /** Also the anchor the nav scrolls to. */
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

/** A titled block of the reading column. It fades up the first time it scrolls into view. */
export function Section({ id, title, className, children }: SectionProps) {
  const reduced = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const revealed = useRevealed(ref, reduced === false);

  return (
    <section id={id} aria-labelledby={id + '-h'} className={className ? 'spt-sec ' + className : 'spt-sec'}>
      <div ref={ref} className="spt-reveal" data-in={revealed ? '' : undefined}>
        <h2 id={id + '-h'} className="spt-h2 spt-serif">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
