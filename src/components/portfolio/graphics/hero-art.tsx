import * as React from 'react';

// The hero drawing: a developer on the floor with a laptop, two orbits and
// the little things that float around a working day. The orbiting dots are
// moved on each animation frame; the icons bob in CSS.
const ORBITS = [
  { rx: 96, ry: 30, rot: -16 },
  { rx: 74, ry: 40, rot: 24 }
];
const CX = 120;
const CY = 84;

function orbitPoint(o: { rx: number; ry: number; rot: number }, t: number): [number, number] {
  const a = (o.rot * Math.PI) / 180;
  const x = o.rx * Math.cos(t);
  const y = o.ry * Math.sin(t);
  return [CX + x * Math.cos(a) - y * Math.sin(a), CY + x * Math.sin(a) + y * Math.cos(a)];
}

type HeroArtProps = {
  /** Whether the dots travel their orbits. */
  animate: boolean;
  /** Extra orbit speed. Set `current` above 0 for a burst; it decays on its own. */
  boostRef: React.RefObject<number>;
};

export function HeroArt({ animate, boostRef }: HeroArtProps) {
  const dotRefs = React.useRef<(SVGCircleElement | null)[]>([]);

  React.useEffect(() => {
    if (!animate) return;
    let raf = 0;
    let last = performance.now();
    const t = ORBITS.map((_, i) => i * 2.4 + 0.6);
    const loop = (ts: number) => {
      const dt = Math.min(64, ts - last) / 1000;
      last = ts;
      boostRef.current *= 0.96;
      ORBITS.forEach((o, i) => {
        t[i] += dt * (i ? -0.5 : 0.36) * (1 + boostRef.current);
        const [x, y] = orbitPoint(o, t[i]);
        const dot = dotRefs.current[i];
        if (dot) {
          dot.setAttribute('cx', x.toFixed(2));
          dot.setAttribute('cy', y.toFixed(2));
          // behind the developer on the far side of the orbit
          dot.style.opacity = Math.sin(t[i]) < -0.2 && Math.abs(x - CX) < 30 ? '0' : '1';
        }
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [animate, boostRef]);

  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const body = { style: { fill: 'var(--spt-paper)' }, stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' } as const;
  const icon = (x: number, y: number, depth: number, delay: number, children: React.ReactNode) => (
    <g style={{ transform: 'translate(calc(var(--spt-px) * ' + depth + 'px), calc(var(--spt-py) * ' + depth + 'px))' }}>
      <g className="spt-bob" style={{ animationDelay: delay + 's' }}>
        <g transform={'translate(' + x + ' ' + y + ')'}>{children}</g>
      </g>
    </g>
  );
  const start = ORBITS.map((o, i) => orbitPoint(o, i * 2.4 + 0.6));
  return (
    <svg className="spt-art" viewBox="0 0 240 160" width="240" height="160" aria-hidden="true">
      {ORBITS.map((o, i) => (
        <ellipse
          key={i}
          cx={CX}
          cy={CY}
          rx={o.rx}
          ry={o.ry}
          transform={'rotate(' + o.rot + ' ' + CX + ' ' + CY + ')'}
          {...line}
          strokeWidth={1.1}
          opacity={0.75}
        />
      ))}

      {/* the developer */}
      <g className="spt-dev">
        <path d="M86 118c2-11 21-14 34-9 13-5 32-2 34 9-3 9-22 10-34 3-12 7-31 6-34-3Z" {...body} />
        <path d="M101 88c0-14 7-20 19-20s19 6 19 20v16h-38Z" {...body} />
        <path d="M117 60v8h6v-8" {...line} />
        <g className="spt-head">
          <circle cx="120" cy="48" r="13" {...body} />
          <path d="M107.4 46c-1.4-11 6-16 12.6-16 8 0 14 5.6 12.4 16-2-5-5.6-7.6-12.2-7.6-6 0-10.6 2.4-12.8 7.6Z" fill="currentColor" />
          <path d="M115 52.2h.01M125 52.2h.01" {...line} strokeWidth={2.4} />
          <path d="M116.6 56.4c2 1.4 4.8 1.4 6.8 0" {...line} strokeWidth={1.3} />
        </g>
        <path d="M103 76c-7 7-7 17 0 26M137 76c7 7 7 17 0 26" {...line} />
        <rect x="99" y="82" width="42" height="26" rx="2.5" fill="currentColor" />
        <circle cx="120" cy="95" r="3" style={{ fill: 'var(--spt-paper)' }} className="spt-led" />
        <path d="M92 108h56l4 4H88Z" fill="currentColor" />
      </g>

      {/* what floats around: mail, chat, code, heart, star */}
      {icon(
        44,
        34,
        6,
        0,
        <g>
          <rect x="0" y="0" width="20" height="14" rx="2.4" {...body} />
          <path d="m1.2 1.8 8.8 6.4 8.8-6.4" {...line} strokeWidth={1.3} />
        </g>
      )}
      {icon(
        176,
        26,
        9,
        0.8,
        <g>
          <path d="M3 0h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 4v-4H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3Z" {...body} />
          <path d="M6.6 7h.01M11 7h.01M15.4 7h.01" {...line} strokeWidth={2.2} />
        </g>
      )}
      {icon(
        186,
        104,
        5,
        1.6,
        <g>
          <rect x="0" y="0" width="24" height="17" rx="3" {...body} />
          <path d="m9 5.4-3.2 3.1L9 11.6M15 5.4l3.2 3.1-3.2 3.1M13 4.6l-2 7.8" {...line} strokeWidth={1.3} />
        </g>
      )}
      {icon(30, 98, 8, 2.3, <path d="M9 15.4C3.4 11.6 0 8.6 0 5a4.6 4.6 0 0 1 9-1.4A4.6 4.6 0 0 1 18 5c0 3.6-3.4 6.6-9 10.4Z" fill="currentColor" />)}
      {icon(150, 8, 4, 1.2, <path d="M6 0c.5 3.2 2.2 5 6 6-3.8 1-5.5 2.8-6 6-.5-3.2-2.2-5-6-6 3.8-1 5.5-2.8 6-6Z" fill="currentColor" />)}
      {icon(
        70,
        132,
        7,
        3,
        <path d="M5 0c.4 2.6 1.8 4 5 5-3.2 1-4.6 2.4-5 5-.4-2.6-1.8-4-5-5 3.2-1 4.6-2.4 5-5Z" fill="currentColor" opacity={0.7} />
      )}

      {/* orbiting dots, placed by the animation loop above */}
      {start.map((p, i) => (
        <circle
          key={i}
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          cx={p[0]}
          cy={p[1]}
          r={i ? 2.6 : 3.4}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
