import * as React from 'react';
import type { SignatureArt } from '@/types/resume';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/** How wide the signature is drawn, in pixels. */
const WIDTH = 190;
/** Seconds before the pen starts, and between one stroke and the next. */
const START = 0.3;
const PEN_LIFT = 0.07;
/** Seconds the finished signature stays before it is written again. */
const HOLD = 3.5;

/** The signature under the bio. It writes itself stroke by stroke, then again and again. */
export function Signature({ name, art }: { name: string; art: SignatureArt }) {
  const [run, setRun] = React.useState(0);
  const reduced = useReducedMotion();

  // when each stroke starts: after all the ones before it
  const starts = art.strokes.map((_, i) => art.strokes.slice(0, i).reduce((at, s) => at + s.seconds + PEN_LIFT, START));

  // When the last stroke is done, wait a moment, then write it all again.
  const last = art.strokes.length - 1;
  const total = last >= 0 ? starts[last] + art.strokes[last].seconds : 0;
  React.useEffect(() => {
    if (reduced !== false || last < 0) return;
    const timer = setTimeout(() => setRun((n) => n + 1), (total + HOLD) * 1000);
    return () => clearTimeout(timer);
  }, [reduced, total, last, run]);

  return (
    <div className="spt-sig" role="img" aria-label={'Signature of ' + name}>
      {/* a new key restarts the drawing animation */}
      <svg
        key={run}
        fill="none"
        width={WIDTH}
        aria-hidden="true"
        strokeLinecap="round"
        stroke="currentColor"
        strokeLinejoin="round"
        viewBox={'0 0 ' + art.width + ' ' + art.height}
        height={Math.round((WIDTH * art.height) / art.width)}
      >
        {art.strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            pathLength={1}
            strokeWidth={s.width}
            style={{ animationDelay: starts[i] + 's', animationDuration: s.seconds + 's' }}
          />
        ))}
      </svg>
    </div>
  );
}
