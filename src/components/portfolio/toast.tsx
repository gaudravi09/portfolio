import type { ToastMessage } from "@/hooks/use-toast"

/** The message bubble, plus a live region so screen readers hear it. */
export function Toast({ toast }: { toast: ToastMessage | null }) {
  return (
    <>
      <div aria-live="polite" className="spt-sr">
        {toast?.text}
      </div>
      {toast && (
        <div key={toast.id} className="spt-toast" aria-hidden="true">
          <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 7.4 2.6 2.6L11 4.4" />
          </svg>
          {toast.text}
        </div>
      )}
    </>
  )
}
