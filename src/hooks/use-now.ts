import * as React from 'react';

function subscribe(notify: () => void) {
  const tick = window.setInterval(notify, 30000);
  return () => clearInterval(tick);
}

/**
 * The current time, to the minute. It is null while the page is rendered on
 * the server, so the first client render matches it.
 */
export function useNow(): Date | null {
  const minute = React.useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 60000),
    () => null
  );
  return React.useMemo(() => (minute === null ? null : new Date(minute * 60000)), [minute]);
}
