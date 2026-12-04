import * as React from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { useRevealed } from '@/hooks/use-revealed';

type SectionProps = {
  /** Also the anchor the nav scrolls to. */
  id: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

/** A titled block of the reading column. It fades up the first time it scrolls into view. */
export function Section({ id, title, className, children }: SectionProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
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
