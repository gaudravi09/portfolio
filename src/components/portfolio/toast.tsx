import { Icon } from '@/components/icons';
import type { ToastMessage } from '@/hooks/use-toast';

/** The message bubble, plus a live region so screen readers hear it. */
export function Toast({ toast }: { toast: ToastMessage | null }) {
  return (
    <>
      <div aria-live="polite" className="spt-sr">
        {toast?.text}
      </div>
      {toast && (
        <div key={toast.id} className="spt-toast" aria-hidden="true">
          <Icon name="check" size={13} />
          {toast.text}
        </div>
      )}
    </>
  );
}
