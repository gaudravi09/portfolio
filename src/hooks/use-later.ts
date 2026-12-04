import * as React from 'react';

/** A setTimeout whose pending calls are dropped when the component unmounts. */
export function useLater(): (fn: () => void, ms: number) => void {
  const timers = React.useRef<number[]>([]);

  React.useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  return React.useCallback((fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
}
