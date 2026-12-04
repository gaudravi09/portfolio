import * as React from 'react';

/** Becomes true, and stays true, once the element has scrolled into view. */
export function useRevealed(ref: React.RefObject<HTMLElement | null>, enabled: boolean): boolean {
  const [revealed, setRevealed] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setRevealed(true);
        io.disconnect();
      },
      // Any part of it, once clear of the bottom edge. A share of its height
      // would never be met by a section much taller than a small screen.
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled]);

  return revealed;
}
