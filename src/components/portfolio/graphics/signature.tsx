import * as React from "react"
import { signatureOf } from "@/lib/signature"

/** The signature under the bio. It writes itself, and again when clicked. */
export function Signature({ name }: { name: string }) {
  const [run, setRun] = React.useState(0)
  const sig = React.useMemo(() => signatureOf(name), [name])

  return (
    <button
      type="button"
      className="spt-sig"
      onClick={() => setRun((n) => n + 1)}
      aria-label={"Signature of " + name + ". Click to sign again."}
      title="Sign again"
    >
      {/* a new key restarts the drawing animation */}
      <svg key={run} viewBox={"0 0 " + sig.width + " 52"} width={sig.width * 1.25} height={65} aria-hidden="true">
        <path d={sig.d} pathLength={1} fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
