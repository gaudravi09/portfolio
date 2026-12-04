import * as React from 'react';

/**
 * Follows a scroll container. `active` is the last of the given element ids
 * whose top has passed under the sticky nav, and `stuck` says whether the
 * container has scrolled away from its top.
 */
export function useScrollSpy<K extends string>(scrollRef: React.RefObject<HTMLElement | null>, ids: K[]) {
  const [active, setActive] = React.useState<K | null>(null);
  const [stuck, setStuck] = React.useState(false);
  // The ids as one string, so a new array with the same ids does not restart the effect.
  const idList = ids.join(',');

  React.useEffect(() => {
    const sc = scrollRef.current;
    if (!sc) return;
    const watched = idList ? (idList.split(',') as K[]) : [];
    const spy = () => {
      setStuck(sc.scrollTop > 8);
      const top = sc.getBoundingClientRect().top;
      let current: K | null = null;
      for (const id of watched) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top - top <= 140) current = id;
      }
      // at the very bottom the last section wins, even if it is too short to reach the nav
      if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4 && watched.length) current = watched[watched.length - 1];
      setActive(current);
    };
    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(spy);
    };
    schedule();
    sc.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      sc.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [scrollRef, idList]);

  return { active, stuck };
}
