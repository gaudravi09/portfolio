import * as React from "react"
import { useLater } from "@/hooks/use-later"

type ContactDialogProps = {
  email: string
  onClose: () => void
  onCopyEmail: () => void
}

/** A small compose sheet that builds a mailto: draft. Escape or a click outside closes it. */
export function ContactDialog({ email, onClose, onCopyEmail }: ContactDialogProps) {
  const titleId = React.useId()
  const firstFieldRef = React.useRef<HTMLInputElement | null>(null)
  const later = useLater()
  const [draft, setDraft] = React.useState({ from: "", message: "" })

  React.useEffect(() => {
    firstFieldRef.current?.focus()
  }, [])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const mailto =
    "mailto:" + email +
    "?subject=" + encodeURIComponent("Hello from " + (draft.from.trim() || "your portfolio")) +
    "&body=" + encodeURIComponent(draft.message)

  return (
    <div
      className="spt-overlay"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="spt-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="spt-dialog-head">
          <div>
            <h2 id={titleId} className="spt-serif">
              Say hello
            </h2>
            <p className="spt-p" style={{ margin: "4px 0 0" }}>
              This opens a draft to {email} in your mail app.
            </p>
          </div>
          <button type="button" className="spt-x" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
              <path d="m2.5 2.5 7 7M9.5 2.5l-7 7" />
            </svg>
          </button>
        </div>
        <label className="spt-field">
          Your name
          <input ref={firstFieldRef} value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} placeholder="Jane from Acme" />
        </label>
        <label className="spt-field">
          Message
          <textarea rows={4} value={draft.message} onChange={(e) => setDraft({ ...draft, message: e.target.value })} placeholder="Hi! We're building…" />
        </label>
        <div className="spt-dialog-actions">
          <button type="button" className="spt-btn spt-btn-soft" onClick={onCopyEmail}>
            Copy email
          </button>
          {/* the short wait lets the mail app take the link before the sheet goes */}
          <a className="spt-btn spt-btn-dark" href={mailto} onClick={() => later(onClose, 150)}>
            Open draft
          </a>
        </div>
      </div>
    </div>
  )
}
