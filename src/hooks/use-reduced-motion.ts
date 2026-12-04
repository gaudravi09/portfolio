import * as React from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(notify: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', notify);
  return () => mq.removeEventListener('change', notify);
}

/**
 * Whether the visitor asked for reduced motion. It is null while the page is
 * rendered on the server, so the first client render matches it and the real
 * answer arrives right after.
 */
export function useReducedMotion(): boolean | null {
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => null
  );
}
