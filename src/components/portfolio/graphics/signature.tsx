import * as React from "react"
import type { SignatureArt } from "@/types/resume"

/** How wide the signature is drawn, in pixels. */
const WIDTH = 164
/** Seconds before the pen starts, and between one stroke and the next. */
const START = 0.3
const PEN_LIFT = 0.07

/** The signature under the bio. It writes itself stroke by stroke, and again when clicked. */
export function Signature({ name, art }: { name: string; art: SignatureArt }) {
  const [run, setRun] = React.useState(0)

  // when each stroke starts: after all the ones before it
  const starts = art.strokes.map((_, i) =>
    art.strokes.slice(0, i).reduce((at, s) => at + s.seconds + PEN_LIFT, START),
  )

  return (
    <button
      type="button"
      className="spt-sig"
      onClick={() => setRun((n) => n + 1)}
      aria-label={"Signature of " + name + ". Click to sign again."}
      title="Sign again"
    >
      {/* a new key restarts the drawing animation */}
      <svg
        key={run}
        viewBox={"0 0 " + art.width + " " + art.height}
        width={WIDTH}
        height={Math.round((WIDTH * art.height) / art.width)}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {art.strokes.map((s, i) => (
          <path
            key={i}
            d={s.d}
            pathLength={1}
            strokeWidth={s.width}
            style={{ animationDelay: starts[i] + "s", animationDuration: s.seconds + "s" }}
          />
        ))}
      </svg>
    </button>
  )
}
